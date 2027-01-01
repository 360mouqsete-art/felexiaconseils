import {load} from 'cheerio';
import {company} from './content.mjs';
import {formText} from './forms.mjs';
import {headerTools, languageSwitch} from './header-tools.mjs';

export const mreLandingSlug = 'creation-societe-maroc-mre';

const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

const copy = {
  fr: {
    title: 'Créer votre société au Maroc depuis l’étranger | Felexia Conseils',
    description: 'Créez votre société au Maroc depuis la France, la Belgique, l’Espagne ou le Canada, sans vous déplacer. Felexia Conseils prépare le dossier à distance, par procuration. Cabinet à Marrakech, depuis 2013.',
    eyebrow: 'MRE · création à distance',
    h1: 'Créez votre société au Maroc depuis l’étranger, sans vous déplacer',
    lead: 'Vous vivez en France, en Belgique, en Espagne, au Canada ou ailleurs. Felexia Conseils prépare avec vous la création de votre société au Maroc. Les échanges, les pièces et la signature par procuration se font à distance.',
    whatsapp: 'Écrire sur WhatsApp',
    formCta: 'Envoyer ma demande',
    phone: 'Téléphone/WhatsApp : 06 61 40 03 52',
    stepsTitle: 'Les étapes, traitées à distance',
    stepsIntro: 'Le dossier avance sans exiger votre présence à chaque étape. Une procuration permet de signer et de déposer lorsque vous êtes à l’étranger.',
    steps: [
      ['Choix de la forme', 'SARL ou SARL AU, selon que vous créez seul ou avec des associés. Le choix se fait avec vous, avant de rédiger les statuts.'],
      ['Certificat négatif', 'La demande de nom commercial est préparée pour que la dénomination puisse être réservée auprès de l’organisme compétent.'],
      ['Statuts', 'Les statuts sont rédigés, puis signés, y compris par procuration si vous restez dans votre pays de résidence.'],
      ['Domiciliation', 'Le siège de la société est défini selon l’activité. L’adresse du cabinet ne devient le siège que si une proposition écrite le prévoit.'],
      ['RC, IF, ICE et CNSS', 'Le registre de commerce, l’identifiant fiscal, l’ICE et, lorsque c’est applicable, la CNSS sont préparés dans le dossier déposé auprès des organismes.'],
      ['Compte bancaire', 'L’ouverture du compte de la société est préparée avec les pièces déjà réunies. La banque décide de ses propres conditions, et peut encore demander un déplacement.']
    ],
    whyTitle: 'Pourquoi Felexia Conseils',
    why: [
      'Cabinet de conseil juridique, social et fiscal, basé à Marrakech.',
      'Accompagnement des Marocains résidant à l’étranger et des investisseurs étrangers.',
      'Domiciliation et modifications statutaires, lorsque le projet le demande.',
      'Le cabinet accompagne ces dossiers depuis 2013.'
    ],
    officeTitle: 'Le cabinet à Marrakech',
    office: 'Résidence Al Ihssane, Immeuble 3, Appartement 4, Mabrouka, Marrakech. Vous pouvez avancer depuis l’étranger ; le cabinet reste joignable par WhatsApp.',
    faqTitle: 'Questions fréquentes',
    faqs: [
      ['Quels délais prévoir ?', 'Le calendrier dépend de la disponibilité des pièces, des signatures et du traitement par les organismes. Aucun délai administratif n’est garanti. Le premier échange sert à voir ce qui manque encore dans votre dossier.'],
      ['Quels documents préparer ?', 'Préparez une pièce d’identité, l’activité envisagée, le nom souhaité, le pays de résidence et les informations sur les associés s’il y en a. La liste exacte est confirmée selon la forme choisie et votre situation.'],
      ['Peut-on tout faire à distance ?', 'Le cadrage, les pièces et la signature par procuration se préparent sans déplacement à chaque étape. Certaines banques demandent encore une présence pour le compte. Ce point est vérifié selon votre dossier, sans promesse générale.'],
      ['Et le compte bancaire ?', 'Le compte de la société s’ouvre auprès d’une banque, avec les pièces de constitution. Felexia Conseils prépare le dossier. La banque reste seule décisionnaire, et ses conditions peuvent inclure un déplacement.']
    ],
    formTitle: 'Parler de votre projet',
    formLead: 'Indiquez votre pays de résidence et l’activité envisagée. Le cabinet vous répond sur WhatsApp.',
    name: 'Nom',
    country: 'Pays de résidence',
    activity: 'Projet / activité',
    phoneField: 'Téléphone WhatsApp',
    email: 'E-mail (facultatif)',
    message: 'Message',
    send: 'Envoyer ma demande'
  },
  en: {
    title: 'Set up your company in Morocco from abroad | Felexia Conseils',
    description: 'Set up your company in Morocco from France, Belgium, Spain or Canada without travelling. Felexia Conseils prepares the file remotely, under a power of attorney. Firm in Marrakech, since 2013.',
    eyebrow: 'Moroccans abroad · remote formation',
    h1: 'Set up your company in Morocco from abroad, without travelling',
    lead: 'You live in France, Belgium, Spain, Canada or elsewhere. Felexia Conseils prepares the formation of your Moroccan company with you. Discussions, papers and signature under a power of attorney are handled remotely.',
    whatsapp: 'Write on WhatsApp',
    formCta: 'Send my request',
    phone: 'Phone/WhatsApp: 06 61 40 03 52',
    stepsTitle: 'The steps, handled remotely',
    stepsIntro: 'The file moves forward without requiring your presence at every step. A power of attorney allows signature and filing while you stay in your country of residence.',
    steps: [
      ['Choice of structure', 'SARL or single-member SARL, depending on whether you form the company alone or with partners. The choice is made with you before the articles are drafted.'],
      ['Negative certificate', 'The trade-name request is prepared so the name can be reserved with the competent body.'],
      ['Articles', 'The articles are drafted, then signed, including under a power of attorney if you remain abroad.'],
      ['Registered office', 'The company’s office is set according to the activity. The firm’s address becomes the office only if a written proposal says so.'],
      ['Trade register, tax ID, ICE and CNSS', 'The trade register, tax identifier, ICE and, where applicable, CNSS are prepared in the file submitted to the relevant bodies.'],
      ['Bank account', 'Opening the company account is prepared with the papers already gathered. The bank sets its own conditions and may still ask you to travel.']
    ],
    whyTitle: 'Why Felexia Conseils',
    why: [
      'A legal, social and tax advisory firm based in Marrakech.',
      'Support for Moroccans living abroad and for foreign investors.',
      'Registered-office arrangements and later statutory changes, when the project needs them.',
      'The firm has supported these files since 2013.'
    ],
    officeTitle: 'The firm in Marrakech',
    office: 'Résidence Al Ihssane, Immeuble 3, Appartement 4, Mabrouka, Marrakech. You can move the file forward from abroad; the firm remains reachable on WhatsApp.',
    faqTitle: 'Frequently asked questions',
    faqs: [
      ['What timeline should I expect?', 'Timing depends on the papers, the signatures and processing by the relevant bodies. No administrative deadline is guaranteed. The first conversation is used to see what is still missing.'],
      ['Which documents should I prepare?', 'Prepare an identity document, the intended activity, the preferred name, your country of residence and partner details if any. The exact list is confirmed according to the chosen structure and your situation.'],
      ['Can everything be done remotely?', 'Scoping, papers and signature under a power of attorney can be prepared without travelling at every step. Some banks still ask for a visit to open the account. This is checked for your file, with no general promise.'],
      ['What about the bank account?', 'The company account is opened with a bank, using the formation papers. Felexia Conseils prepares the file. The bank remains the decision-maker, and its conditions may include a visit.']
    ],
    formTitle: 'Tell us about your project',
    formLead: 'Indicate your country of residence and the intended activity. The firm replies on WhatsApp.',
    name: 'Name',
    country: 'Country of residence',
    activity: 'Project / activity',
    phoneField: 'WhatsApp phone',
    email: 'Email (optional)',
    message: 'Message',
    send: 'Send my request'
  },
  ar: {
    title: 'أسّس شركتك في المغرب من الخارج | Felexia Conseils',
    description: 'أسّس شركتك في المغرب من فرنسا أو بلجيكا أو إسبانيا أو كندا دون سفر. تهيئ Felexia Conseils الملف عن بُعد بوكالة. المكتب بمراكش، منذ 2013.',
    eyebrow: 'مغاربة العالم · تأسيس عن بُعد',
    h1: 'أسّس شركتك في المغرب من الخارج، دون أن تنتقل',
    lead: 'تقيمون في فرنسا أو بلجيكا أو إسبانيا أو كندا أو بلد آخر. تهيئ Felexia Conseils معكم تأسيس شركتكم في المغرب. يتم التبادل والوثائق والتوقيع بوكالة عن بُعد.',
    whatsapp: 'الكتابة على واتساب',
    formCta: 'إرسال طلبي',
    phone: 'الهاتف/واتساب : 06 61 40 03 52',
    stepsTitle: 'المراحل، عن بُعد',
    stepsIntro: 'يتقدم الملف دون اشتراط حضوركم في كل خطوة. وتسمح الوكالة بالتوقيع والإيداع وأنتم في بلد الإقامة.',
    steps: [
      ['اختيار الشكل', 'SARL أو SARL AU، حسب التأسيس وحدكم أو مع شركاء. يتم الاختيار معكم قبل صياغة النظام الأساسي.'],
      ['الشهادة السلبية', 'يُهيأ طلب الاسم التجاري حتى يمكن حجز التسمية لدى الجهة المختصة.'],
      ['النظام الأساسي', 'يُصاغ النظام الأساسي ثم يُوقَّع، بما في ذلك بوكالة إذا بقيتم خارج المغرب.'],
      ['التوطين', 'يُحدد مقر الشركة حسب النشاط. ولا يصبح عنوان المكتب مقراً إلا إذا نص عرض مكتوب على ذلك.'],
      ['السجل التجاري والمعرف الضريبي وICE وCNSS', 'يُحضَّر السجل التجاري والمعرف الضريبي وICE، وعند الاقتضاء CNSS، ضمن الملف المودع لدى الجهات.'],
      ['الحساب البنكي', 'يُحضَّر فتح حساب الشركة بالوثائق المجموعة. ويقرر البنك شروطه، وقد يطلب سفراً.']
    ],
    whyTitle: 'لماذا Felexia Conseils',
    why: [
      'مكتب استشارة قانونية واجتماعية وجبائية مقره مراكش.',
      'مواكبة المغاربة المقيمين بالخارج والمستثمرين الأجانب.',
      'التوطين والتعديلات النظامية عندما يحتاجها المشروع.',
      'يواكب المكتب هذه الملفات منذ 2013.'
    ],
    officeTitle: 'المكتب بمراكش',
    office: 'Résidence Al Ihssane, Immeuble 3, Appartement 4, Mabrouka, Marrakech. يمكنكم تقدم الملف من الخارج، ويبقى المكتب متاحاً عبر واتساب.',
    faqTitle: 'أسئلة شائعة',
    faqs: [
      ['أي مدة يُعتد بها؟', 'ترتبط المدة بتوفر الوثائق والتوقيعات ومعالجة الجهات. ولا يُضمن أي أجل إداري. ويُستخدم اللقاء الأول لمعرفة ما ينقص الملف.'],
      ['ما الوثائق التي أحضّرها؟', 'حضّروا وثيقة الهوية والنشاط المرتقب والاسم المطلوب وبلد الإقامة وبيانات الشركاء إن وجدوا. وتُؤكد اللائحة الدقيقة حسب الشكل المختار ووضعيتكم.'],
      ['هل يمكن إنجاز كل شيء عن بُعد؟', 'يمكن تحضير التحديد والوثائق والتوقيع بوكالة دون سفر في كل خطوة. وقد تطلب بعض البنوك حضوراً لفتح الحساب. ويُراجع ذلك حسب ملفكم دون وعد عام.'],
      ['وماذا عن الحساب البنكي؟', 'يُفتح حساب الشركة لدى بنك بوثائق التأسيس. تهيئ Felexia Conseils الملف. ويبقى البنك صاحب القرار، وقد تتضمن شروطه سفراً.']
    ],
    formTitle: 'الحديث عن مشروعكم',
    formLead: 'بيّنوا بلد الإقامة والنشاط المرتقب. ويرد المكتب عبر واتساب.',
    name: 'الاسم',
    country: 'بلد الإقامة',
    activity: 'المشروع / النشاط',
    phoneField: 'هاتف واتساب',
    email: 'البريد الإلكتروني (اختياري)',
    message: 'الرسالة',
    send: 'إرسال طلبي'
  }
};

