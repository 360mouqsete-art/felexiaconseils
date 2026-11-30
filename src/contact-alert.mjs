// Best-effort office alert. A missing setting or a provider failure must never
// change the contact response: the request is already stored by the caller.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALERT_KINDS = new Set(['contact', 'project']);

// Published cabinet address (src/content.mjs company.email). Used only when
// ALERT_EMAIL_TO and CONTACT_TO_EMAIL are both unset.
export const publishedContactEmail = 'hadigui.aziz@gmail.com';

export function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function originPage(referer, allowedOrigins) {
  try {
    const url = new URL(referer || '');
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) return '';
    if (!Array.isArray(allowedOrigins) || !allowedOrigins.includes(url.origin)) return '';
    return (url.origin + url.pathname + url.search).slice(0, 500);
  } catch {
    return '';
  }
}

function mailbox(value, {allowName = false} = {}) {
  const trimmed = String(value || '').trim();
  if (!trimmed || /[\r\n]/.test(trimmed)) return null;
  const wrapped = allowName ? trimmed.match(/^([^<>]{1,80})<([^<>\s]+)>$/) : null;
  const address = (wrapped ? wrapped[2] : trimmed).trim();
  if (!EMAIL.test(address) || /[\r\n]/.test(address)) return null;
  const name = wrapped ? wrapped[1].trim().replace(/^"|"$/g, '') : '';
  if (name && /[<>]/.test(name)) return null;
  return name ? `${name} <${address}>` : address;
}

export function alertSettings(env = {}) {
  const apiKey = String(env.RESEND_API_KEY || '').trim();
  const from = mailbox(env.ALERT_EMAIL_FROM || env.CONTACT_FROM_EMAIL, {allowName: true});
  const explicitTo = String(env.ALERT_EMAIL_TO || env.CONTACT_TO_EMAIL || '').trim();
  const to = mailbox(explicitTo || publishedContactEmail);
  if (!apiKey || /\s/.test(apiKey) || !from || !to) return null;
  if (explicitTo && !mailbox(explicitTo)) return null;
  return {apiKey, from, to};
}

function rowsFor(payload, page) {
  const kind = payload.kind === 'project' ? 'Devis' : 'Contact';
  const rows = [
    ['Type', kind],
    ['Référence', payload.reference || ''],
    ['Nom', payload.name || ''],
    ['E-mail', payload.email || ''],
    ['Téléphone', payload.phone || ''],
    ['Service', payload.service || ''],
    ['Message', payload.message || ''],
    ['Langue', payload.language || ''],
    ['Page d’origine', page || 'non indiquée']
  ];
  for (const [label, key] of [['Pays', 'country'], ['Ville', 'city'], ['Activité', 'activity'], ['Profil', 'profile'], ['Forme', 'structure'], ['Associés', 'partners']]) {
    if (payload[key]) rows.push([label, payload[key]]);
  }
  return rows;
}

export function alertContent(payload, page) {
  const rows = rowsFor(payload, page).map(([label, value]) => {
    const clean = String(value ?? '').replace(/\r\n?/g, '\n');
    return [label, escapeHtml(clean)];
  });
  const text = rows.map(([label, value]) => `${label} : ${value}`).join('\n\n');
  const html = `<!doctype html><meta charset="utf-8"><title>Nouvelle demande</title><table>${rows.map(([label, value]) => `<tr><th>${escapeHtml(label)}</th><td>${value.replaceAll('\n', '<br>')}</td></tr>`).join('')}</table>`;
  return {text, html};
}

/**
 * Sends one alert for a newly stored contact or quote. Returns without throwing.
 * The recipient is the configured cabinet address, never the visitor.
 */
export async function sendContactAlert({payload, page = '', env = process.env, fetcher = fetch} = {}) {
  if (!payload || !ALERT_KINDS.has(payload.kind)) return {sent: false, reason: 'skipped'};
  const settings = alertSettings(env);
  if (!settings || !/^FLX-[A-F0-9]{8}$/.test(payload.reference || '')) return {sent: false, reason: 'not_configured'};
  const reply = mailbox(payload.email);
  const {text, html} = alertContent(payload, page);
  try {
    const response = await fetcher('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${settings.apiKey}`,
        'Idempotency-Key': `alert-${payload.requestId}`
      },
      body: JSON.stringify({
        from: settings.from,
        to: [settings.to],
        ...(reply ? {reply_to: reply} : {}),
        subject: `Felexia Conseils — ${payload.kind === 'project' ? 'devis' : 'contact'} — ${payload.reference}`,
        text,
        html
      }),
      redirect: 'error',
      signal: AbortSignal.timeout(8000)
    });
    return {sent: response.ok === true, reason: response.ok ? 'sent' : 'delivery_failed'};
  } catch {
    return {sent: false, reason: 'delivery_failed'};
  }
}
