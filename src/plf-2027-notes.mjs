import {load} from 'cheerio';

const le360 = 'https://fr.le360.ma/economie/plf-2027-la-chambre-des-conseillers-rebat-les-cartes-voici-les-principaux-amendements-adoptes-en_YOA7WZSTMZDSTM4NNTPHRLAG44/';
const medias24 = 'https://medias24.com/2026/12/02/plf-2027-la-facturation-electronique-sera-dabord-facultative-1797609/';

const mark = {
  fr: 'PLF 2027, en cours d’adoption',
  en: '2027 Finance Bill, still being adopted',
  ar: 'مشروع قانون المالية 2027، قيد الاعتماد'
};

const dated = {
  fr: '3 décembre 2026',
  en: '3 December 2026',
  ar: '3 ديسمبر 2026'
};

const topics = {
  einvoice: {
    fr: 'La commission des finances de la Chambre des conseillers a adopté un amendement sur l’article 145-IX du Code général des impôts. Le360 (1er décembre 2026) et Médias24 (2 décembre 2026) indiquent que le recours à la facturation électronique serait d’abord facultatif, pour les contribuables à l’impôt sur les sociétés, à l’impôt sur le revenu au titre des revenus professionnels et à la TVA. Médias24 précise que l’impôt sur le revenu visé est celui du résultat net réel ou du résultat net simplifié. Le dispositif serait ensuite ouvert progressivement aux contribuables dont le chiffre d’affaires du dernier exercice clos dépasse un seuil fixé par voie réglementaire. Ce seuil n’est pas chiffré. Il ne s’appliquerait pas aux fournisseurs de l’État, des collectivités territoriales, des établissements publics et des autres personnes morales de droit public soumis aux marchés publics. L’amendement ne fixe pas de date de démarrage. Ce n’est pas encore une loi.',
    en: 'The finance committee of the Chamber of Councillors adopted an amendment to article 145-IX of the General Tax Code. Le360 (1 December 2026) and Médias24 (2 December 2026) report that electronic invoicing would first be optional, for corporate-tax taxpayers, for income tax on professional income, and for VAT taxpayers. Médias24 specifies that the income tax concerned is that of the real net result or the simplified net result. The scheme would then be opened gradually to taxpayers whose turnover for the last closed year exceeds a threshold set by regulation. That threshold is not stated as a figure. It would not apply to suppliers of the State, local authorities, public establishments and other public legal persons subject to public-procurement rules. The amendment sets no start date. This is not yet a statute.',
    ar: 'اعتمدت لجنة المالية بمجلس المستشارين تعديلاً على المادة 145-IX من المدونة العامة للضرائب. ويشير لوماتان 360 (1 ديسمبر 2026) وميديا 24 (2 ديسمبر 2026) إلى أن اللجوء إلى الفوترة الإلكترونية سيكون أولاً اختيارياً، بالنسبة إلى الخاضعين للضريبة على الشركات، وللضريبة على الدخل عن المداخيل المهنية، وللضريبة على القيمة المضافة. وتحدد ميديا 24 أن الضريبة على الدخل المقصودة هي تلك الناتجة عن النتيجة الصافية الحقيقية أو النتيجة الصافية المبسطة. ثم يُفتح الجهاز تدريجياً للملزمين الذين يتجاوز رقم أعمال آخر سنة مقفلة سقفاً يحدده نص تنظيمي. وهذا السقف غير مرقم. ولا يسري على موردي الدولة والجماعات الترابية والمؤسسات العمومية وباقي أشخاص القانون العام الخاضعين لصفقات عمومية. والتعديل لا يحدد تاريخ انطلاق. وهذا ليس قانوناً بعد.'
  },
  cheque: {
    fr: 'Le360 (1er décembre 2026) rapporte un amendement des groupes de la majorité, adopté en commission. Il institue une contribution libératoire de 1,5 % du montant des chèques concernés, pour régulariser les incidents de paiement de chèques impayés. Elle est plafonnée à 10 000 dirhams pour les personnes physiques et à 50 000 dirhams pour les personnes morales. Le dispositif couvre les chèques présentés au paiement jusqu’au 31 décembre 2026. Le360 indique qu’il vise les incidents antérieurs au 29 janvier 2026, date d’entrée en vigueur de la loi n° 71-24, pour lesquels les amendes pouvaient atteindre 20 % du montant du chèque, et aussi les incidents postérieurs à cette date. Ce n’est pas encore une loi.',
    en: 'Le360 (1 December 2026) reports an amendment by the majority groups, adopted in committee. It creates a liberatory contribution of 1.5% of the amount of the checks concerned, to regularize unpaid-check payment incidents. It is capped at 10,000 dirhams for natural persons and 50,000 dirhams for legal persons. The scheme covers checks presented for payment up to 31 December 2026. Le360 says it targets incidents before 29 January 2026, when Law 71-24 entered into force, for which fines could reach 20% of the check amount, and also incidents after that date. This is not yet a statute.',
    ar: 'ينقل لوماتان 360 (1 ديسمبر 2026) تعديلاً لفرق الأغلبية، اعتُمد في اللجنة. وهو يحدث مساهمة تحررية بنسبة 1,5 % من مبلغ الشيكات المعنية، لتسوية عوارض أداء الشيكات غير المؤداة. وهي محددة في 10 000 درهم للأشخاص الذاتيين و50 000 درهم للأشخاص الاعتباريين. ويغطي الجهاز الشيكات المقدمة للأداء إلى غاية 31 ديسمبر 2026. ويشير لوماتان 360 إلى أنه يخص العوارض السابقة لـ 29 يناير 2026، تاريخ دخول القانون رقم 71.24 حيز التنفيذ، التي كانت الغرامات عنها قد تبلغ 20 % من مبلغ الشيك، وكذا العوارض اللاحقة لهذا التاريخ. وهذا ليس قانوناً بعد.'
  },
  advance: {
    fr: 'Le360 (1er décembre 2026) rapporte un amendement de la CGEM adopté en commission. Il porte sur l’avance d’impôt sur les sociétés applicable aux importations de marchandises destinées à la revente en l’état. Le taux indiqué est de 3 %. La durée passerait de 36 à 24 mois à compter de la première opération d’importation. Une exception vise les sociétés dont le chiffre d’affaires est égal ou supérieur à 50 millions de dirhams et qui disposent d’un commissaire aux comptes. Au-delà de ces 24 mois, l’importateur ne serait plus tenu de verser l’avance s’il présente à l’administration des douanes une attestation de régularité fiscale délivrée depuis moins de 90 jours, contre 30 jours dans le dispositif initial. Ce n’est pas encore une loi. Cette avance n’est pas l’acompte provisionnel trimestriel déjà décrit dans la page.',
    en: 'Le360 (1 December 2026) reports a CGEM amendment adopted in committee. It concerns the corporate-tax advance on imports of goods intended for resale in the same condition. The stated rate is 3%. The period would go from 36 to 24 months from the first import operation. An exception covers companies whose turnover is at least 50 million dirhams and which have a statutory auditor. After those 24 months, the importer would no longer have to pay the advance if they present to the customs administration a tax-regularity certificate issued less than 90 days earlier, compared with 30 days in the initial draft. This is not yet a statute. This advance is not the quarterly instalment already described on the page.',
    ar: 'ينقل لوماتان 360 (1 ديسمبر 2026) تعديلاً للاتحاد العام لمقاولات المغرب اعتُمد في اللجنة. وهو يخص التسبيق على الضريبة على الشركات المطبق على واردات السلع المعدة لإعادة البيع على حالها. والنسبة المذكورة هي 3 %. وتصبح المدة 24 شهراً بدل 36، من أول عملية استيراد. واستثناء يخص الشركات التي يساوي رقم أعمالها 50 مليون درهم أو أكثر ولها مندوب حسابات. وبعد هذه الأشهر الأربعة والعشرين، لن يبقى المستورد ملزماً بأداء التسبيق إذا أدلى لإدارة الجمارك بشهادة انتظام جبائي مسلمة منذ أقل من 90 يوماً، مقابل 30 يوماً في الصيغة الأولى. وهذا ليس قانوناً بعد. وهذا التسبيق ليس القسط الاحتياطي الفصلي الموصوف في الصفحة.'
  },
  cash: {
    fr: 'Le360 (1er décembre 2026) rapporte un amendement de la CGEM et de la majorité, adopté en commission. Il ouvre, du 1er janvier 2027 au 31 décembre 2028, une régularisation des liquidités en billets de banque détenues par des personnes de l’informel qui s’identifient pour la première fois auprès de l’administration fiscale. Le prélèvement est libératoire, de 5 % du montant déclaré au titre de l’impôt sur le revenu, prélevé par la banque et reversé à l’administration. Les sommes ne seraient pas prises en compte dans l’examen de l’ensemble de la situation fiscale prévu à l’article 216 du Code général des impôts. Les liquidités visées sont celles de l’activité professionnelle exercée avant cette identification. Ce n’est pas encore une loi.',
    en: 'Le360 (1 December 2026) reports an amendment by the CGEM and the majority, adopted in committee. From 1 January 2027 to 31 December 2028 it would open a regularization of banknote cash held by people in the informal sector who identify themselves for the first time with the tax administration. The levy is liberatory, 5% of the amount declared for income tax, withheld by the bank and paid to the administration. The sums would not be taken into account in the review of the whole tax position provided for in article 216 of the General Tax Code. The cash concerned is that of the professional activity carried on before that identification. This is not yet a statute.',
    ar: 'ينقل لوماتان 360 (1 ديسمبر 2026) تعديلاً للاتحاد العام لمقاولات المغرب والأغلبية، اعتُمد في اللجنة. وهو يفتح، من 1 يناير 2027 إلى 31 ديسمبر 2028، تسوية سيولة من الأوراق البنكية يحوزها أشخاص في القطاع غير المهيكل يتعرفون لأول مرة لدى الإدارة الجبائية. والاقتطاع تحرري، بنسبة 5 % من المبلغ المصرح به برسم الضريبة على الدخل، تقتطعه البنك وتحوله إلى الإدارة. ولن تحتسب المبالغ في فحص مجموع الوضعية الجبائية المنصوص عليه في المادة 216 من المدونة العامة للضرائب. والسيولة المقصودة هي سيولة النشاط المهني المزاول قبل هذا التعرف. وهذا ليس قانوناً بعد.'
  },
  certificate: {
    fr: 'Le360 (1er décembre 2026) rapporte deux usages distincts de l’attestation de régularité fiscale, adoptés en commission et pas encore une loi. Pour l’avance d’impôt sur les sociétés sur les importations de marchandises destinées à la revente en l’état, l’importateur, au-delà de 24 mois, présenterait à la douane une attestation délivrée depuis moins de 90 jours, contre 30 jours dans le dispositif initial. Pour échapper à la retenue à la source de TVA, un autre amendement porterait la durée de validité de l’attestation de 30 à 90 jours. Le360 écrit que la mouture initiale du projet prévoyait six mois, ramenés à un mois par la première chambre, puis à trois mois en commission. Cette page ne change pas la description du document déjà délivré par la Direction générale des impôts.',
    en: 'Le360 (1 December 2026) reports two separate uses of the tax-regularity certificate, adopted in committee and not yet a statute. For the corporate-tax advance on imports of goods intended for resale in the same condition, the importer, after 24 months, would present to customs a certificate issued less than 90 days earlier, compared with 30 days in the initial draft. To avoid the VAT withholding, another amendment would extend the certificate’s validity from 30 to 90 days. Le360 writes that the initial draft provided six months, cut to one month by the first chamber, then set at three months in committee. This page does not change the description of the document already issued by the General Tax Directorate.',
    ar: 'ينقل لوماتان 360 (1 ديسمبر 2026) استعمالين مختلفين لشهادة الانتظام الجبائي، اعتُمدا في اللجنة وليسا قانوناً بعد. وبخصوص تسبيق الضريبة على الشركات على واردات السلع المعدة لإعادة البيع على حالها، يدلي المستورد، بعد 24 شهراً، للجمارك بشهادة مسلمة منذ أقل من 90 يوماً، مقابل 30 يوماً في الصيغة الأولى. ولتفادي الحجز في المنبع على الضريبة على القيمة المضافة، يرفع تعديل آخر مدة صلاحية الشهادة من 30 إلى 90 يوماً. ويكتب لوماتان 360 أن الصيغة الأولى للمشروع كانت تنص على ستة أشهر، ثم شهر واحد في المجلس الأول، ثم ثلاثة أشهر في اللجنة. وهذه الصفحة لا تغير وصف الوثيقة التي تسلمها المديرية العامة للضرائب اليوم.'
  }
};