function landingForm(lang) {
  const c = copy[lang];
  const f = formText[lang];
  const privacy = `/${lang}/politique-confidentialite/`;
  return `<div class="felexia-form-zone" id="demande"><form class="form-card contact-form" method="post" action="/api/contact" data-form-copy="${esc(JSON.stringify(f))}" data-email="${company.email}" data-whatsapp="${company.whatsapp}"><h2>${esc(c.formTitle)}</h2><p>${esc(c.formLead)}</p><p class="small">${esc(f.required)}</p><input type="hidden" name="kind" value="contact"><input type="hidden" name="brief" value="yes"><input type="hidden" name="service" value="mre"><input type="hidden" name="locale" value="${lang}"><input type="hidden" name="language" value="${lang}"><div class="honeypot" aria-hidden="true"><label for="website">Website</label><input id="website" name="website" tabindex="-1" autocomplete="off"></div><div class="form-grid"><div class="field"><label for="name">${esc(c.name)} *</label><input id="name" name="name" type="text" required autocomplete="name" minlength="2" maxlength="120"></div><div class="field"><label for="country">${esc(c.country)} *</label><input id="country" name="country" type="text" required autocomplete="country-name" maxlength="100"></div><div class="field"><label for="activity">${esc(c.activity)} *</label><input id="activity" name="activity" type="text" required maxlength="180"></div><div class="field"><label for="phone">${esc(c.phoneField)} *</label><input id="phone" name="phone" type="tel" required autocomplete="tel" maxlength="40" dir="ltr"></div><div class="field"><label for="email">${esc(c.email)}</label><input id="email" name="email" type="email" autocomplete="email" maxlength="254" dir="ltr"></div><div class="field full"><label for="message">${esc(c.message)} *</label><textarea id="message" name="message" minlength="10" maxlength="3000" required></textarea></div></div><label class="consent"><input type="checkbox" name="consent" required value="yes"><span>${esc(f.consentLaw)} <a href="${privacy}">${esc(f.privacy)}</a>.</span></label><button class="button" type="submit">${esc(c.send)}</button><div class="status" role="status" aria-live="polite" tabindex="-1"></div><div class="fallback" hidden><p>${esc(f.fallbackNote)}</p><a class="button fallback-email" href="mailto:${company.email}">${esc(f.sendEmail)}</a> <a class="button secondary fallback-whatsapp" href="https://wa.me/${company.whatsapp}" target="_blank" rel="noopener noreferrer">${esc(f.sendWhatsapp)}</a></div><p class="small">${esc(f.safe)}</p></form></div>`;
}

