import {load} from 'cheerio';
import {company} from './content.mjs';
import {headerTools, languageSwitch} from './header-tools.mjs';

const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const pick = (lang, fr, en, ar) => lang === 'en' ? en : lang === 'ar' ? ar : fr;
const money = amount => `${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} DH HT`;
const priced = (lang, amount, from) => `${from ? pick(lang, 'dès ', 'from ', 'ابتداءً من ') : ''}${money(amount)}`;
const pricedHtml = (lang, amount, from) => `${from ? esc(pick(lang, 'dès ', 'from ', 'ابتداءً من ')) : ''}<span class="felexia-price-amount" dir="ltr">${esc(money(amount))}</span>`;

export const priceValidatedOn = '2026-12-10';

export const titles = {
  fr: 'Tarifs création et domiciliation à Marrakech | Felexia Conseils',
  en: 'Formation and domiciliation prices, Marrakech | Felexia Conseils',
  ar: 'أسعار التأسيس والتوطين بمراكش | Felexia Conseils'
};

export const descriptions = {
  fr: 'Grille Felexia Conseils à Marrakech : création de société et domiciliation, HT, frais officiels compris. Prix hors taxes, TVA 20 % en sus. Tarifs au 10 décembre 2026.',
  en: 'Felexia Conseils price list in Marrakech: company formation and domiciliation, excluding tax, official fees included. Prices exclude tax, 20% VAT extra. Prices as of 10 December 2026.',
  ar: 'شبكة أسعار Felexia Conseils بمراكش: تأسيس الشركة والتوطين، دون احتساب الضريبة، والمصاريف الرسمية مشمولة. الأسعار دون احتساب الضريبة، وتُضاف ضريبة القيمة المضافة بنسبة 20٪. الأسعار في 10 ديسمبر 2026.'
};

const columns = {
  fr: ['Sans domiciliation', 'Avec domiciliation 6 mois', 'Avec domiciliation 12 mois'],
  en: ['Without domiciliation', 'With 6 months of domiciliation', 'With 12 months of domiciliation'],
  ar: ['بدون توطين', 'مع توطين 6 أشهر', 'مع توطين 12 شهراً']
};

const forms = [
  {
    id: 'physique',
    from: false,
    name: {fr: 'Personne physique (entreprise individuelle)', en: 'Sole trader (individual business)', ar: 'شخص ذاتي (مقاولة فردية)'},
    prices: [1990, null, null],
    message: {
      fr: 'Bonjour, je souhaite créer une entreprise individuelle à Marrakech',
      en: 'Hello, I would like to form a sole-trader business in Marrakech',
      ar: 'مرحبا، أرغب في تأسيس مقاولة فردية بمراكش'
    }
  },
  {
    id: 'sarlau',
    from: false,
    name: {fr: 'SARL AU (un seul associé)', en: 'SARL AU (single shareholder)', ar: 'SARL AU (شريك واحد)'},
    prices: [3490, 3990, 4490],
    message: {
      fr: 'Bonjour, je souhaite créer une SARL AU à Marrakech',
      en: 'Hello, I would like to form an SARL AU in Marrakech',
      ar: 'مرحبا، أرغب في تأسيس SARL AU بمراكش'
    }
  },
  {
    id: 'sarl',
    from: false,
    name: {fr: 'SARL (2 associés et plus)', en: 'SARL (two or more shareholders)', ar: 'SARL (شريكان فأكثر)'},
    prices: [3990, 4490, 4990],
    message: {
      fr: 'Bonjour, je souhaite créer une SARL à Marrakech',
      en: 'Hello, I would like to form an SARL in Marrakech',
      ar: 'مرحبا، أرغب في تأسيس SARL بمراكش'
    }
  },
  {
    id: 'sas',
    from: true,
    name: {fr: 'SA / SAS (devis selon le capital)', en: 'SA / SAS (quote according to the capital)', ar: 'SA / SAS (عرض حسب رأس المال)'},
    prices: [7990, 8490, 8990],
    message: {
      fr: 'Bonjour, je souhaite créer une SA ou une SAS à Marrakech',
      en: 'Hello, I would like to form an SA or an SAS in Marrakech',
      ar: 'مرحبا، أرغب في تأسيس SA أو SAS بمراكش'
    }
  }
];