const bySlug = {
  'facturation-electronique-maroc': 'einvoice',
  'reformes-fiscales-maroc-2020-2026-chronologie': 'einvoice',
  'cheque-maroc': 'cheque',
  'acomptes-provisionnels-dis-au-maroc': 'advance',
  'impot-sur-les-societes-au-maroc': 'advance',
  'loi-de-finances-2026-au-maroc': 'cash',
  'attestation-regularite-fiscale-dgi-2026': 'certificate'
};

function sources(lang, topic) {
  const items = topic === 'einvoice'
    ? [[le360, 'Le360, 1er décembre 2026', 'Le360, 1 December 2026', 'لوماتان 360، 1 ديسمبر 2026'], [medias24, 'Médias24, 2 décembre 2026', 'Médias24, 2 December 2026', 'ميديا 24، 2 ديسمبر 2026']]
    : [[le360, 'Le360, 1er décembre 2026', 'Le360, 1 December 2026', 'لوماتان 360، 1 ديسمبر 2026']];
  const label = lang === 'ar' ? 'المصادر' : lang === 'en' ? 'Sources' : 'Sources';
  const links = items.map(([href, fr, en, ar]) => `<a href="${href}">${lang === 'ar' ? ar : lang === 'en' ? en : fr}</a>`).join(' · ');
  return `<p><span>${label} : </span>${links}</p>`;
}