function pageMain(lang) {
  const c = copy[lang];
  const steps = c.steps.map(([title, text], index) => `<li><strong>${index + 1}. ${esc(title)}.</strong> ${esc(text)}</li>`).join('');
  const why = c.why.map(item => `<li>${esc(item)}</li>`).join('');
  const faqs = c.faqs.map(([question, answer]) => `<details><summary>${esc(question)}</summary><p>${esc(answer)}</p></details>`).join('');
  return `<section class="felexia-extra-section felexia-local-page felexia-mre-landing">
    <p class="felexia-eyebrow">${esc(c.eyebrow)}</p>
    <h1>${esc(c.h1)}</h1>
    <p>${esc(c.lead)}</p>
    <p class="felexia-mre-hero-actions"><a class="felexia-action" href="https://wa.me/${company.whatsapp}" target="_blank" rel="noopener noreferrer">${esc(c.whatsapp)}</a><a class="felexia-action secondary" href="#demande">${esc(c.formCta)}</a></p>
    <p class="felexia-local-phone">${esc(c.phone)}</p>
    <h2>${esc(c.stepsTitle)}</h2>
    <p>${esc(c.stepsIntro)}</p>
    <ol>${steps}</ol>
    <h2>${esc(c.whyTitle)}</h2>
    <ul>${why}</ul>
    <h2>${esc(c.officeTitle)}</h2>
    <p>${esc(c.office)}</p>
    <p class="felexia-local-phone">${esc(c.phone)}</p>
    <h2>${esc(c.faqTitle)}</h2>
    ${faqs}
    ${landingForm(lang)}
  </section>`;
}

