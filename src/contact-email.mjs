// E-mail copy of contact requests sent to the firm through Resend.
//
// Two uses:
// - alert: every request newly stored in Supabase is also e-mailed to the
//   firm (intent of PR #33). Best effort: a failure never changes the answer.
// - fallback: when Supabase cannot store the request (outage, quota block,
//   402...), the e-mail becomes the delivery channel so no lead is lost.
// Never logs or returns personal data or secrets.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const KIND_LABELS = {contact:'Contact', project:'Devis', appointment:'Rendez-vous'};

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
    return (url.origin + url.pathname).slice(0, 500);
  } catch {
    return '';
  }
}

function mailbox(value, {allowName = false} = {}) {
  const trimmed = String(value || '').trim();
  if (!trimmed || /[\r\n]/.test(trimmed)) return null;
  const wrapped = allowName ? trimmed.match(/^([^<>]{1,80})<([^<>\s]+)>$/) : null;
  const address = (wrapped ? wrapped[2] : trimmed).trim();
  if (!EMAIL.test(address)) return null;
  const name = wrapped ? wrapped[1].trim().replace(/^"|"$/g, '') : '';
  return name ? `${name} <${address}>` : address;
}

/** Resend settings: ALERT_EMAIL_* first, CONTACT_*_EMAIL as a fallback. */
export function emailSettings(env = {}) {
  const apiKey = String(env.RESEND_API_KEY || '').trim();
  const from = mailbox(env.ALERT_EMAIL_FROM || env.CONTACT_FROM_EMAIL, {allowName:true});
  const to = mailbox(env.ALERT_EMAIL_TO || env.CONTACT_TO_EMAIL);
  if (!apiKey || /\s/.test(apiKey) || !from || !to) return null;
  return {apiKey, from, to};
}

function rowsFor(payload, page) {
  const rows = [
    ['Type', KIND_LABELS[payload.kind] || payload.kind || ''],
    ['Référence', payload.reference || ''],
    ['Nom', payload.name || ''],
    ['E-mail', payload.email || ''],
    ['Téléphone', payload.phone || ''],
    ['Service', payload.service || ''],
    ['Message', payload.message || ''],
    ['Langue', payload.language || ''],
    ['Page d’origine', page || 'non indiquée'],
  ];
  for (const [label, key] of [['Pays', 'country'], ['Ville', 'city'], ['Activité', 'activity'], ['Profil', 'profile'], ['Forme', 'structure'], ['Associés', 'partners'], ['Date souhaitée', 'date'], ['Créneau', 'time'], ['Mode', 'mode']]) {
    if (payload[key]) rows.push([label, payload[key]]);
  }
  rows.push(['Reçue le', payload.receivedAt || '']);
  return rows;
}

export function emailContent(payload, page, {fallback = false} = {}) {
  const rows = rowsFor(payload, page).map(([label, value]) => [label, String(value ?? '').replace(/\r\n?/g, '\n')]);
  const warning = fallback
    ? 'ATTENTION : la base de données était indisponible, cette demande N’EST PAS enregistrée dans Supabase. Ce message est la seule trace : traitez-la depuis cet e-mail.'
    : '';
  const text = [warning, ...rows.map(([label, value]) => `${label} : ${value}`)].filter(Boolean).join('\n\n');
  const html = '<!doctype html><meta charset="utf-8"><title>Nouvelle demande</title>' +
    (warning ? `<p><strong>${escapeHtml(warning)}</strong></p>` : '') +
    `<table>${rows.map(([label, value]) => `<tr><th align="left">${escapeHtml(label)}</th><td>${escapeHtml(value).replaceAll('\n', '<br>')}</td></tr>`).join('')}</table>`;
  return {text, html};
}

/**
 * Sends the request to the firm's mailbox. Never throws.
 * Returns {sent, reason, status} where reason is a fixed code.
 */
export async function sendContactEmail({payload, page = '', fallback = false, env = process.env, fetcher = fetch} = {}) {
  const settings = emailSettings(env);
  if (!settings) return {sent:false, reason:'not_configured', status:null};
  if (!payload || !/^FLX-[A-F0-9]{8}$/.test(payload.reference || '') || typeof payload.requestId !== 'string') {
    return {sent:false, reason:'invalid_payload', status:null};
  }
  const reply = mailbox(payload.email);
  const {text, html} = emailContent(payload, page, {fallback});
  const label = (KIND_LABELS[payload.kind] || 'Demande').toLowerCase();
  try {
    const response = await fetcher('https://api.resend.com/emails', {
      method:'POST',
      headers:{
        'Content-Type':'application/json',
        Authorization:`Bearer ${settings.apiKey}`,
        // Distinct keys: an alert and a fallback for the same request are two different e-mails.
        'Idempotency-Key':`${fallback ? 'fallback' : 'alert'}-${payload.requestId}`,
      },
      body:JSON.stringify({
        from:settings.from,
        to:[settings.to],
        ...(reply ? {reply_to:reply} : {}),
        subject:`${fallback ? '[NON ENREGISTRÉE] ' : ''}Felexia Conseils — ${label} — ${payload.reference}`,
        text,
        html,
      }),
      redirect:'error',
      signal:AbortSignal.timeout(10_000),
    });
    return {sent:response?.ok === true, reason:response?.ok ? 'sent' : 'delivery_failed', status:Number.isInteger(response?.status) ? response.status : null, response};
  } catch {
    return {sent:false, reason:'delivery_failed', status:null};
  }
}