export function applyPlf2027Notes(pages) {
  for (const [file, html] of Object.entries(pages)) {
    const match = file.match(/^(fr|en|ar)\/guides\/([^/]+)\/index\.html$/);
    if (!match || !bySlug[match[2]]) continue;
    const lang = match[1];
    const topic = bySlug[match[2]];
    const $ = load(html);
    if ($('[data-plf-2027]').length) continue;
    const aside = $(`<aside class="felexia-plf-2027" data-plf-2027="${topic}" role="note"></aside>`);
    aside.append(`<p><strong>${dated[lang]} — ${mark[lang]}.</strong> ${topics[topic][lang]}</p>`);
    aside.append(sources(lang, topic));
    if (topic === 'einvoice') {
      const more = lang === 'ar'
        ? 'التفصيل في دليل 3 ديسمبر 2026.'
        : lang === 'en'
          ? 'The detail is in the 3 December 2026 guide.'
          : 'Le détail est dans le guide du 3 décembre 2026.';
      aside.append(`<p><a href="/${lang}/guides/facture-electronique-2027/">${more}</a></p>`);
    }
    const heading = $('main h1').first();
    if (heading.length) heading.after(aside);
    else $('main').prepend(aside);
    const meta = $('meta[property="article:modified_time"]');
    if (meta.length) meta.attr('content', '2026-12-03');
    else $('head').append('<meta property="article:modified_time" content="2026-12-03">');
    pages[file] = $.html();
  }
  return pages;
}
