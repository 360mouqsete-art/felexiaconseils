// Sanitized diagnostics for contact delivery. Never log secrets or visitor data.
const logged = Symbol('contactDeliveryLogged');
const deliveryDetails = new WeakMap();
const ROUTES = new Set(['supabase', 'webhook', 'resend', 'handler']);
const PUBLIC_CODES = new Set(['delivery_failed', 'configuration', 'not_configured']);
const CONFIG_KEYS = [
  'SUPABASE_URL',
  'SUPABASE_SECRET_KEY',
  'SUPABASE_SERVICE_ROLE_KEY',
  'CONTACT_WEBHOOK_URL',
  'CONTACT_WEBHOOK_TOKEN',
  'RESEND_API_KEY',
  'CONTACT_FROM_EMAIL',
  'CONTACT_TO_EMAIL',
];
const SECRET_KEYS = [
  'SUPABASE_SECRET_KEY',
  'SUPABASE_SERVICE_ROLE_KEY',
  'RESEND_API_KEY',
  'CONTACT_WEBHOOK_TOKEN',
  'CONTACT_WEBHOOK_URL',
  'CONTACT_FROM_EMAIL',
  'CONTACT_TO_EMAIL',
];

export function markDeliveryLogged(error) {
  try {
    if (error && typeof error === 'object') error[logged] = true;
  } catch { /* A frozen error is still reported by the handler catch. */ }
}

export function wasDeliveryLogged(error) {
  return Boolean(error && typeof error === 'object' && error[logged]);
}

export function attachDeliveryDetails(result, info) {
  try {
    if (result && typeof result === 'object' && info) deliveryDetails.set(result, info);
  } catch { /* The response shape stays unchanged when details cannot be attached. */ }
  return result;
}

export function readDeliveryDetails(result) {
  return deliveryDetails.get(result) || null;
}

export function personalValues(record) {
  if (!record || typeof record !== 'object') return [];
  const values = [];
  const push = (value, min) => {
    if (typeof value !== 'string') return;
    const trimmed = value.trim();
    if (trimmed.length >= min) values.push(trimmed);
  };
  push(record.name, 4);
  push(record.message, 4);
  push(record.email, 6);
  push(record.phone, 6);
  if (typeof record.name === 'string') {
    for (const part of record.name.split(/[^\p{L}\p{M}]+/u)) {
      if (part.length >= 4) values.push(part);
    }
  }
  return values;
}

function present(value) {
  return typeof value === 'string' && value.trim() !== '';
}

function contactConfigFlags(env) {
  const flags = {};
  for (const key of CONFIG_KEYS) flags[key] = present(env?.[key]);
  return flags;
}

function secretValues(env) {
  const values = [];
  for (const key of SECRET_KEYS) {
    const value = env?.[key];
    if (typeof value !== 'string') continue;
    const trimmed = value.trim();
    if (trimmed.length >= 8 || trimmed.includes('@')) values.push(trimmed);
  }
  return values;
}