const domiciliationOffers = [
  {
    id: 'dom-6',
    months: 6,
    price: 990,
    message: {
      fr: 'Bonjour, je souhaite une domiciliation de 6 mois à Marrakech',
      en: 'Hello, I would like a 6-month domiciliation in Marrakech',
      ar: 'مرحبا، أرغب في توطين لمدة 6 أشهر بمراكش'
    }
  },
  {
    id: 'dom-12',
    months: 12,
    price: 1690,
    message: {
      fr: 'Bonjour, je souhaite une domiciliation de 12 mois à Marrakech',
      en: 'Hello, I would like a 12-month domiciliation in Marrakech',
      ar: 'مرحبا، أرغب في توطين لمدة 12 شهراً بمراكش'
    }
  }
];

const included = {
  fr: [
    'Conseil sur la forme juridique et le régime fiscal',
    'Rédaction et enregistrement des statuts',
    'Registre de commerce et ICE',
    'Annonces légales (journal et Bulletin officiel)',
    'Certificat négatif (OMPIC)',
    'Taxe professionnelle et identifiant fiscal',
    'Affiliation à la CNSS',
    'Dossier pour l’ouverture du compte bancaire'
  ],
  en: [
    'Advice on the legal form and the tax regime',
    'Drafting and registration of the articles',
    'Trade register and ICE',
    'Legal notices (newspaper and Official Bulletin)',
    'Negative certificate (OMPIC)',
    'Business tax and tax ID',
    'CNSS affiliation',
    'File for opening the bank account'
  ],
  ar: [
    'استشارة حول الشكل القانوني والنظام الضريبي',
    'تحرير النظام الأساسي وتسجيله',
    'السجل التجاري وICE',
    'الإعلانات القانونية (الجريدة والنشرة الرسمية)',
    'الشهادة السلبية (OMPIC)',
    'الرسم المهني والمعرف الضريبي',
    'الانخراط في الصندوق الوطني للضمان الاجتماعي',
    'ملف فتح الحساب البنكي'
  ]
};

export function whatsappHref(message) {
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;
}

