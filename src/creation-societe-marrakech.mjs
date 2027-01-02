import {load} from 'cheerio';
import {company} from './content.mjs';
import {businessDetails} from './business-details.mjs';
import {googleMapsUrl} from './google-reviews.mjs';
import {headerTools, languageSwitch} from './header-tools.mjs';
import {socialProfiles} from './social-profiles.mjs';

export const commercialPageSlug = 'creation-societe-marrakech';

// Guides that competed for the same Marrakech formation queries.
// They are removed from the site and redirected to the commercial page.
export const commercialGuideSlugs = ['creation-sarl-marrakech'];

const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

const copy = {
  fr: {
    title: 'Création de société à Marrakech | Felexia Conseils',
    description: 'Création de société à Marrakech : SARL, SARL AU, auto-entrepreneur, domiciliation et dossier MRE à distance. Cabinet Felexia Conseils à Mabrouka, depuis 2013.',
    eyebrow: 'Marrakech · MRE',
    h1: 'Création de société à Marrakech',
    lead: 'Felexia Conseils accompagne la création de société à Marrakech depuis 2013, depuis son cabinet de Mabrouka. Le même interlocuteur suit les fondateurs sur place et les Marocains du monde qui préparent le dossier à distance.',
    role: 'Le cabinet est privé. Il conseille sur la forme, le siège et les pièces, et il prépare le dossier avec vous. Il ne se substitue pas à l’administration et ne délivre pas le registre de commerce.',
    servicesTitle: 'SARL, SARL AU, auto-entrepreneur, domiciliation, MRE',
    servicesIntro: 'La création d’une SARL à Marrakech relève du même droit des sociétés que dans le reste du Maroc. La ville compte pour le siège et les interlocuteurs, pas pour un régime à part.',
    services: [
      ['SARL', 'Plusieurs associés : les statuts fixent les parts, la gérance et l’objet.'],
      ['SARL AU', 'Un associé unique, lorsque vous portez le projet seul.'],
      ['Auto-entrepreneur', 'Étudié sur demande, lorsque la société n’est pas le bon véhicule.'],
      ['Domiciliation', 'Une adresse de siège à Marrakech, si l’activité le permet. L’adresse du cabinet ne devient le siège que si une proposition écrite le prévoit.'],
      ['MRE à distance', 'Échange, pièces et signature par procuration. Votre présence n’est pas exigée à chaque étape. La banque peut encore demander un déplacement.']
    ],
    stepsTitle: 'Les étapes, et le temps à prévoir',
    steps: [
      ['Échange', 'Activité, associés, résidence et ville. Les premiers jours servent à lister les pièces.'],
      ['Forme et siège', 'SARL, SARL AU ou une autre piste, avec le justificatif du siège.'],
      ['Statuts', 'Rédaction et signature, y compris par procuration pour une personne à l’étranger.'],
      ['Dépôt', 'Certificat négatif, identifiant fiscal et registre de commerce, auprès des organismes compétents.'],
      ['Suite', 'Annonces légales, et CNSS si vous recrutez, dans le périmètre convenu.']
    ],
    timing: 'Sur un dossier complet, le travail du cabinet s’organise en jours, puis en semaines le temps que les organismes traitent les pièces. Aucun délai d’administration n’est garanti.',
    priceTitle: 'Le tarif de création',
    price: 'La grille est publiée à part, HT, frais officiels compris. Prix hors taxes, TVA 20 % en sus. Le capital social n’est pas un honoraire.',
    priceLink: 'Voir les tarifs de création',
    placeTitle: 'Le cabinet à Marrakech',
    phone: 'Téléphone/WhatsApp : 06 61 40 03 52',
    map: 'Voir le cabinet sur la carte',
    related: 'À lire aussi',
    links: [
      ['domiciliation/', 'Domiciliation à Marrakech'],
      ['guides/creer-une-sarl-maroc/', 'Le guide de la SARL'],
      ['guides/mre-etranger/', 'Créer depuis l’étranger']
    ],
    faqTitle: 'Questions fréquentes',
    faqs: [
      ['Comment se prépare une création de société à Marrakech ?', 'Par un échange sur l’activité, les associés et le siège, puis par les statuts et le dépôt du dossier. Le droit applicable est national. Marrakech organise le siège et les interlocuteurs.'],
      ['La création d’une SARL à Marrakech suit-elle un régime local ?', 'Non. Les associés, les parts, la gérance et l’objet se décident dans les statuts, comme pour une SARL ailleurs au Maroc.'],
      ['Un Marocain résidant à l’étranger peut-il avancer à distance ?', 'Oui. Le cadrage, les pièces et la signature par procuration se préparent sans exiger votre présence à chaque étape. Certaines banques demandent encore un déplacement.'],
      ['Quel délai annoncer ?', 'Comptez des jours pour le travail du cabinet sur un dossier complet, puis des semaines selon les organismes. Aucun délai administratif n’est promis.'],
      ['Où voir le prix ?', 'Sur la page des tarifs de création. La demande n’est pas une commande, et le capital ne fait pas partie des honoraires.'],
      ['L’adresse de Mabrouka est-elle le siège de la société ?', 'Non, pas automatiquement. C’est l’adresse du cabinet. Elle ne devient le siège que si une proposition écrite le prévoit.']
    ],
    ctaTitle: 'Parler de votre société à Marrakech',
    cta: 'Écrivez au cabinet avant tout engagement. Le devis précise le périmètre.',
    whatsapp: 'Écrire sur WhatsApp',
    quote: 'Demander un devis',
    book: 'Prendre rendez-vous',
    socialLabel: 'Réseaux du cabinet'
  },
  en: {
    title: 'Company formation in Marrakech | Felexia Conseils',
    description: 'Company formation in Marrakech: SARL, single-member SARL, auto-entrepreneur, domiciliation and a remote file for Moroccans abroad. Felexia Conseils in Mabrouka, since 2013.',
    eyebrow: 'Marrakech · Moroccans abroad',
    h1: 'Company formation in Marrakech',
    lead: 'Felexia Conseils has supported company formation in Marrakech since 2013, from its office in Mabrouka. The same contact follows founders on the spot and Moroccans abroad who prepare the file remotely.',
    role: 'The firm is private. It advises on the structure, the registered office and the papers, and it prepares the file with you. It does not take the place of the administration and it does not issue the trade register.',
    servicesTitle: 'SARL, single-member SARL, auto-entrepreneur, domiciliation, from abroad',
    servicesIntro: 'Forming an SARL in Marrakech follows the same company law as elsewhere in Morocco. The city matters for the office and the contacts, not for a separate regime.',
    services: [
      ['SARL', 'Several shareholders: the articles set the shares, the management and the purpose.'],
      ['Single-member SARL', 'One shareholder, when you carry the project alone.'],
      ['Auto-entrepreneur', 'Reviewed on request, when a company is not the right vehicle.'],
      ['Domiciliation', 'A registered-office address in Marrakech, when the activity allows it. The firm’s address becomes the office only if a written proposal says so.'],
      ['From abroad', 'Discussion, papers and signature under a power of attorney. Your presence is not required at every step. A bank may still ask you to travel.']
    ],
    stepsTitle: 'The steps, and the time to allow',
    steps: [
      ['A conversation', 'Activity, shareholders, residence and city. The first days are for listing the papers.'],
      ['Structure and office', 'SARL, single-member SARL or another path, with evidence of the office.'],
      ['Articles', 'Drafting and signature, including under a power of attorney for someone abroad.'],
      ['Filing', 'Negative certificate, tax identifier and trade register, with the relevant bodies.'],
      ['Afterward', 'Legal notices, and CNSS if you hire, within the agreed scope.']
    ],
    timing: 'On a complete file, the firm’s work is organised in days, then in weeks while the bodies process the papers. No administrative deadline is guaranteed.',
    priceTitle: 'The formation price',
    price: 'The price list is published separately, excluding tax, with official fees included. Prices exclude tax, 20% VAT extra. Share capital is not a fee.',
    priceLink: 'See the formation prices',
    placeTitle: 'The firm in Marrakech',
    phone: 'Phone/WhatsApp: 06 61 40 03 52',
    map: 'See the firm on the map',
    related: 'Read on',
    links: [
      ['domiciliation/', 'Domiciliation in Marrakech'],
      ['guides/creer-une-sarl-maroc/', 'The SARL guide'],
      ['guides/mre-etranger/', 'Form a company from abroad']
    ],
    faqTitle: 'Frequently asked questions',
    faqs: [
      ['How is company formation in Marrakech prepared?', 'With a conversation about the activity, the shareholders and the office, then the articles and the filing. The law is national. Marrakech organises the office and the contacts.'],
      ['Does an SARL in Marrakech follow a local regime?', 'No. Shareholders, shares, management and purpose are set in the articles, as for an SARL elsewhere in Morocco.'],
      ['Can a Moroccan living abroad move the file forward remotely?', 'Yes. Scoping, papers and signature under a power of attorney do not require your presence at every step. Some banks still ask for a visit.'],
      ['What timeline should you expect?', 'Allow days for the firm’s work on a complete file, then weeks depending on the bodies. No administrative deadline is promised.'],
      ['Where is the price?', 'On the formation prices page. The request is not an order, and capital is not part of the fee.'],
      ['Is the Mabrouka address the company’s office?', 'Not automatically. It is the firm’s address. It becomes the registered office only if a written proposal says so.']
    ],
    ctaTitle: 'Talk about your company in Marrakech',
    cta: 'Write to the firm before any commitment. The quote sets the scope.',
    whatsapp: 'Write on WhatsApp',
    quote: 'Request a quote',
    book: 'Book a meeting',
    socialLabel: 'The firm’s profiles'
  },
  ar: {
    title: 'تأسيس شركة بمراكش | Felexia Conseils',
    description: 'تأسيس شركة بمراكش: SARL وSARL AU والمقاول الذاتي والتوطين وملف مغاربة العالم عن بُعد. مكتب Felexia Conseils بمبروكة، منذ 2013.',
    eyebrow: 'مراكش · مغاربة العالم',
    h1: 'تأسيس شركة بمراكش',
    lead: 'يواكب Felexia Conseils تأسيس الشركات بمراكش منذ 2013، من مكتبه في مبروكة. ويتابع المخاطب نفسه المؤسسين الحاضرين في المدينة ومغاربة العالم الذين يهيئون الملف عن بُعد.',
    role: 'المكتب خاص. ينصح في الشكل والمقر والوثائق، ويهيئ الملف معكم. ولا يحل محل الإدارة ولا يسلّم السجل التجاري.',
    servicesTitle: 'SARL وSARL AU والمقاول الذاتي والتوطين وعن بُعد',
    servicesIntro: 'يخضع تأسيس SARL بمراكش لقانون الشركات نفسه كما في بقية المغرب. وتهم المدينة المقر والمخاطبين، لا نظاماً خاصاً.',
    services: [
      ['SARL', 'عدة شركاء: يحدد النظام الأساسي الحصص والتسيير والغرض.'],
      ['SARL AU', 'شريك وحيد، حين تحملون المشروع وحدكم.'],
      ['المقاول الذاتي', 'يُدرس عند الطلب، إذا لم تكن الشركة هي الوعاء المناسب.'],
      ['التوطين', 'عنوان مقر بمراكش حين يسمح النشاط بذلك. ولا يصبح عنوان المكتب مقراً للشركة إلا إذا نص عرض مكتوب على ذلك.'],
      ['مغاربة العالم عن بُعد', 'التبادل والوثائق والتوقيع بوكالة. ولا يُشترط حضوركم في كل خطوة. وقد يطلب البنك سفراً.']
    ],
    stepsTitle: 'المراحل والمدة',
    steps: [
      ['تبادل', 'النشاط والشركاء والإقامة والمدينة. الأيام الأولى لحصر الوثائق.'],
      ['الشكل والمقر', 'SARL أو SARL AU أو مسار آخر، مع ما يثبت المقر.'],
      ['النظام الأساسي', 'الصياغة والتوقيع، بما في ذلك بوكالة لمن هو خارج المغرب.'],
      ['الإيداع', 'الشهادة السلبية والمعرف الضريبي والسجل التجاري، لدى الجهات المختصة.'],
      ['المتابعة', 'الإعلانات القانونية، وCNSS عند التوظيف، ضمن النطاق المتفق عليه.']
    ],
    timing: 'في ملف مكتمل، ينتظم عمل المكتب في أيام، ثم في أسابيع حسب معالجة الجهات للوثائق. ولا يُضمن أي أجل إداري.',
    priceTitle: 'سعر التأسيس',
    price: 'تُنشر الشبكة على حدة، دون احتساب الضريبة، والمصاريف الرسمية مشمولة. الأسعار دون احتساب الضريبة، وتُضاف ضريبة القيمة المضافة بنسبة 20٪. ورأس المال ليس أتعاباً.',
    priceLink: 'أسعار التأسيس',
    placeTitle: 'المكتب بمراكش',
    phone: 'الهاتف/واتساب : 06 61 40 03 52',
    map: 'عرض المكتب على الخريطة',
    related: 'للمتابعة',
    links: [
      ['domiciliation/', 'التوطين بمراكش'],
      ['guides/creer-une-sarl-maroc/', 'دليل SARL'],
      ['guides/mre-etranger/', 'التأسيس من الخارج']
    ],
    faqTitle: 'أسئلة شائعة',
    faqs: [
      ['كيف يُهيأ تأسيس شركة بمراكش؟', 'بتبادل حول النشاط والشركاء والمقر، ثم بالنظام الأساسي وإيداع الملف. والقانون وطني. وتنظم مراكش المقر والمخاطبين.'],
      ['هل لتأسيس SARL بمراكش نظام محلي؟', 'لا. يُحدَّد الشركاء والحصص والتسيير والغرض في النظام الأساسي، كما في SARL ببقية المغرب.'],
      ['هل يستطيع مغربي مقيم بالخارج تقدم الملف عن بُعد؟', 'نعم. يُحضَّر التحديد والوثائق والتوقيع بوكالة من غير اشتراط الحضور في كل خطوة. وقد تطلب بعض البنوك زيارة.'],
      ['أي مدة يُعتد بها؟', 'أيام لعمل المكتب في ملف مكتمل، ثم أسابيع حسب الجهات. ولا يُوعد بأي أجل إداري.'],
      ['أين الثمن؟', 'في صفحة أسعار التأسيس. والطلب ليس طلبية، ورأس المال ليس من الأتعاب.'],
      ['هل عنوان مبروكة هو مقر الشركة؟', 'لا، ليس تلقائياً. إنه عنوان المكتب. ولا يصبح المقر إلا إذا نص عرض مكتوب على ذلك.']
    ],
    ctaTitle: 'الحديث عن شركتكم بمراكش',
    cta: 'اكتبوا إلى المكتب قبل أي التزام. ويحدد العرض النطاق.',
    whatsapp: 'الكتابة على واتساب',
    quote: 'طلب عرض',
    book: 'حجز موعد',
    socialLabel: 'حسابات المكتب'
  }
};