function sendingDomain(value) {
  if (typeof value !== 'string' || !value.trim()) return null;
  const domains = [...value.matchAll(/@([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+)/gi)]
    .map(match => match[1].toLowerCase().replace(/\.+$/, ''));
  if (domains.length !== 1) return null;
  const domain = domains[0];
  if (!domain || domain.length > 253 || domain.includes('..') || domain.startsWith('.')) return null;
  return domain;
}

function safeRequestId(value) {
  return typeof value === 'string' && /^[A-Za-z0-9-]{8,60}$/.test(value) ? value : null;
}

function httpStatus(value) {
  return Number.isInteger(value) && value >= 100 && value <= 599 ? value : null;
}

function escapeRegExp(value) {
  return value.replace(/[\\^$*+?.()|[\]{}]/g, '\\$&');
}

function uniqueLongest(values) {
  const unique = [];
  for (const value of values || []) {
    if (typeof value !== 'string') continue;
    const trimmed = value.trim();
    if (trimmed.length < 4 || unique.includes(trimmed)) continue;
    unique.push(trimmed);
  }
  return unique.sort((left, right) => right.length - left.length);
}

function scrub(text, needle) {
  if (!text.includes(needle)) return text;
  // Short names must not eat the inside of an unrelated word. Secrets and
  // free-text messages are removed wherever they occur.
  if (/^[\p{L}\p{M}]{4,40}$/u.test(needle)) {
    return text.replace(new RegExp(`(?<![\\p{L}\\p{M}])${escapeRegExp(needle)}(?![\\p{L}\\p{M}])`, 'gu'), '[redacted]');
  }
  return text.split(needle).join('[redacted]');
}

function truncate(text, max) {
  const chars = Array.from(text);
  return chars.length > max ? chars.slice(0, max).join('') : text;
}

function sanitize(value, redact, secrets) {
  if (typeof value !== 'string' || !value) return null;
  let text = value.replace(/[\u0000-\u001f\u007f]+/g, ' ');
  for (const needle of uniqueLongest(secrets)) text = text.split(needle).join('[redacted]');
  for (const needle of uniqueLongest(redact)) text = scrub(text, needle);
  text = text
    .replace(/sb_(?:secret|publishable)_[A-Za-z0-9_-]+/g, '[redacted]')
    .replace(/\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/g, '[redacted]')
    .replace(/\bre_[A-Za-z0-9]{8,}\b/g, '[redacted]')
    .replace(/Bearer\s+\S+/gi, '[redacted]')
    .replace(/(?:token|apikey|api_key|authorization)\s*[:=]\s*\S+/gi, '[redacted]')
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[redacted-email]')
    .replace(/(?:\+|00)?\d[\d\s().-]{6,}\d/g, '[redacted-phone]')
    .replace(/https?:\/\/[^\s"'<>]+/gi, '[redacted-url]');
  text = text.replace(/\s+/g, ' ').trim();
  if (!text) return null;
  return truncate(text, 500);
}

function asSafeString(value) {
  if (typeof value === 'string') return value;
  if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  if (Array.isArray(value) && value.every(item => typeof item === 'string' || (typeof item === 'number' && Number.isFinite(item)))) {
    return value.map(String).join('; ');
  }
  return '';
}

function extractErrorFields(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return null;
  const nested = body.error && typeof body.error === 'object' && !Array.isArray(body.error) ? body.error : null;
  const name = asSafeString(body.name) || asSafeString(nested?.name);
  const code = asSafeString(body.code) || asSafeString(nested?.code);
  const message = asSafeString(body.message) || asSafeString(nested?.message) || (typeof body.error === 'string' ? body.error : '');
  const label = [name, code].filter(Boolean).join('/');
  const combined = [label, message].filter(Boolean).join(': ');
  return combined || null;
}

export async function readProviderError(response) {
  if (!response || typeof response.text !== 'function') return null;
  let text = '';
  try { text = await response.text(); } catch { return null; }
  const trimmed = String(text ?? '').slice(0, 20000).trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try { return extractErrorFields(JSON.parse(trimmed)); }
    catch { return 'invalid_provider_response'; }
  }
  return trimmed;
}

export function formatThrown(error) {
  const name = typeof error?.name === 'string' && /^[A-Za-z][A-Za-z0-9_]{0,40}$/.test(error.name) ? error.name : 'Error';
  if (name === 'SyntaxError') return `${name}: invalid_provider_response`;
  const message = typeof error?.message === 'string' ? error.message : '';
  if (/[{}]|"name"|"email"|"phone"|"message"|authorization|apikey|bearer/i.test(message)) return `${name}: invalid_provider_response`;
  return `${name}: ${message}`.trim();
}

export function logContactDeliveryFailure({env, logger = console.error, requestId, route, providerStatus, providerError, redact, code, fallback, fallbackResult} = {}) {
  try {
    const secrets = secretValues(env);
    const entry = {
      event: 'contact_delivery_failure',
      code: PUBLIC_CODES.has(code) ? code : 'delivery_failed',
      requestId: safeRequestId(requestId),
      route: ROUTES.has(route) ? route : 'handler',
      providerStatus: httpStatus(providerStatus),
      providerError: sanitize(providerError, redact, secrets),
      config: contactConfigFlags(env),
      fromDomain: sendingDomain(env?.CONTACT_FROM_EMAIL),
    };
    if (fallback === 'resend' || fallback === 'webhook') {
      entry.fallback = fallback;
      entry.fallbackResult = fallbackResult === 'ok' ? 'ok' : (sanitize(typeof fallbackResult === 'string' ? fallbackResult : '', redact, secrets) || 'failed');
    }
    const write = typeof logger === 'function' ? logger : console.error;
    write(JSON.stringify(entry));
  } catch { /* Diagnostics must not change the response. */ }
}