function button(lang, message) {
  const label = pick(lang, 'Demander sur WhatsApp', 'Ask on WhatsApp', 'اطلبوا عبر واتساب');
  return `<a class="felexia-price-wa" href="${whatsappHref(message)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
}

function quoteButton(lang, message, end) {
  const label = pick(lang, 'Demander un devis de création à Marrakech', 'Request a formation quote in Marrakech', 'اطلبوا عرض تأسيس بمراكش');
  return `<p class="felexia-price-cta${end ? ' felexia-quote-end' : ''}"><a class="felexia-price-wa" href="${whatsappHref(message)}" target="_blank" rel="noopener noreferrer">${label}</a> <a href="/${lang}/contact/?service=creation-entreprise">${pick(lang, 'Formulaire de contact', 'Contact form', 'نموذج الاتصال')}</a></p>`;
}

function soleTrader(lang) {
  const form = forms.find(item => item.id === 'physique');
  return `<div class="felexia-price-sole">
    <p><strong>${esc(form.name[lang])}</strong> ${pricedHtml(lang, form.prices[0], false)}</p>
    ${button(lang, form.message[lang])}
  </div>`;
}

function table(lang) {
  const heads = columns[lang];
  const recommended = pick(lang, 'Recommandé', 'Recommended', 'موصى به');
  const body = forms.filter(form => form.id !== 'physique').map(form => `<tr>
    <th scope="row">${esc(form.name[lang])}<br>${button(lang, form.message[lang])}</th>
    ${form.prices.map((amount, index) => {
      const recommended = index === 2 ? ' class="recommended"' : '';
      return `<td${recommended}>${pricedHtml(lang, amount, form.from)}</td>`;
    }).join('')}
  </tr>`).join('');
  return `<div class="felexia-price-scroll"><table>
    <caption>${esc(pick(lang, 'Création de société à Marrakech, frais officiels compris', 'Company formation in Marrakech, official fees included', 'تأسيس شركة بمراكش، والمصاريف الرسمية مشمولة'))}</caption>
    <thead><tr>
      <th scope="col">${esc(pick(lang, 'Forme', 'Form', 'الشكل'))}</th>
      <th scope="col">${esc(heads[0])}</th>
      <th scope="col">${esc(heads[1])}</th>
      <th scope="col" class="recommended">${esc(heads[2])} <span>${esc(recommended)}</span></th>
    </tr></thead>
    <tbody>${body}</tbody>
  </table></div>`;
}

function domiciliationBlock(lang) {
  const cards = domiciliationOffers.map(item => `<div class="felexia-price-card">
    <h3>${esc(pick(lang, `${item.months} mois`, `${item.months} months`, `${item.months} شهراً`))}</h3>
    <p><strong><span class="felexia-price-amount" dir="ltr">${money(item.price)}</span></strong></p>
    ${button(lang, item.message[lang])}
  </div>`).join('');
  return `<section class="felexia-price-alone">
    <h2>${esc(pick(lang, 'Domiciliation seule', 'Domiciliation only', 'التوطين وحده'))}</h2>
    <p>${esc(pick(lang, 'Adresse à Marrakech, contrat loi 89-17, réception du courrier.', 'Address in Marrakech, contract under law 89-17, and mail reception.', 'عنوان بمراكش، عقد وفق القانون 89.17، واستلام البريد.'))}</p>
    <div class="felexia-price-cards">${cards}</div>
  </section>`;
}

function includedList(lang) {
  return `<section>
    <h2>${esc(pick(lang, 'Inclus dans chaque création', 'Included in every formation', 'مشمول في كل تأسيس'))}</h2>
    <ul>${included[lang].map(item => `<li>${esc(item)}</li>`).join('')}</ul>
  </section>`;
}

function mentions(lang, withTime) {
  const text = pick(lang,
    'Prix HT en dirhams. Prix hors taxes, TVA 20 % en sus. Frais officiels inclus, du certificat négatif jusqu’au registre de commerce. Démarches selon la forme juridique. SA et SAS : prix de départ, devis selon le capital et les actionnaires. Personne physique / auto-entrepreneur : 1 990 DH HT. Tarifs valables au 10 décembre 2026. Felexia Conseils, cabinet privé à Marrakech.',
    'Prices in dirhams, excluding tax. 20% VAT extra. Official fees are included, from the negative certificate through the trade register. The steps depend on the legal form. SA and SAS: starting prices, with a quote according to the capital and the shareholders. Sole trader / auto-entrepreneur: 1,990 DH HT. Prices valid as of 10 December 2026. Felexia Conseils, a private firm in Marrakech.',
    'الأسعار بالدرهم دون احتساب الضريبة. الأسعار دون احتساب الضريبة، وتُضاف ضريبة القيمة المضافة بنسبة 20٪. المصاريف الرسمية مشمولة، من الشهادة السلبية إلى السجل التجاري. الإجراءات حسب الشكل القانوني. SA وSAS: سعر انطلاق، والعرض حسب رأس المال والمساهمين. الشخص الذاتي / المقاول الذاتي: 1 990 درهم دون احتساب الضريبة. الأسعار سارية في 10 ديسمبر 2026. Felexia Conseils مكتب خاص بمراكش.'
  );
  const date = withTime ? `<time datetime="${priceValidatedOn}">${esc(pick(lang, '10 décembre 2026', '10 December 2026', '10 ديسمبر 2026'))}</time> ` : '';
  return `<p class="felexia-price-note">${date}${esc(text)}</p>`;
}

const posterAlt = {
  fr: 'Tarifs création de société et domiciliation à Marrakech – Felexia Conseils',
  en: 'Company formation and domiciliation prices in Marrakech – Felexia Conseils',
  ar: 'أسعار تأسيس الشركة والتوطين بمراكش – Felexia Conseils'
};
const posterPng = '/assets/tarifs/tarifs-creation-felexia-conseils.png';
const posterWebp = '/assets/tarifs/tarifs-creation-felexia-conseils.webp';

function posterFigure(lang) {
  const label = pick(lang, 'Télécharger la grille (PNG)', 'Download the price list (PNG)', 'تحميل الشبكة (PNG)');
  return `<figure class="felexia-price-poster">
    <img src="${posterWebp}" alt="${esc(posterAlt[lang])}" width="1080" height="1350">
    <a class="felexia-price-download" href="${posterPng}" download>${esc(label)}</a>
  </figure>`;
}

export function priceShowcase(lang, {heading = true, dated = false, poster = false} = {}) {
  const h1 = pick(lang, 'Tarifs de création et de domiciliation à Marrakech', 'Company formation and domiciliation prices in Marrakech', 'أسعار تأسيس الشركة والتوطين بمراكش');
  return `<section class="felexia-prices" id="tarifs">
    ${heading ? `<h1>${esc(h1)}</h1>` : `<h2>${esc(h1)}</h2>`}
    <p>${esc(pick(lang, 'Grille Felexia Conseils. Chaque ligne ouvre une conversation WhatsApp déjà rédigée.', 'Felexia Conseils price list. Each row opens a prefilled WhatsApp conversation.', 'شبكة أسعار Felexia Conseils. كل سطر يفتح محادثة واتساب مكتوبة مسبقاً.'))}</p>
    ${soleTrader(lang)}
    ${table(lang)}
    ${poster ? posterFigure(lang) : ''}
    ${domiciliationBlock(lang)}
    ${includedList(lang)}
    ${mentions(lang, dated)}
  </section>`;
}

export function domiciliationIntro(lang) {
  return `<section class="felexia-prices" id="conditions-domiciliation">
    <h2>${esc(pick(lang, 'Durée, courrier et demande de devis', 'Term, mail and a quote', 'المدة والبريد وطلب العرض'))}</h2>
    <p>${esc(pick(lang,
      'Le contrat de domiciliation publié dure 6 mois ou 12 mois. Il porte une adresse à Marrakech, il est passé sous la loi 89-17, et il comprend la réception du courrier. La réexpédition, la numérisation et le délai de remise ne figurent pas dans ce tarif : ils ne valent que s’ils sont écrits dans le contrat.',
      'The published domiciliation contract runs for 6 or 12 months. It provides an address in Marrakech, it is made under law 89-17, and it includes mail reception. Forwarding, scanning and a handover delay are not part of this price: they apply only if the contract writes them down.',
      'عقد التوطين المنشور مدته 6 أشهر أو 12 شهراً. وهو بعنوان في مراكش، ويُبرم وفق القانون 89.17، ويشمل استلام البريد. وإعادة الإرسال والرقمنة وأجل التسليم ليست ضمن هذا السعر: لا تسري إلا إذا كتبها العقد.'
    ))}</p>
    <div class="felexia-price-cards">${domiciliationOffers.map(item => `<div class="felexia-price-card">
      <h3>${esc(pick(lang, `Domiciliation ${item.months} mois`, `${item.months}-month domiciliation`, `توطين ${item.months} شهراً`))}</h3>
      <p><strong><span class="felexia-price-amount" dir="ltr">${money(item.price)}</span></strong></p>
      ${button(lang, item.message[lang])}
    </div>`).join('')}</div>
    <p><a href="/${lang}/tarifs/">${esc(pick(lang, 'Voir toute la grille de création et de domiciliation', 'See the full formation and domiciliation price list', 'اطلعوا على شبكة التأسيس والتوطين كاملة'))}</a> · <a href="/${lang}/contact/?service=domiciliation">${esc(pick(lang, 'Formulaire de contact', 'Contact form', 'نموذج الاتصال'))}</a></p>
  </section>${priceShowcase(lang, {heading: false})}`;
}

const sarlMessage = {
  fr: 'Bonjour, je souhaite un devis de création d’une SARL à Marrakech',
  en: 'Hello, I would like a quote to form an SARL in Marrakech',
  ar: 'مرحبا، أرغب في عرض لتأسيس SARL بمراكش'
};

export function guidePriceBlock(lang, slug) {
  const full = new Set(['creer-une-sarl-maroc', 'cout-creation-sarl-maroc-2026', 'auto-entrepreneur-vers-sarl', 'cout-creation-societe-maroc', 'domiciliation-marrakech', 'creation-sarl-marrakech']);
  const link = `<p><a href="/${lang}/tarifs/">${esc(pick(lang, 'Tarifs de création et de domiciliation à Marrakech', 'Formation and domiciliation prices in Marrakech', 'أسعار التأسيس والتوطين بمراكش'))}</a></p>`;
  if (slug === 'creer-une-sarl-maroc') return `${quoteButton(lang, sarlMessage[lang], false)}${priceShowcase(lang, {heading: false})}`;
  if (full.has(slug)) return `${priceShowcase(lang, {heading: false})}`;
  return link;
}

export function guidePriceEnd(lang, slug) {
  if (slug !== 'creer-une-sarl-maroc') return '';
  return quoteButton(lang, sarlMessage[lang], true);
}

function offerNode(canonical, id, name, price, description) {
  return {
    '@type': 'Offer',
    '@id': `${canonical}#${id}`,
    name,
    description,
    price: String(price),
    priceCurrency: 'MAD',
    url: `${canonical}#${id}`,
    availability: 'https://schema.org/InStock',
    validFrom: priceValidatedOn,
    priceSpecification: {
      '@type': 'PriceSpecification',
      price: String(price),
      priceCurrency: 'MAD',
      valueAddedTaxIncluded: false
    },
    seller: {'@id': `${company.origin}/#organization`}
  };
}

