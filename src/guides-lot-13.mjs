const t = (fr, en, ar) => ({fr, en, ar});
const link = (path, fr, en, ar) => ({path, label:t(fr, en, ar)});
const src = (fr, en, ar, href) => ({name:t(fr, en, ar), href});

const cgi = 'https://www.tax.gov.ma/wps/wcm/connect/08712531-1e81-4e28-a38b-2bd9edf8e09e/CGI+2026+FR.pdf?MOD=AJPERES';

const sources = [
  src(
    'Direction générale des impôts, Code général des impôts, édition 2026, articles 232, 236, 237, 239, 240 et 241',
    'General Tax Directorate, General Tax Code, 2026 edition, articles 232, 236, 237, 239, 240 and 241',
    'المديرية العامة للضرائب، المدونة العامة للضرائب، طبعة 2026، المواد 232 و236 و237 و239 و240 و241',
    cgi
  ),
  src(
    'Direction générale des impôts, page des éditions du Code général des impôts, édition 2026 indiquée au 30 décembre 2025',
    'General Tax Directorate, page of the General Tax Code editions, 2026 edition listed on 30 December 2025',
    'المديرية العامة للضرائب، صفحة طبعات المدونة العامة للضرائب، طبعة 2026 المؤشرة في 30 ديسمبر 2025',
    'https://www.tax.gov.ma/wps/portal/DGI/Documentation-fiscale/Arretes'
  ),
  src(
    'Portail de la Direction générale des impôts',
    'General Tax Directorate portal',
    'بوابة المديرية العامة للضرائب',
    'https://www.tax.gov.ma/'
  ),
  src(
    'Secrétariat général du gouvernement, Bulletin officiel',
    'General Secretariat of the Government, Official Gazette',
    'الأمانة العامة للحكومة، الجريدة الرسمية',
    'https://www.sgg.gov.ma/'
  )
];