function stripOfficePhone($) {
  $('a[href="tel:+212525410583"], a[href="tel:+212 525 410 583"]').remove();
  $('*').each((_, element) => {
    const node = $(element);
    if (node.children().length) return;
    const text = node.text();
    if (/05\s*25\s*41\s*05\s*83/.test(text)) node.remove();
  });
}

export function addMreLandingPage(pages) {
  const known = new Set(Object.keys(pages).map(file => '/' + file.replace(/index\.html$/, '')));
  for (const lang of ['fr', 'en', 'ar']) known.add(`/${lang}/${mreLandingSlug}/`);
  for (const lang of ['fr', 'en', 'ar']) {
    const shell = pages[`${lang}/index.html`];
    if (!shell) throw new Error(`Missing ${lang} shell for ${mreLandingSlug}`);
    const $ = load(shell);
    const text = copy[lang];
    $('html').attr({lang, dir: lang === 'ar' ? 'rtl' : 'ltr'});
    $('body').attr('data-lang', lang);
    $('title').text(text.title);
    $('meta[name="description"]').attr('content', text.description);
    $('main').attr('id', 'main').html(pageMain(lang));
    $('.felexia-header-tools').replaceWith(headerTools(lang, mreLandingSlug, known));
    $('footer .felexia-languages').html(languageSwitch(lang, mreLandingSlug, known));
    stripOfficePhone($);
    $('footer li').each((_, element) => {
      if (!$(element).text().trim() && !$(element).find('a,img,svg').length) $(element).remove();
    });
    pages[`${lang}/${mreLandingSlug}/index.html`] = $.html();
  }
  return pages;
}