export function priceOffers(lang, canonical) {
  const note = pick(lang, 'Tarif HT, frais officiels compris, valable au 10 décembre 2026. Prix hors taxes, TVA 20 % en sus.', 'Price excluding tax, official fees included, valid as of 10 December 2026. Prices exclude tax, 20% VAT extra.', 'سعر دون احتساب الضريبة، والمصاريف الرسمية مشمولة، سارٍ في 10 ديسمبر 2026. الأسعار دون احتساب الضريبة، وتُضاف ضريبة القيمة المضافة بنسبة 20٪.');
  const offers = [];
  for (const form of forms) {
    form.prices.forEach((price, index) => {
      if (price == null) return;
      const name = form.id === 'physique' ? form.name[lang] : `${form.name[lang]} — ${columns[lang][index]}`;
      offers.push(offerNode(canonical, `${form.id}-${index}`, name, price, form.from ? `${note} ${pick(lang, 'Prix de départ.', 'Starting price.', 'سعر انطلاق.')}` : note));
    });
  }
  for (const item of domiciliationOffers) {
    const name = pick(lang, `Domiciliation seule, ${item.months} mois`, `Domiciliation only, ${item.months} months`, `التوطين وحده، ${item.months} شهراً`);
    offers.push(offerNode(canonical, item.id, name, item.price, pick(lang, 'Adresse à Marrakech, contrat loi 89-17, réception du courrier.', 'Address in Marrakech, contract under law 89-17, mail reception.', 'عنوان بمراكش، عقد وفق القانون 89.17، واستلام البريد.')));
  }
  return offers;
}

export function addPricingPages(pages) {
  const known = new Set(['/fr/tarifs/', '/en/tarifs/', '/ar/tarifs/']);
  for (const lang of ['fr', 'en', 'ar']) {
    const shell = pages[`${lang}/domiciliation/index.html`] || pages[`${lang}/contact/index.html`];
    if (!shell) throw new Error(`Missing shell for /${lang}/tarifs/`);
    const $ = load(shell);
    $('main').html(priceShowcase(lang, {heading: true, dated: true, poster: true}));
    $('title').text(titles[lang]);
    $('.felexia-header-tools').replaceWith(headerTools(lang, 'tarifs', known));
    $('footer .felexia-languages').html(languageSwitch(lang, 'tarifs', known));
    $(`a[href="/${lang}/tarifs/"]`).not('[hreflang]').attr('aria-current', 'page');
    pages[`${lang}/tarifs/index.html`] = $.html();
  }
}