export const lot13 = [
  {
    slug:'delai-prescription-fiscale-maroc-2026',
    category:t('Fiscalité', 'Tax', 'الضريبة'),
    fiscal:true,
    modifiedOn:'2026-12-06',
    updated:t(
      'Dernière mise à jour : 6 décembre 2026. Le texte lu est l’édition 2026 du Code général des impôts. Relisez-le avant de décider.',
      'Last updated: 6 December 2026. The text read is the 2026 edition of the General Tax Code. Read it again before you decide.',
      'آخر تحيين: 6 ديسمبر 2026. النص المقروء هو طبعة 2026 من المدونة العامة للضرائب. أعيدوا قراءته قبل القرار.'
    ),
    title:t(
      'Délai de prescription fiscale au Maroc 2026',
      'The tax limitation period in Morocco in 2026',
      'أجل التقادم الجبائي بالمغرب 2026'
    ),
    description:t(
      'L’article 232 de l’édition 2026 du Code général des impôts fixe le droit de réparer jusqu’au 31 décembre de la quatrième année, puis les cas d’interruption et de suspension. Les articles 236, 239, 240 et 241 s’y rattachent. Le cabinet ne notifie aucun contrôle.',
      'Article 232 of the 2026 edition of the General Tax Code sets the right to correct until 31 December of the fourth year, then the cases of interruption and suspension. Articles 236, 239, 240 and 241 connect to it. The firm notifies no audit.',
      'تحدد المادة 232 من طبعة 2026 للمدونة العامة للضرائب حق الإصلاح إلى غاية 31 ديسمبر من السنة الرابعة، ثم حالات الانقطاع والتوقف. وترتبط بها المواد 236 و239 و240 و241. والمكتب لا يبلغ أي مراقبة.'
    ),
    sections:[
      {
        heading:t('Le texte lu, et ce que cette page ne refait pas', 'The text read, and what this page does not repeat', 'النص المقروء، وما لا تعيده هذه الصفحة'),
        paragraphs:[
          t(
            'Le texte lu est l’édition 2026 du Code général des impôts, publiée en PDF par la Direction générale des impôts. La page des éditions indique la date du 30 décembre 2025 à côté de ce fichier. Felexia Conseils est un cabinet privé de conseil, non affilié à l’administration. Il ne notifie pas un contrôle, il n’interrompt pas un délai, et il ne prononce pas un dégrèvement.',
            'The text read is the 2026 edition of the General Tax Code, published as a PDF by the General Tax Directorate. The editions page shows the date 30 December 2025 next to that file. Felexia Conseils is a private advisory firm, not affiliated with the administration. It does not notify an audit, it does not interrupt a period, and it does not grant relief.',
            'النص المقروء هو طبعة 2026 من المدونة العامة للضرائب، المنشورة في PDF لدى المديرية العامة للضرائب. وتظهر صفحة الطبعات تاريخ 30 ديسمبر 2025 إلى جانب هذا الملف. Felexia Conseils مكتب خاص للاستشارة، غير تابع للإدارة. وهو لا يبلغ مراقبة، ولا يقطع أجلاً، ولا يقرر تخفيضاً.'
          ),
          t(
            'La page déjà en ligne sur la [réclamation](guides/reclamation-recours-imposition-maroc-2026) décrit les commissions et le recours. Celle sur le [contrôle fiscal](/fr/guides/controle-fiscal-au-maroc-ce-quil-faut-savoir) décrit la préparation d’une vérification. Ici, il s’agit du délai dans lequel l’administration peut encore réparer, et de ce qui l’interrompt ou le suspend.',
            'The page already online on a [claim](guides/reclamation-recours-imposition-maroc-2026) describes the commissions and the appeal. The one on a [tax audit](/fr/guides/controle-fiscal-au-maroc-ce-quil-faut-savoir) describes preparing for a verification. Here, the subject is the time within which the administration can still correct, and what interrupts or suspends it.',
            'الصفحة المنشورة عن [التظلم](guides/reclamation-recours-imposition-maroc-2026) تصف اللجان والطعن. وتلك المتعلقة بـ[المراقبة الجبائية](/fr/guides/controle-fiscal-au-maroc-ce-quil-faut-savoir) تصف التحضير للفحص. وهنا المقصود هو الأجل الذي يمكن للإدارة أن تُصلح فيه، وما يقطعه أو يوقفه.'
          )
        ]
      },
      {
        heading:t('Jusqu’au 31 décembre de la quatrième année', 'Until 31 December of the fourth year', 'إلى غاية 31 ديسمبر من السنة الرابعة'),
        paragraphs:[
          t(
            'L’article 232-I dit que l’administration peut réparer les insuffisances, les erreurs et les omissions totales ou partielles dans la détermination des bases, le calcul de l’impôt, de la taxe ou des droits d’enregistrement. Elle peut aussi réparer les omissions d’impôts ou de taxes lorsque le contribuable n’a pas déposé les déclarations qu’il devait souscrire, et les insuffisances de prix ou de déclarations estimatives dans les actes et conventions. Ces réparations peuvent être faites jusqu’au 31 décembre de la quatrième année suivant celle de la clôture de l’exercice concerné, ou celle au cours de laquelle le contribuable a acquis le revenu imposable, ou au titre de laquelle la taxe est due, pour les régularisations du premier cas.',
            'Article 232-I says the administration can correct total or partial shortfalls, errors and omissions in determining the bases and in calculating the tax or the registration duties. It can also correct omitted taxes when the taxpayer did not file the returns that had to be filed, and shortfalls in price or in estimated declarations in deeds and agreements. These corrections can be made until 31 December of the fourth year following the closing of the exercise concerned, or the year in which the taxpayer acquired the taxable income, or the year for which the tax is due, for the regularizations of the first case.',
            'تقول المادة 232-I إن الإدارة يمكنها إصلاح النقص والأخطاء والإغفالات الكلية أو الجزئية في تحديد أسس الفرض واحتساب الضريبة أو الرسم أو واجبات التسجيل. ويمكنها أيضاً إصلاح إغفال ضرائب أو رسوم حين لم يودع الملزم التصاريح التي كان عليه تقديمها، ونقص الأثمان أو التصاريح التقديرية في العقود والاتفاقات. ويمكن إجراء هذه الإصلاحات إلى غاية 31 ديسمبر من السنة الرابعة التي تلي سنة اختتام السنة المعنية، أو السنة التي اكتسب فيها الملزم الدخل المفروض، أو السنة التي يكون الرسم مستحقاً بعنوانها، بالنسبة إلى تسويات الحالة الأولى.'
          ),
          t(
            'Le même paragraphe ajoute deux autres points de départ, toujours jusqu’au 31 décembre de la quatrième année suivante. Pour une cession d’un bien ou d’un droit réel immobilier au sens de l’article 61, c’est l’année au cours de laquelle la cession a été révélée à l’administration par l’enregistrement d’un acte ou d’une déclaration, ou par le dépôt de la déclaration de l’article 83. Pour une cession de valeurs mobilières et d’autres titres de capital ou de créance, c’est l’année de la révélation par l’enregistrement d’un acte ou d’une déclaration, ou par le dépôt de la déclaration de l’article 84. Appliqué à une clôture en 2022, le premier cas écrit donc le 31 décembre 2026. Ce n’est pas une date spéciale : c’est la quatrième année suivant 2022.',
            'The same paragraph adds two other starting points, still until 31 December of the following fourth year. For a transfer of property or of a real property right within the meaning of article 61, it is the year in which the transfer was revealed to the administration by registration of a deed or a declaration, or by filing the declaration of article 83. For a transfer of securities and other capital or debt instruments, it is the year of revelation by registration of a deed or a declaration, or by filing the declaration of article 84. Applied to a closing in 2022, the first case therefore writes 31 December 2026. That is not a special date: it is the fourth year after 2022.',
            'وتضيف الفقرة نفسها نقطتي انطلاق أخريين، دائماً إلى غاية 31 ديسمبر من السنة الرابعة التالية. وبخصوص تفويت عقار أو حق عيني عقاري بالمعنى الوارد في المادة 61، فهي السنة التي كُشف فيها التفويت للإدارة بتسجيل عقد أو تصريح، أو بإيداع تصريح المادة 83. وبخصوص تفويت قيم منقولة وسندات رأس مال أو دين أخرى، فهي سنة الكشف بتسجيل عقد أو تصريح، أو بإيداع تصريح المادة 84. وإذا طُبقت الحالة الأولى على اختتام في 2022، فهي تكتب 31 ديسمبر 2026. وهذا ليس تاريخاً خاصاً: إنها السنة الرابعة بعد 2022.'
          ),
          t(
            'Lorsque l’impôt est perçu par retenue à la source, l’article 232-II permet de réparer, à l’égard de la personne chargée d’opérer ou d’acquitter la retenue, jusqu’au 31 décembre de la quatrième année suivant celle au cours de laquelle les sommes dues devaient être versées au Trésor. L’article 232-IV fixe, pour les droits d’enregistrement, un délai de quatre ans à compter de la date de l’enregistrement de l’acte ou de la convention.',
            'When the tax is collected by withholding, article 232-II allows a correction, against the person required to make or to pay the withholding, until 31 December of the fourth year following the year in which the sums due should have been paid to the Treasury. Article 232-IV sets, for registration duties, a period of four years from the date of registration of the deed or the agreement.',
            'حين تُستخلص الضريبة عن طريق الحجز في المنبع، تسمح المادة 232-II بالإصلاح، تجاه الشخص المكلف بإجراء الحجز أو بأدائه، إلى غاية 31 ديسمبر من السنة الرابعة التي تلي السنة التي كان يجب فيها دفع المبالغ المستحقة إلى الخزينة. وتحدد المادة 232-IV، بالنسبة إلى واجبات التسجيل، أجلاً من أربع سنوات من تاريخ تسجيل العقد أو الاتفاق.'
          )
        ]
      },
      {
        heading:t('Ce qui prolonge le regard en arrière', 'What extends the look backward', 'ما يمد النظر إلى الوراء'),
        paragraphs:[
          t(
            'L’article 232-III vise le cas où des déficits ou des crédits de taxe, afférents à des périodes d’imposition ou à des exercices déjà prescrits, ont été imputés sur le revenu, le résultat ou la taxe d’une période non prescrite. Le droit de réparer peut alors s’étendre aux quatre dernières périodes ou aux quatre derniers exercices prescrits. Le redressement ne peut pas excéder le montant des déficits ou des crédits imputés sur la période ou l’exercice non prescrit. Le mot que l’article place à côté d’« exercices » n’est pas reproduit ici.',
            'Article 232-III covers the case where losses or tax credits, relating to assessment periods or exercises that are already time-barred, have been set against the income, the result or the tax of a period that is not time-barred. The right to correct can then extend to the last four time-barred periods or the last four time-barred exercises. The adjustment cannot exceed the amount of the losses or credits set against the period or exercise that is not time-barred. The word the article places next to “exercises” is not repeated here.',
            'تهم المادة 232-III الحالة التي تُخصم فيها عجوزات أو أرصدة رسم، متعلقة بفترات فرض أو بسنوات سقطت بالتقادم، من دخل أو نتيجة أو رسم فترة لم يسقط تقادمها. ويمكن آنذاك أن يمتد حق الإصلاح إلى الفترات الأربع الأخيرة أو السنوات الأربع الأخيرة المتقادمة. ولا يمكن أن يتجاوز التصحيح مبلغ العجوزات أو الأرصدة المخصومة من الفترة أو السنة غير المتقادمة. والكلمة التي تضعها المادة إلى جانب « السنوات » لا تُعاد هنا.'
          ),
          t(
            'Le paragraphe VIII de l’article 232 ouvre des dérogations. Il permet, dans des cas qu’il numérote, d’établir des droits, des pénalités ou des majorations même si le délai a expiré. Les 1°, 15°, 18° et 22°, dans le texte lu, écrivent un plafond de dix ans. Le 15° vise les contribuables qui n’ont pas déposé leur déclaration : les droits, la pénalité et les majorations sont exigibles pour toutes les années non déclarées, sans que ce délai puisse être supérieur à dix ans. Cette page ne reprend pas les autres cas numérotés. L’article les énumère.',
            'Paragraph VIII of article 232 opens exceptions. In cases it numbers, it allows duties, penalties or surcharges to be assessed even if the period has expired. Points 1, 15, 18 and 22, in the text read, write a ceiling of ten years. Point 15 covers taxpayers who did not file their return: the duties, the penalty and the surcharges are due for every year that was not declared, without that period being able to exceed ten years. This page does not repeat the other numbered cases. The article lists them.',
            'تفتح الفقرة VIII من المادة 232 استثناءات. وهي تسمح، في حالات ترقمها، بفرض واجبات أو غرامات أو زيادات حتى إذا انقضى الأجل. وتكتب النقط 1 و15 و18 و22، في النص المقروء، سقفاً من عشر سنوات. وتهم النقطة 15 الملزمين الذين لم يودعوا تصريحهم: الواجبات والغرامة والزيادات مستحقة عن كل السنوات غير المصرح بها، دون أن يمكن أن يتجاوز هذا الأجل عشر سنوات. وهذه الصفحة لا تعيد الحالات المرقمة الأخرى. والمادة تسردها.'
          )
        ]
      },
      {
        heading:t('Interruption et suspension', 'Interruption and suspension', 'الانقطاع والتوقف'),
        paragraphs:[
          t(
            'L’article 232-V interrompt la prescription par la notification prévue à l’article 216 (I et III), à l’article 220-I, à l’article 221-I, à l’article 221 bis (I et II), à l’article 222-A, à l’article 224, à l’article 228-I et au premier alinéa de l’article 229. Une note de l’édition 2026 rattache la mention de l’article 216-I et III aux articles 6 et 7 des lois de finances n° 55-23 et n° 50-25, pour 2024 et 2026. La prescription est aussi interrompue par l’envoi des demandes de renseignements prévues au onzième alinéa de l’article 212-I. Le paragraphe VII ajoute que les insuffisances de perception, les erreurs et les omissions dans la liquidation et l’émission des impôts peuvent être réparées dans le même délai, et que ce délai est interrompu par la mise en recouvrement du rôle, de l’état de produits ou de l’ordre de recettes.',
            'Article 232-V interrupts the limitation period by the notification provided for in article 216 (I and III), article 220-I, article 221-I, article 221 bis (I and II), article 222-A, article 224, article 228-I and the first paragraph of article 229. A note in the 2026 edition links the mention of article 216-I and III to articles 6 and 7 of Finance Laws 55-23 and 50-25, for 2024 and 2026. The period is also interrupted by sending the requests for information provided for in the eleventh paragraph of article 212-I. Paragraph VII adds that shortfalls in collection, and errors and omissions in assessing and issuing the taxes, can be corrected within the same period, and that this period is interrupted by putting the roll, the statement of revenue or the collection order into collection.',
            'تقطع المادة 232-V التقادم بالتبليغ المنصوص عليه في المادة 216 (I وIII)، والمادة 220-I، والمادة 221-I، والمادة 221 مكرر (I وII)، والمادة 222-أ، والمادة 224، والمادة 228-I، والفقرة الأولى من المادة 229. وتربط حاشية طبعة 2026 ذكر المادة 216-I وIII بالمادتين 6 و7 من قانوني المالية رقم 55.23 و50.25، لسنتي 2024 و2026. ويُقطع التقادم أيضاً بإرسال طلبات المعلومات المنصوص عليها في البند الحادي عشر من المادة 212-I. وتضيف الفقرة VII أن نقص التحصيل والأخطاء والإغفالات في تصفية الضرائب وإصدارها يمكن إصلاحها في الأجل نفسه، وأن هذا الأجل ينقطع بوضع جدول التحصيل أو بيان المنتوجات أو أمر المداخيل في التحصيل.'
          ),
          t(
            'L’article 232-VI suspend la prescription pendant deux périodes. La première va de la date d’introduction du pourvoi devant la commission locale de taxation, la commission régionale du recours fiscal ou la commission nationale du recours fiscal, jusqu’à l’expiration d’un délai de trois mois suivant la date de notification de la décision de ces commissions. La seconde va de la date d’introduction du recours judiciaire jusqu’à l’expiration d’un délai de trois mois suivant la date de notification de la décision judiciaire ayant force de chose jugée, sous réserve du paragraphe VI de l’article 220.',
            'Article 232-VI suspends the limitation period during two stretches. The first runs from the date the application is filed with the local assessment commission, the regional tax appeal commission or the national tax appeal commission, until a period of three months expires after the date of notification of those commissions’ decision. The second runs from the date the court appeal is filed until a period of three months expires after the date of notification of the judicial decision that has the force of res judicata, subject to paragraph VI of article 220.',
            'توقف المادة 232-VI التقادم خلال فترتين. تمتد الأولى من تاريخ تقديم الطعن أمام اللجنة المحلية للضريبة أو اللجنة الجهوية للطعون الجبائية أو اللجنة الوطنية للطعون الجبائية، إلى انصرام أجل ثلاثة أشهر بعد تاريخ تبليغ مقرر هذه اللجان. وتمتد الثانية من تاريخ تقديم الطعن القضائي إلى انصرام أجل ثلاثة أشهر بعد تاريخ تبليغ المقرر القضائي الحائز لقوة الشيء المقضي به، مع مراعاة الفقرة VI من المادة 220.'
          )
        ]
      },
      {
        heading:t('Les délais voisins, lus dans les articles suivants', 'The neighbouring periods, read in the following articles', 'الآجال المجاورة، مقروءة في المواد التالية'),
        paragraphs:[
          t(
            'L’article 236 oblige le ministre chargé des finances, ou la personne déléguée par lui, à prononcer dans le délai de l’article 232 le dégrèvement des impositions reconnues former surtaxe, double emploi ou faux emploi. Il peut aussi, à la demande du contribuable, accorder une remise ou une modération des majorations, amendes et pénalités. L’article 237 permet à l’administration, pendant l’instruction d’une demande de décharge, de réduction, de restitution ou de remboursement, d’opposer une compensation avec des droits encore dus pour des insuffisances ou des omissions non contestées, constatées dans des impositions non atteintes par la prescription.',
            'Article 236 requires the minister in charge of finance, or the person delegated by him, to grant, within the period of article 232, relief from assessments recognised as an overcharge, a double use or a wrongful use. He may also, at the taxpayer’s request, grant a waiver or a reduction of surcharges, fines and penalties. Article 237 allows the administration, while reviewing a request for discharge, reduction, restitution or refund, to set off justified relief against duties still owed for uncontested shortfalls or omissions found in assessments that prescription has not reached.',
            'تُلزم المادة 236 الوزير المكلف بالمالية، أو الشخص المفوض من لدنه، بأن يقرر داخل أجل المادة 232 تخفيض الضرائب التي يُعترف بأنها تشكل إفراطاً أو ازدواجية أو استعمالاً غير صحيح. ويمكنه أيضاً، بطلب من الملزم، منح إبراء أو تخفيف للزيادات والغرامات والذعائر. وتسمح المادة 237 للإدارة، أثناء دراسة طلب إبراء أو تخفيض أو إرجاع أو استرداد، بأن تجري مقاصة مع واجبات ما زالت مستحقة عن نقص أو إغفال غير منازع فيه، معاين في ضرائب لم يبلغها التقادم.'
          ),
          t(
            'L’article 239 permet, en cas de perte de loyers établie par tout moyen de preuve, d’obtenir la réduction ou la décharge de l’impôt afférent aux loyers non recouvrés, si la requête est adressée au directeur général des impôts ou à la personne déléguée par lui avant l’expiration du délai de l’article 232. L’article 240 prescrit la demande de restitution de TVA à l’expiration de la quatrième année qui suit celle au titre de laquelle l’imposition objet de la demande a été payée. L’article 241 rend recevables les demandes de restitution de droits d’enregistrement indûment perçus dans un délai de quatre ans à compter de la date de l’enregistrement. Il ajoute que les droits régulièrement perçus sur des actes ensuite révoqués ou résolus ne sont pas sujets à restitution.',
            'Article 239 allows, where a loss of rent is shown by any means of proof, a reduction or a discharge of the tax on rent that was not collected, if the request is sent to the director-general of taxes or to the person delegated by him before the period of article 232 expires. Article 240 time-bars a VAT refund claim at the end of the fourth year following the year for which the tax covered by the claim was paid. Article 241 makes claims for refund of registration duties unduly collected admissible within four years from the date of registration. It adds that duties properly collected on deeds that are later revoked or cancelled are not refundable.',
            'تسمح المادة 239، عند فقدان كراء مثبت بأي وسيلة إثبات، بالحصول على تخفيض أو إبراء من الضريبة المتعلقة بالكراء غير المقبوض، إذا وُجه الطلب إلى المدير العام للضرائب أو إلى الشخص المفوض من لدنه قبل انصرام أجل المادة 232. وتجعل المادة 240 طلب استرداد الضريبة على القيمة المضافة متقادماً عند انصرام السنة الرابعة التي تلي السنة التي دُفعت بعنوانها الضريبة موضوع الطلب. وتقبل المادة 241 طلبات استرداد واجبات التسجيل المقبوضة بغير حق داخل أجل أربع سنوات من تاريخ التسجيل. وتضيف أن الواجبات المقبوضة بوجه صحيح على عقود أُلغيت أو فُسخت لاحقاً لا تُسترد.'
          )
        ]
      },
      {
        heading:t('Ce que le cabinet ne fait pas', 'What the firm does not do', 'ما لا يفعله المكتب'),
        paragraphs:[
          t(
            'Felexia Conseils peut aider à lire si une année est encore dans le délai écrit à l’article 232, et à distinguer l’interruption de la suspension. Il ne calcule pas l’impôt à la place de l’administration. Il n’envoie pas la notification qui interrompt le délai. Aucun honoraire n’est indiqué ici. La page [conseil fiscal](conseil-fiscal) cadre un échange. Le [contact](contact) sert à le demander. N’y déposez pas un avis de vérification : apportez l’année concernée et la question précise.',
            'Felexia Conseils can help read whether a year is still inside the period written in article 232, and separate interruption from suspension. It does not calculate the tax in place of the administration. It does not send the notification that interrupts the period. No fee is stated here. The [tax advisory](conseil-fiscal) page frames a conversation. [Contact](contact) is for requesting it. Do not put an audit notice in it: bring the year concerned and the precise question.',
            'يمكن لـ Felexia Conseils المساعدة على قراءة ما إذا كانت سنة ما زالت داخل الأجل المكتوب في المادة 232، وعلى التمييز بين الانقطاع والتوقف. وهو لا يحتسب الضريبة بدل الإدارة. ولا يرسل التبليغ الذي يقطع الأجل. ولا تُذكر هنا أي أتعاب. وتؤطر صفحة [الاستشارة الضريبية](conseil-fiscal) حواراً. و[الاتصال](contact) لطلبه. ولا تضعوا فيه إشعاراً بالمراقبة: أحضروا السنة المعنية والسؤال المحدد.'
          )
        ]
      }
    ],
    faqs:[
      {
        q:t('Quel est le délai ordinaire ?', 'What is the ordinary period?', 'ما الأجل العادي؟'),
        a:t('Jusqu’au 31 décembre de la quatrième année suivant la clôture, l’acquisition du revenu ou l’année au titre de laquelle la taxe est due, pour le premier cas de l’article 232-I. Une clôture en 2022 mène ainsi au 31 décembre 2026.', 'Until 31 December of the fourth year after closing, acquisition of the income, or the year for which the tax is due, for the first case of article 232-I. A closing in 2022 therefore leads to 31 December 2026.', 'إلى غاية 31 ديسمبر من السنة الرابعة التي تلي الاختتام أو اكتساب الدخل أو السنة التي يكون الرسم مستحقاً بعنوانها، في الحالة الأولى من المادة 232-I. واختتام في 2022 يؤدي بذلك إلى 31 ديسمبر 2026.')
      },
      {
        q:t('Qu’est-ce qui interrompt la prescription ?', 'What interrupts the limitation period?', 'ما الذي يقطع التقادم؟'),
        a:t('Les notifications énumérées à l’article 232-V, l’envoi des demandes de renseignements du onzième alinéa de l’article 212-I, et, pour la liquidation et l’émission, la mise en recouvrement du rôle, de l’état de produits ou de l’ordre de recettes.', 'The notifications listed in article 232-V, sending the requests for information in the eleventh paragraph of article 212-I, and, for assessment and issue, putting the roll, the statement of revenue or the collection order into collection.', 'التبليغات المذكورة في المادة 232-V، وإرسال طلبات المعلومات في البند الحادي عشر من المادة 212-I، وبالنسبة إلى التصفية والإصدار، وضع جدول التحصيل أو بيان المنتوجات أو أمر المداخيل في التحصيل.')
      },
      {
        q:t('La saisine d’une commission suspend-elle le délai ?', 'Does applying to a commission suspend the period?', 'هل يوقف تقديم الطلب إلى لجنة الأجل؟'),
        a:t('Oui, selon l’article 232-VI, depuis l’introduction du pourvoi jusqu’à trois mois après la notification de la décision de la commission locale, régionale ou nationale. Le recours judiciaire suspend aussi, jusqu’à trois mois après la notification de la décision ayant force de chose jugée.', 'Yes, under article 232-VI, from filing the application until three months after notification of the decision of the local, regional or national commission. A court appeal also suspends it, until three months after notification of the decision that has the force of res judicata.', 'نعم، حسب المادة 232-VI، من تقديم الطعن إلى ثلاثة أشهر بعد تبليغ مقرر اللجنة المحلية أو الجهوية أو الوطنية. والطعن القضائي يوقف أيضاً، إلى ثلاثة أشهر بعد تبليغ المقرر الحائز لقوة الشيء المقضي به.')
      },
      {
        q:t('Une année non déclarée échappe-t-elle toujours au délai ?', 'Does an undeclared year always escape the period?', 'هل تفلت سنة غير مصرح بها دائماً من الأجل؟'),
        a:t('Non. L’article 232-VIII-15° rend les droits exigibles pour toutes les années non déclarées, même si le délai a expiré, sans que ce délai puisse dépasser dix ans. D’autres numéros du même paragraphe ont d’autres règles. Le texte les distingue.', 'No. Article 232-VIII-15 makes the duties due for every undeclared year, even if the period has expired, without that period being able to exceed ten years. Other numbers in the same paragraph have other rules. The text separates them.', 'لا. تجعل المادة 232-VIII-15 الواجبات مستحقة عن كل السنوات غير المصرح بها، حتى إذا انقضى الأجل، دون أن يمكن أن يتجاوز هذا الأجل عشر سنوات. ولأرقام أخرى في الفقرة نفسها قواعد أخرى. والنص يميزها.')
      },
      {
        q:t('Le cabinet arrête-t-il le délai ?', 'Does the firm stop the period?', 'هل يوقف المكتب الأجل؟'),
        a:t('Non. Felexia Conseils est un cabinet privé. La notification qui interrompt le délai est celle de l’administration, dans les cas écrits à l’article 232.', 'No. Felexia Conseils is a private firm. The notification that interrupts the period is the administration’s, in the cases written in article 232.', 'لا. فـ Felexia Conseils مكتب خاص. والتبليغ الذي يقطع الأجل هو تبليغ الإدارة، في الحالات المكتوبة في المادة 232.')
      }
    ],
    links:[
      link('guides/declaration-honoraires-remunerations-tiers-article-151-maroc-2026', 'La déclaration des honoraires versés aux tiers', 'The return of fees paid to third parties', 'تصريح الأتعاب المدفوعة للغير'),
      link('guides/reclamation-recours-imposition-maroc-2026', 'La réclamation et le recours', 'The claim and the appeal', 'التظلم والطعن'),
      link('/fr/guides/controle-fiscal-au-maroc-ce-quil-faut-savoir/', 'Le contrôle fiscal', 'The tax audit', 'المراقبة الجبائية'),
      link('conseil-fiscal', 'Conseil fiscal', 'Tax advisory', 'الاستشارة الضريبية'),
      link('contact', 'Demander un échange', 'Request a conversation', 'طلب حوار')
    ],
    sources
  }
];
