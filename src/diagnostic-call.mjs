const href = 'https://cal.com/felexiaconseils/diagnostic-15min';
const label = {
  fr: 'Réserver un appel diagnostic gratuit (15 min)',
  en: 'Book a free 15-min diagnostic call',
  ar: 'احجز مكالمة تشخيص مجانية (15 دقيقة)'
};

export function diagnosticCallLink(lang, className = 'diagnostic-call') {
  const text = label[lang] || label.fr;
  return `<a class="${className}" href="${href}" target="_blank" rel="noopener">${text}</a>`;
}
