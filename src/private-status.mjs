// Visible status of the firm. The wording is fixed so the site is not presented as a public authority.
export const privateNotice = {
  fr: 'Felexia Conseils est un cabinet de conseil indépendant, basé à Marrakech. Nous prenons en charge vos démarches auprès des administrations (CRI, OMPIC, DGI, tribunal de commerce) pour vous faire gagner du temps.',
  en: 'Felexia Conseils is an independent consulting firm based in Marrakech. We handle your formalities with the administrations (CRI, OMPIC, DGI, commercial court) to save you time.',
  ar: 'فيلكسيا كونساي مكتب استشارات مستقل، مقره مراكش. نتولى إجراءاتكم لدى الإدارات (CRI، OMPIC، DGI، المحكمة التجارية) لنوفر عليكم الوقت.'
};

export const privateAdvice = {
  fr: "Nous vous conseillons sur l'organisation juridique, sociale et fiscale de votre projet, et nous vous accompagnons dans la préparation de votre dossier, sans nous substituer à l'administration.",
  en: 'We advise you on the legal, social and tax organisation of your project, and we help you prepare your file, without taking the place of the administration.',
  ar: 'ننصحكم في التنظيم القانوني والاجتماعي والجبائي لمشروعكم، ونواكبكم في إعداد ملفكم، دون أن نحل محل الإدارة.'
};

export const privateNoticeSlugs = new Set(['', 'creation-entreprise', 'creation-societe-marrakech', 'creation-societe-maroc-mre', 'domiciliation', 'guides/creer-une-sarl-maroc', 'guides/mre-etranger', 'darija']);

export const privateNoticeShort = {
  fr: 'Cabinet de conseil indépendant.',
  en: 'Independent consulting firm.',
  ar: 'مكتب استشارات مستقل.'
};

export const privateNoticeMore = {
  fr: 'En savoir plus',
  en: 'Learn more',
  ar: 'المزيد'
};

export const darijaNoticeShort = 'مكتب استشارات مستقل.';
export const darijaNoticeMore = 'قرا كثر';

// Extra notice at the top of the Google Ads landing pages. The header banner stays.
export const landingDisclaimerSlugs = new Set(['creation-entreprise', 'guides/creer-une-sarl-maroc', 'creation-societe-maroc-mre']);

export const landingDisclaimer = {
  fr: {
    text: 'Felexia Conseils est un cabinet de conseil indépendant. Nous prenons en charge vos démarches auprès des administrations (CRI, OMPIC, DGI, tribunal de commerce) pour vous faire gagner du temps.',
    label: 'Sites des organismes :'
  },
  en: {
    text: 'Felexia Conseils is an independent consulting firm. We handle your formalities with the administrations (CRI, OMPIC, DGI, commercial court) to save you time.',
    label: 'Sites of the public bodies:'
  },
  ar: {
    text: 'فيلكسيا كونساي مكتب استشارات مستقل. نتولى إجراءاتكم لدى الإدارات (CRI، OMPIC، DGI، المحكمة التجارية) لنوفر عليكم الوقت.',
    label: 'مواقع الهيئات:'
  }
};

export const officialPortals = [
  {href: 'https://www.cri-invest.ma/', fr: 'CRI', en: 'CRI', ar: 'المركز الجهوي للاستثمار'},
  {href: 'https://www.ompic.ma/', fr: 'OMPIC', en: 'OMPIC', ar: 'المكتب المغربي للملكية الصناعية والتجارية'}
];

// Google Ads: Government documents and official services.
// Visible at the bottom of the official-procedure pages, and in every footer.
export const adsIndependenceSlugs = new Set([
  'creation-entreprise',
  'domiciliation',
  'tarifs',
  'tarif/creation',
  'modify-company',
  'create',
  'creation-societe-marrakech',
  'creation-societe-maroc-mre',
  'guides/mre-etranger',
  'guides/creer-sarl-maroc-distance-mre',
  'guides/mre-creer-societe-sans-vivre-au-maroc',
  'guides/creer-societe-maroc-etranger'
]);

export const adsIndependenceNotice = {
  fr: 'Felexia Conseils est un cabinet de conseil indépendant. Nous prenons en charge vos démarches auprès des administrations (CRI, OMPIC, DGI, tribunal de commerce) pour vous faire gagner du temps.',
  en: 'Felexia Conseils is an independent consulting firm. We handle your formalities with the administrations (CRI, OMPIC, DGI, commercial court) to save you time.',
  ar: 'فيلكسيا كونساي مكتب استشارات مستقل. نتولى إجراءاتكم لدى الإدارات (CRI، OMPIC، DGI، المحكمة التجارية) لنوفر عليكم الوقت.'
};

export function adsIndependenceHtml(lang, {footer = false} = {}) {
  const copy = adsIndependenceNotice[lang] || adsIndependenceNotice.fr;
  const cls = footer ? 'felexia-ads-notice felexia-ads-notice-footer' : 'felexia-ads-notice';
  return `<aside class="${cls}" role="note"><p>${copy}</p></aside>`;
}

export const officialDeliverables = new Set([
  'Certificat négatif',
  'Registre de commerce',
  'ICE',
  'CNSS',
  'Identifiant fiscal',
  'Taxe professionnelle',
  'Affiliation de la société à la CNSS',
  "Publication dans un journal d'annonce légal",
  'Publication au Bulletin Officiel',
  'Enregistrement des contrats'
]);