function pageMain(lang) {
  const c = copy[lang];
  const href = path => `/${lang}/${path}`;
  const services = c.services.map(([title, text]) => `<li><strong>${esc(title)}.</strong> ${esc(text)}</li>`).join('');
  const steps = c.steps.map(([title, text], index) => `<li><strong>${index + 1}. ${esc(title)}.</strong> ${esc(text)}</li>`).join('');
  const faqs = c.faqs.map(([question, answer]) => `<details><summary>${esc(question)}</summary><p>${esc(answer)}</p></details>`).join('');
  const links = c.links.map(([path, label]) => `<li><a href="${href(path)}">${esc(label)}</a></li>`).join('');
  const social = socialProfiles.map(profile => `<a href="${esc(profile.href)}" target="_blank" rel="noopener">${esc(profile.label[lang])}</a>`).join('');
  return `<section class="felexia-extra-section felexia-local-page">
    <p class="felexia-eyebrow">${esc(c.eyebrow)}</p>
    <h1>${esc(c.h1)}</h1>
    <p>${esc(c.lead)}</p>
    <p>${esc(c.role)}</p>
    <h2>${esc(c.servicesTitle)}</h2>
    <p>${esc(c.servicesIntro)}</p>
    <ul>${services}</ul>
    <h2>${esc(c.stepsTitle)}</h2>
    <ol>${steps}</ol>
    <p>${esc(c.timing)}</p>
    <h2>${esc(c.priceTitle)}</h2>
    <p>${esc(c.price)}</p>
    <p><a class="felexia-action" href="${href('tarif/creation/')}">${esc(c.priceLink)}</a></p>
    <h2>${esc(c.placeTitle)}</h2>
    <p>${esc(businessDetails.hostingAddress[lang])}</p>
    <p class="felexia-local-phone">${esc(c.phone)}</p>
    <p><a href="${esc(googleMapsUrl)}" target="_blank" rel="noopener">${esc(c.map)}</a></p>
    <h2>${esc(c.related)}</h2>
    <ul>${links}</ul>
    <h2>${esc(c.faqTitle)}</h2>
    ${faqs}
    <h2>${esc(c.ctaTitle)}</h2>
    <p>${esc(c.cta)}</p>
    <p class="felexia-account-actions"><a class="felexia-action" href="https://wa.me/${company.whatsapp}" target="_blank" rel="noopener">${esc(c.whatsapp)}</a><a class="felexia-action secondary" href="${href('contact/')}">${esc(c.quote)}</a><a class="felexia-action secondary" href="${href('rendez-vous/')}">${esc(c.book)}</a></p>
    <nav class="felexia-social-row" aria-label="${esc(c.socialLabel)}">${social}</nav>
  </section>`;
}

export function addCreationSocietePage(pages) {
  const known = new Set(Object.keys(pages).map(file => '/' + file.replace(/index\.html$/, '')));
  for (const lang of ['fr', 'en', 'ar']) known.add(`/${lang}/${commercialPageSlug}/`);
  for (const lang of ['fr', 'en', 'ar']) {
    const shell = pages[`${lang}/index.html`];
    if (!shell) throw new Error(`Missing ${lang} shell for ${commercialPageSlug}`);
    const $ = load(shell);
    const text = copy[lang];
    $('html').attr({lang, dir: lang === 'ar' ? 'rtl' : 'ltr'});
    $('body').attr('data-lang', lang);
    $('title').text(text.title);
    $('meta[name="description"]').attr('content', text.description);
    $('main').attr('id', 'main').html(pageMain(lang));
    $('.felexia-header-tools').replaceWith(headerTools(lang, commercialPageSlug, known));
    $('footer .felexia-languages').html(languageSwitch(lang, commercialPageSlug, known));
    pages[`${lang}/${commercialPageSlug}/index.html`] = $.html();
  }
  return pages;
}
