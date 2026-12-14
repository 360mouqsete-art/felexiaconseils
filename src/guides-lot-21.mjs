const t = (fr, en, ar) => ({fr, en, ar});
const link = (path, fr, en, ar) => ({path, label:t(fr, en, ar)});
const src = (fr, en, ar, href) => ({name:t(fr, en, ar), href});

const adala = 'https://adala.justice.gov.ma/api/uploads/2024/12/02/%D8%B8%D9%87%D9%8A%D8%B1%20%D8%B4%D8%B1%D9%8A%D9%81%20%D8%A8%D9%85%D8%AB%D8%A7%D8%A8%D8%A9%20%D9%82%D8%A7%D9%86%D9%88%D9%86%20%D8%B1%D9%82%D9%85%201.72.184%20%D9%8A%D8%AA%D8%B9%D9%84%D9%82%20%D8%A8%D9%86%D8%B8%D8%A7%D9%85%20%D8%A7%D9%84%D8%B6%D9%85%D8%A7%D9%86%20%D8%A7%D9%84%D8%A7%D8%AC%D8%AA%D9%85%D8%A7%D8%B9%D9%8A-1733144768946.pdf';

const sources = [
  src(
    'Ministère de la Justice, portail Adala, dahir portant loi n° 1-72-184 du 27 juillet 1972 relatif au régime de sécurité sociale, consolidation datée du 24 janvier 2019, articles 53, 53 bis, 54, 55, 56, 63, 64, 65, 77, 77 bis et 78',
    'Ministry of Justice, Adala portal, dahir-law 1-72-184 of 27 July 1972 on the social security scheme, consolidation dated 24 January 2019, articles 53, 53 bis, 54, 55, 56, 63, 64, 65, 77, 77 bis and 78',
    'وزارة العدل، بوابة عدالة، الظهير الشريف بمثابة قانون رقم 1.72.184 بتاريخ 27 يوليوز 1972 المتعلق بنظام الضمان الاجتماعي، صيغة محينة بتاريخ 24 يناير 2019، الفصول 53 و53 المكرر و54 و55 و56 و63 و64 و65 و77 و77 المكرر و78',
    adala
  ),
  src(
    'Même consolidation, note sur la loi n° 117-12 promulguée par le dahir n° 1-14-115 du 30 juin 2014, Bulletin officiel n° 6274 du 17 juillet 2014, page 5821, et article 2 de cette loi reproduit à la suite de l’article 53',
    'The same consolidation, note on Law 117-12 promulgated by dahir 1-14-115 of 30 June 2014, Official Gazette No. 6274 of 17 July 2014, page 5821, and article 2 of that law reproduced after article 53',
    'الصيغة نفسها، حاشية بشأن القانون رقم 117.12 الصادر بتنفيذه الظهير الشريف رقم 1.14.115 بتاريخ 30 يونيو 2014، الجريدة الرسمية عدد 6274 بتاريخ 17 يوليوز 2014، الصفحة 5821، والمادة الثانية من هذا القانون الواردة عقب الفصل 53',
    adala
  ),
  src(
    'Même consolidation, notes sur la loi n° 84-11 pour l’article 53 bis et sur la loi n° 17-02 pour les articles 55 et 56',
    'The same consolidation, notes on Law 84-11 for article 53 bis and on Law 17-02 for articles 55 and 56',
    'الصيغة نفسها، حاشيتان بشأن القانون رقم 84.11 للفصل 53 المكرر وبشأن القانون رقم 17.02 للفصلين 55 و56',
    adala
  ),
  src(
    'Secrétariat général du gouvernement, pour le Bulletin officiel cité par la note Adala. Caisse nationale de sécurité sociale, pour l’adresse à laquelle l’article 54 envoie la demande. Aucune page de formulaire n’a été lue',
    'General Secretariat of the Government, for the Official Gazette cited in the Adala note. National Social Security Fund, for the address to which article 54 sends the claim. No form page was read',
    'الأمانة العامة للحكومة، من أجل الجريدة الرسمية المذكورة في حاشية عدالة. الصندوق الوطني للضمان الاجتماعي، من أجل العنوان الذي يوجه إليه الفصل 54 الطلب. ولم تُقرأ أي صفحة مطبوع',
    'https://www.sgg.gov.ma/'
  )
];

export const lot21 = [
  {
    slug:'pension-vieillesse-cnss-maroc-2026',
    category:t('Droit du travail', 'Labour law', 'قانون الشغل'),
    modifiedOn:'2026-12-14',
    seoTitle:t(
      'Pension de vieillesse CNSS au Maroc 2026',
      'CNSS old-age pension in Morocco 2026',
      'راتب الشيخوخة في الضمان الاجتماعي 2026'
    ),
    updated:t(
      'Dernière mise à jour : 14 décembre 2026. Le texte lu est la consolidation Adala du 24 janvier 2019. Une consolidation postérieure n’a pas été lue. Le décret de la pension anticipée n’a pas été lu. Aucune liste de pièces n’a été lue sur le site de la Caisse.',
      'Last updated: 14 December 2026. The text read is the Adala consolidation of 24 January 2019. A later consolidation was not read. The early-pension decree was not read. No list of papers was read on the Fund’s site.',
      'آخر تحيين: 14 ديسمبر 2026. النص المقروء هو الصيغة المحينة لعدالة بتاريخ 24 يناير 2019. ولم تُقرأ صيغة لاحقة. ولم يُقرأ مرسوم التقاعد المبكر. ولم تُقرأ أي قائمة وثائق في موقع الصندوق.'
    ),
    title:t(
      'Pension de vieillesse CNSS au Maroc 2026',
      'CNSS old-age pension in Morocco in 2026',
      'راتب الشيخوخة لدى الصندوق الوطني للضمان الاجتماعي 2026'
    ),
    description:t(
      'Dans la consolidation Adala du 24 janvier 2019, l’article 53 du dahir n° 1-72-184 ouvre la pension de vieillesse à 60 ans, après l’arrêt de toute activité rémunérée, avec au moins 3 240 jours d’assurance. Le taux de départ lu est de 50 %, majoré de 1 % par période de 216 jours, sans dépasser 70 %. La demande se fait à la Caisse. Le cabinet ne verse pas la pension et ne délivre aucune pièce.',
      'In the Adala consolidation of 24 January 2019, article 53 of dahir 1-72-184 opens the old-age pension at 60, after all paid activity has stopped, with at least 3,240 days of insurance. The starting rate read is 50%, increased by 1% for each period of 216 days, without exceeding 70%. The claim is filed with the Fund. The firm does not pay the pension and issues no paper.',
      'في الصيغة المحينة لعدالة بتاريخ 24 يناير 2019، يفتح الفصل 53 من الظهير رقم 1.72.184 راتب الشيخوخة في سن الستين، بعد التوقف عن كل نشاط مؤدى عنه، مع 3 240 يوماً على الأقل من التأمين. والنسبة المقروءة في البداية 50%، تزداد بـ1% عن كل مدة من 216 يوماً، دون أن تتجاوز 70%. والطلب يوجه إلى الصندوق. والمكتب لا يصرف الراتب ولا يسلم أي وثيقة.'
    ),
    sections:[
      {
        heading:t('Le texte lu', 'The text read', 'النص المقروء'),
        paragraphs:[
          t(
            'Le texte lu est la consolidation publiée par le ministère de la Justice sur Adala, datée du 24 janvier 2019, du dahir portant loi n° 1-72-184 du 27 juillet 1972 relatif au régime de sécurité sociale. Sa note dit que l’article 53 a été modifié par la loi n° 117-12, promulguée par le dahir n° 1-14-115 du 30 juin 2014, publiée au Bulletin officiel n° 6274 du 17 juillet 2014, page 5821. L’article 53 bis renvoie à la loi n° 84-11. Les articles 55 et 56 renvoient à la loi n° 17-02. Une consolidation postérieure au 24 janvier 2019 n’a pas été lue. Le décret qui calcule la pension anticipée n’a pas été lu. Aucune page de formulaire de la Caisse nationale de sécurité sociale n’a été lue : les articles ne listent pas les pièces.',
            'The text read is the consolidation published by the Ministry of Justice on Adala, dated 24 January 2019, of dahir-law 1-72-184 of 27 July 1972 on the social security scheme. Its note says that article 53 was amended by Law 117-12, promulgated by dahir 1-14-115 of 30 June 2014, published in Official Gazette No. 6274 of 17 July 2014, page 5821. Article 53 bis refers to Law 84-11. Articles 55 and 56 refer to Law 17-02. A consolidation later than 24 January 2019 was not read. The decree that calculates the early pension was not read. No form page of the National Social Security Fund was read: the articles do not list the papers.',
            'النص المقروء هو الصيغة التي نشرتها وزارة العدل على عدالة، المؤرخة في 24 يناير 2019، للظهير الشريف بمثابة قانون رقم 1.72.184 بتاريخ 27 يوليوز 1972 المتعلق بنظام الضمان الاجتماعي. وتقول حاشيتها إن الفصل 53 غُيّر بالقانون رقم 117.12، الصادر بتنفيذه الظهير الشريف رقم 1.14.115 بتاريخ 30 يونيو 2014، المنشور في الجريدة الرسمية عدد 6274 بتاريخ 17 يوليوز 2014، الصفحة 5821. ويحيل الفصل 53 المكرر على القانون رقم 84.11. ويحيل الفصلان 55 و56 على القانون رقم 17.02. ولم تُقرأ صيغة لاحقة لتاريخ 24 يناير 2019. ولم يُقرأ المرسوم الذي يحتسب التقاعد المبكر. ولم تُقرأ أي صفحة مطبوع للصندوق الوطني للضمان الاجتماعي: والفصول لا تسرد الوثائق.'
          ),
          t(
            'Felexia Conseils est un cabinet privé de conseil, non affilié à l’administration. Il ne verse pas la pension. Il ne décide pas du droit. Il ne délivre aucune pièce. Il ne remplace pas la Caisse.',
            'Felexia Conseils is a private advisory firm, not affiliated with the administration. It does not pay the pension. It does not decide the right. It issues no paper. It does not replace the Fund.',
            'Felexia Conseils مكتب خاص للاستشارة، غير تابع للإدارة. وهو لا يصرف الراتب. ولا يقرر الحق. ولا يسلم أي وثيقة. ولا يحل محل الصندوق.'
          )
        ]
      },
      {
        heading:t('L’ouverture du droit', 'Opening the right', 'فتح الحق'),
        paragraphs:[
          t(
            'L’article 53 donne le droit à la pension de vieillesse à l’assuré qui a soixante ans, qui a cessé toute activité donnant lieu à une rémunération, et qui justifie d’au moins 3 240 jours d’assurance. L’âge de soixante ans est ramené à cinquante-cinq ans pour les mineurs qui justifient d’au moins cinq années de travail au fond.',
            'Article 53 gives the right to the old-age pension to the insured person who is sixty, who has stopped every activity that gives rise to pay, and who proves at least 3,240 days of insurance. The age of sixty is reduced to fifty-five for miners who prove at least five years of underground work.',
            'يمنح الفصل 53 الحق في راتب الشيخوخة للمؤمن له البالغ ستين سنة، المتوقف عن كل نشاط تؤدى عنه أجرة، والذي يثبت 3 240 يوماً على الأقل من التأمين. وتُخفض سن الستين إلى خمس وخمسين سنة لعمال المناجم الذين يثبتون خمس سنوات على الأقل من العمل في باطن الأرض.'
          ),
          t(
            'Si l’assuré a atteint cet âge sans avoir 3 240 jours de cotisation, et s’il n’exerce aucune activité rémunérée selon le troisième alinéa de l’article 526 de la loi n° 65-99 formant Code du travail, l’article 53 lui ouvre un autre droit. Ce n’est pas la pension. C’est une indemnité égale au total des cotisations dues au titre de la part du salarié, mises à jour selon le taux d’intérêt net du solde d’assurance des prestations à long terme. Cet article 526 n’est pas recopié ici. Le taux d’intérêt n’est pas donné dans le texte lu.',
            'If the insured person has reached that age without 3,240 days of contributions, and does not carry on any paid activity under the third paragraph of article 526 of Law 65-99 forming the Labour Code, article 53 opens another right. It is not the pension. It is a payment equal to the total contributions due for the employee’s share, updated according to the net interest rate of the insurance balance for long-term benefits. That article 526 is not copied here. The interest rate is not given in the text read.',
            'وإذا بلغ المؤمن له هذه السن دون 3 240 يوماً من الاشتراك، ولا يزاول أي نشاط مؤدى عنه حسب الفقرة الثالثة من المادة 526 من القانون رقم 65.99 بمثابة مدونة الشغل، يفتح له الفصل 53 حقاً آخر. وهو ليس الراتب. وهو تعويض يساوي مجموع الاشتراكات المستحقة عن حصة الأجير، بعد تحيينها حسب معدل نسبة الفوائد الصافية لرصيد التأمين المتعلق بالتعويضات الطويلة الأمد. ولا تُنسخ هذه المادة 526 هنا. ونسبة الفائدة غير واردة في النص المقروء.'
          ),
          t(
            'Si cet assuré meurt sans remplir les conditions du chapitre des pensions de survivants, le total de ses cotisations est payé à ses ayants droit selon les modalités et les parts de ce chapitre. Le texte lu refuse ce remboursement à l’assuré qui reçoit une pension de vieillesse dans le cadre de la coordination entre les régimes de prévoyance sociale. L’article 2 de la loi n° 117-12, reproduit après l’article 53, vise les personnes mises à la retraite entre le 1er janvier 2000 et l’entrée en vigueur de cette loi, sans 3 240 jours, et leurs ayants droit. Il ouvre une demande d’au plus deux ans à compter de cette entrée en vigueur, sauf force majeure. Ce guide ne convertit pas cette entrée en vigueur en une date du calendrier, et il ne dit pas que ce délai est encore ouvert.',
            'If that insured person dies without meeting the conditions of the survivors’ chapter, the total of the contributions is paid to the heirs according to the methods and shares of that chapter. The text read refuses this repayment to the insured person who receives an old-age pension under coordination between social-security schemes. Article 2 of Law 117-12, reproduced after article 53, covers persons retired between 1 January 2000 and the entry into force of that law, without 3,240 days, and their heirs. It opens a claim of at most two years from that entry into force, except for force majeure. This guide does not turn that entry into force into a calendar date, and it does not say that this period is still open.',
            'وإذا توفي هذا المؤمن له دون استيفاء شروط باب رواتب المتوفى عنهم، يُدفع مجموع اشتراكاته لذوي حقوقه وفق كيفيات ونسب ذلك الباب. ويرفض النص المقروء هذا الاسترداد للمؤمن له الذي يستفيد من راتب شيخوخة في إطار التنسيق بين أنظمة الاحتياط الاجتماعي. وتتناول المادة 2 من القانون رقم 117.12، الواردة بعد الفصل 53، من أُحيل إلى التقاعد بين فاتح يناير 2000 ودخول ذلك القانون حيز التنفيذ، دون 3 240 يوماً، وذوي حقوقه. وتفتح طلباً في أجل أقصاه سنتان من ذلك الدخول، ما لم تحل قوة قاهرة. ولا يحوّل هذا الدليل ذلك الدخول إلى تاريخ في التقويم، ولا يقول إن هذا الأجل لا يزال مفتوحاً.'
          )
        ]
      },
      {
        heading:t('La pension avant soixante ans', 'The pension before sixty', 'الراتب قبل الستين'),
        paragraphs:[
          t(
            'L’article 53 bis permet, par dérogation au premier alinéa de l’article 53, de mettre à la retraite l’assuré qui justifie d’au moins 3 240 jours, à partir de cinquante-cinq ans. C’est à sa demande, et avec l’autorisation de son employeur. L’employeur doit verser à la Caisse, en une fois, une allocation prévue à cet effet, selon un accord particulier conclu entre l’employeur et la Caisse.',
            'Article 53 bis allows, by exception to the first paragraph of article 53, the retirement of the insured person who proves at least 3,240 days, from the age of fifty-five. It is at the person’s request, and with the employer’s authorisation. The employer must pay the Fund, in one sum, a grant provided for that purpose, under a special agreement between the employer and the Fund.',
            'يسمح الفصل 53 المكرر، خلافاً للفقرة الأولى من الفصل 53، بإحالة المؤمن له الذي يثبت 3 240 يوماً على الأقل على التقاعد ابتداء من خمس وخمسين سنة. وذلك بطلب منه وبترخيص من مشغله. ويجب على المشغل أن يؤدي للصندوق، دفعة واحدة، منحة لهذا الغرض، وفق اتفاق خاص بين المشغل والصندوق.'
          ),
          t(
            'Le même article dit que cette allocation se calcule selon les modalités d’un décret pris après avis du conseil d’administration, à partir du nombre d’années de service de la pension, de l’âge de l’assuré, d’une table de mortalité et du taux d’intérêt technique correspondant au paiement anticipé. Le décret fixe aussi la table et ce taux. Il fixe encore, pour les marins pêcheurs à la part et pour les conducteurs non salariés du transport routier titulaires de la carte de conducteur professionnel, la valeur de calcul de l’allocation qu’ils doivent payer pour bénéficier du même régime. Ce décret n’a pas été lu. Aucun montant d’allocation n’est donc écrit ici. La liquidation de la pension anticipée est suspendue jusqu’au paiement effectif de la totalité de l’allocation par l’employeur à la Caisse.',
            'The same article says that this grant is calculated under the methods of a decree taken after consulting the board, from the number of years the pension will be paid, the insured person’s age, a mortality table and the technical interest rate that matches the early payment. The decree also sets the table and that rate. It also sets, for share fishermen and for non-salaried drivers in road transport who hold the professional driver’s card, the value used to calculate the grant they must pay in order to benefit from the same scheme. That decree was not read. No amount of grant is therefore written here. Settlement of the early pension is suspended until the employer has actually paid the whole grant to the Fund.',
            'ويقول الفصل نفسه إن هذه المنحة تُحتسب وفق كيفيات مرسوم يُتخذ بعد استشارة المجلس الإداري، بالاعتماد على عدد سنوات صرف الراتب وسن المؤمن له وجدول الوفيات ومقدار الفائدة التقني المطابق للأداء المبكر. ويحدد المرسوم أيضاً الجدول وهذا المقدار. ويحدد كذلك، للبحارة الصيادين بالمحاصة وللعاملين غير الأجراء في النقل الطرقي الحاملين لبطاقة السائق المهني، قيمة احتساب المنحة التي يجب دفعها للاستفادة من النظام نفسه. ولم يُقرأ هذا المرسوم. ولذلك لا يُكتب هنا أي مبلغ منحة. وتتوقف تصفية الراتب المبكر إلى أن يؤدي المشغل للصندوق مجموع مبلغ المنحة فعلياً.'
          )
        ]
      },
      {
        heading:t('La demande', 'The claim', 'الطلب'),
        paragraphs:[
          t(
            'L’article 54 fait courir la pension à compter du premier jour du mois civil qui suit la date de l’arrêt du travail, à condition que la demande soit adressée à la Caisse nationale de sécurité sociale dans les six mois qui suivent cette date. La suite de la phrase, dans l’extraction lue, ne permet pas de dire ce qui se passe si la demande est hors délai. Ce guide ne l’invente pas. Les articles lus n’énumèrent pas les pièces. Aucune page de formulaire n’a été lue. Une liste de documents ne peut donc pas être recopiée.',
            'Article 54 runs the pension from the first day of the civil month after the date work stopped, provided the claim is sent to the National Social Security Fund within six months after that date. The rest of the sentence, in the extract read, does not allow a statement of what happens if the claim is late. This guide does not invent it. The articles read do not list the papers. No form page was read. A list of documents therefore cannot be copied.',
            'يجعل الفصل 54 الراتب سارياً ابتداء من اليوم الأول للشهر المدني الموالي لتاريخ التوقف عن العمل، بشرط أن يوجه الطلب إلى الصندوق الوطني للضمان الاجتماعي في أجل الستة أشهر الموالية لهذا التاريخ. وبقية الجملة، في المستخرج المقروء، لا تسمح بالقول ماذا يقع إذا خرج الطلب عن الأجل. وهذا الدليل لا يخترع ذلك. والفصول المقروءة لا تسرد الوثائق. ولم تُقرأ أي صفحة مطبوع. ولذلك لا يمكن نسخ قائمة وثائق.'
          ),
          t(
            'L’article 77 bis oblige l’assuré qui reçoit des prestations de la Caisse à les réclamer dans un délai de cinq ans, sauf force majeure. Pour l’indemnité du deuxième alinéa de l’article 53, ce délai court à compter de la date où l’assuré atteint l’âge légal de la retraite et cesse définitivement le travail. L’article 77 prescrit par cinq ans l’action en paiement des sommes restant dues au titre des pensions d’invalidité, de vieillesse et de survivants. Pour ces pensions, le délai part du premier jour du mois civil qui suit le mois auquel les prestations se rapportent.',
            'Article 77 bis requires the insured person who receives benefits from the Fund to claim them within five years, except for force majeure. For the payment in the second paragraph of article 53, that period runs from the date the insured person reaches the legal retirement age and permanently stops work. Article 77 sets a five-year prescription for the action to obtain the sums still due on invalidity, old-age and survivors’ pensions. For those pensions, the period starts on the first day of the civil month after the month to which the benefits relate.',
            'يلزم الفصل 77 المكرر المؤمن له الذي يتقاضى تعويضات الصندوق بأن يطالب بها داخل أجل خمس سنوات، ما لم تحل قوة قاهرة. وبالنسبة إلى تعويض الفقرة الثانية من الفصل 53، يسري هذا الأجل من تاريخ بلوغ المؤمن له السن القانونية للتقاعد وتوقفه نهائياً عن العمل. ويقرر الفصل 77 تقادم دعوى أداء المبالغ الباقية من رواتب الزمانة والشيخوخة والمتوفى عنهم بمضي خمس سنوات. وبالنسبة إلى هذه الرواتب، يبتدئ الأجل من اليوم الأول للشهر المدني الموالي للشهر الذي تتعلق به التعويضات.'
          )
        ]
      },
      {
        heading:t('Le montant lu', 'The amount read', 'المقدار المقروء'),
        paragraphs:[
          t(
            'L’article 55 fixe le montant mensuel de la pension des articles 53 et 53 bis, pour l’assuré qui a au moins 3 240 jours d’assurance, à 50 % du salaire moyen. Ce salaire moyen est le quatre-vingt-seizième du total des salaires soumis à cotisation perçus par l’intéressé pendant les quatre-vingt-seize mois déclarés qui précèdent le dernier mois civil d’assurance avant l’âge d’ouverture du droit ou l’âge d’admission. Dans la consolidation lue, une note de la loi n° 117-12 coupe cette phrase. Les deux membres se rejoignent ainsi.',
            'Article 55 sets the monthly amount of the pension in articles 53 and 53 bis, for the insured person who has at least 3,240 days of insurance, at 50% of the average wage. That average wage is one ninety-sixth of the total wages subject to contribution received by the person during the ninety-six declared months before the last civil month of insurance before the age at which the right opens or the age of admission. In the consolidation read, a note of Law 117-12 splits that sentence. The two parts join in that way.',
            'يحدد الفصل 55 المبلغ الشهري لراتب الفصلين 53 و53 المكرر، بالنسبة إلى المؤمن له المتوفر على 3 240 يوماً على الأقل من التأمين، في 50% من معدل الأجرة. وهذا المعدل هو جزء من ستة وتسعين من مجموع الأجور المفروض عليها واجب الاشتراك التي تقاضاها المعني خلال الستة والتسعين شهراً المصرح بها السابقة لآخر شهر مدني من التأمين قبل سن فتح الحق أو سن القبول. وفي الصيغة المقروءة، تقطع حاشية من القانون رقم 117.12 هذه الجملة. ويلتقي الشطران على هذا النحو.'
          ),
          t(
            'L’article 56 ajoute 1 % pour chaque période d’assurance de 216 jours au-delà de 3 240 jours. Le taux ne dépasse pas 70 %. Le texte lu ne donne pas, en dirhams, le salaire soumis à cotisation qui entre dans la moyenne. Il renvoie, ailleurs, le plafond éventuel à un décret. Ce décret n’a pas été lu pour cette page. Aucun plafond en dirhams n’est donc écrit.',
            'Article 56 adds 1% for each insurance period of 216 days beyond 3,240 days. The rate does not exceed 70%. The text read does not give, in dirhams, the wage subject to contribution that enters the average. Elsewhere it refers a possible ceiling to a decree. That decree was not read for this page. No ceiling in dirhams is therefore written.',
            'يضيف الفصل 56 نسبة 1% عن كل مدة تأمين من 216 يوماً علاوة على 3 240 يوماً. ولا تتجاوز النسبة 70%. والنص المقروء لا يعطي، بالدراهم، الأجرة المفروض عليها واجب الاشتراك التي تدخل في المعدل. ويحيل، في موضع آخر، سقفاً ممكناً إلى مرسوم. ولم يُقرأ هذا المرسوم من أجل هذه الصفحة. ولذلك لا يُكتب أي سقف بالدراهم.'
          )
        ]
      },
      {
        heading:t('Cumul, contrôle et pièces', 'Cumulation, checks and papers', 'الجمع والمراقبة والوثائق'),
        paragraphs:[
          t(
            'L’article 64 refuse les indemnités journalières et l’[indemnité pour perte d’emploi](guides/indemnite-perte-emploi-ipe-cnss-maroc-2026) au titulaire d’une pension d’invalidité ou de vieillesse. L’article 65 permet au titulaire d’une pension d’invalidité, de vieillesse ou de survivants de recevoir aussi une pension accordée en application de ce dahir ou une pension du régime des accidents du travail et des maladies professionnelles. Si le conjoint survivant a droit à une pension de survivants, il ne peut recevoir que la pension la plus élevée. Le chapitre des survivants est un autre droit. Ce guide n’en fixe pas le barème des enfants : la phrase lue sur leur part n’est pas assez nette pour en tirer un seul taux.',
            'Article 64 refuses the daily benefits and the [job-loss indemnity](guides/indemnite-perte-emploi-ipe-cnss-maroc-2026) to a person who holds an invalidity or old-age pension. Article 65 allows the holder of an invalidity, old-age or survivors’ pension also to receive a pension granted under this dahir or a pension under the scheme for work accidents and occupational diseases. If the surviving spouse is entitled to a survivors’ pension, that spouse can receive only the higher pension. The survivors’ chapter is another right. This guide does not set the children’s scale: the sentence read on their share is not clear enough to draw a single rate from it.',
            'يرفض الفصل 64 التعويضات اليومية و[التعويض عن فقدان الشغل](guides/indemnite-perte-emploi-ipe-cnss-maroc-2026) لصاحب راتب زمانة أو شيخوخة. ويسمح الفصل 65 لصاحب راتب زمانة أو شيخوخة أو متوفى عنهم بأن يتقاضى أيضاً راتباً ممنوحاً بموجب هذا الظهير أو راتباً بموجب نظام حوادث الشغل والأمراض المهنية. وإذا كان للزوج الباقي على قيد الحياة حق في راتب المتوفى عنهم، فلا يتقاضى إلا الراتب الأكثر قيمة. وباب المتوفى عنهم حق آخر. ولا يحدد هذا الدليل تعريفة الأبناء: فالجملة المقروءة عن حصتهم ليست واضحة بما يكفي لاستخراج نسبة واحدة.'
          ),
          t(
            'L’article 63 oblige le bénéficiaire à accepter les examens et les contrôles que la Caisse prescrit. Si ces dispositions ne sont pas respectées, la Caisse peut suspendre, réduire ou supprimer les prestations. Les garanties dont bénéficie la personne avant ces mesures sont dans le règlement intérieur. Ce règlement n’a pas été lu. L’article 78 exonère des droits d’enregistrement et de timbre les contrats et documents, quelle qu’en soit la nature, nécessaires pour obtenir les prestations, et notamment les quittances. Il ne dit pas que la pension est exonérée de l’impôt sur le revenu. Aucun article du Code général des impôts n’a été ouvert pour cette page.',
            'Article 63 requires the beneficiary to accept the examinations and checks the Fund orders. If those provisions are not observed, the Fund may suspend, reduce or withdraw the benefits. The safeguards the person has before those measures are in the internal rules. Those rules were not read. Article 78 exempts from registration and stamp duties the contracts and documents, whatever their nature, needed to obtain the benefits, and in particular the receipts. It does not say that the pension is exempt from income tax. No article of the General Tax Code was opened for this page.',
            'يلزم الفصل 63 المستفيد بقبول الفحوص والمراقبات التي يقررها الصندوق. وإذا لم تُراع هذه المقتضيات، يجوز للصندوق أن يوقف التعويضات أو يخفضها أو يحذفها. والضمانات التي ينتفع بها الشخص قبل هذه التدابير واردة في النظام الداخلي. ولم يُقرأ هذا النظام. ويعفي الفصل 78 من واجبات التسجيل والتنبر العقود والوثائق، كيفما كان نوعها، اللازمة للحصول على التعويضات، ولا سيما وصولات الإبراء. وهو لا يقول إن الراتب معفى من الضريبة على الدخل. ولم تُفتح أي مادة من المدونة العامة للضرائب من أجل هذه الصفحة.'
          ),
          t(
            'Pour l’employeur, le point lu est celui de l’article 53 bis : l’autorisation et le paiement intégral de l’allocation conditionnent la liquidation anticipée. L’arrêt de l’activité rémunérée est, dans l’article 53, une condition de l’assuré, pas une formalité que l’employeur signe à la place de la Caisse. Les [cotisations](/fr/guides/cotisations-cnss-maroc-2026/) et la [déclaration à la Caisse](/fr/guides/declaration-cnss-maroc/) restent d’autres pages. Elles ne calculent pas la pension.',
            'For the employer, the point read is that of article 53 bis: authorisation and full payment of the grant condition the early settlement. Stopping paid activity is, in article 53, a condition for the insured person, not a formality the employer signs in place of the Fund. [Contributions](/fr/guides/cotisations-cnss-maroc-2026/) and the [filing with the Fund](/fr/guides/declaration-cnss-maroc/) remain other pages. They do not calculate the pension.',
            'وبالنسبة إلى المشغل، النقطة المقروءة هي نقطة الفصل 53 المكرر: الترخيص والأداء الكامل للمنحة يشرطان التصفية المبكرة. والتوقف عن النشاط المؤدى عنه هو، في الفصل 53، شرط على المؤمن له، وليس إجراءً يوقعه المشغل بدل الصندوق. وتبقى [واجبات الاشتراك](/fr/guides/cotisations-cnss-maroc-2026/) و[التصريح لدى الصندوق](/fr/guides/declaration-cnss-maroc/) صفحتين أخريين. وهما لا تحتسبان الراتب.'
          ),
          t(
            'Les coordonnées du cabinet sont le mobile et le WhatsApp 06 61 40 03 52, le fixe 05 25 41 05 83, l’adresse contact@felexiaconseils.com et le site www.felexiaconseils.com. Un échange se demande au [contact](contact) ou par [WhatsApp](https://wa.me/212661400352).',
            'The firm’s details are the mobile and WhatsApp 06 61 40 03 52, the landline 05 25 41 05 83, the address contact@felexiaconseils.com and the site www.felexiaconseils.com. A conversation is requested through [contact](contact) or by [WhatsApp](https://wa.me/212661400352).',
            'وعناوين المكتب هي الهاتف المحمول وواتساب 06 61 40 03 52، والهاتف الثابت 05 25 41 05 83، والعنوان contact@felexiaconseils.com والموقع www.felexiaconseils.com. ويُطلب حوار عبر [الاتصال](contact) أو عبر [واتساب](https://wa.me/212661400352).'
          )
        ]
      }
    ],
    faqs:[
      {
        q:t('À quel âge le texte lu ouvre-t-il la pension ?', 'At what age does the text read open the pension?', 'في أي سن يفتح النص المقروء الراتب؟'),
        a:t('Soixante ans, avec l’arrêt de toute activité rémunérée et au moins 3 240 jours. Cinquante-cinq ans pour le mineur qui justifie de cinq années au fond. À partir de cinquante-cinq ans aussi, sur demande et avec l’autorisation de l’employeur, si les 3 240 jours sont réunis et si l’allocation de l’article 53 bis est payée.', 'Sixty, with the stopping of all paid activity and at least 3,240 days. Fifty-five for the miner who proves five years underground. From fifty-five as well, on request and with the employer’s authorisation, if the 3,240 days are met and the grant in article 53 bis is paid.', 'ستون سنة، مع التوقف عن كل نشاط مؤدى عنه و3 240 يوماً على الأقل. وخمس وخمسون سنة لعامل المنجم الذي يثبت خمس سنوات في الباطن. وابتداء من خمس وخمسين أيضاً، بطلب وبترخيص المشغل، إذا اكتملت الأيام الـ3 240 وإذا دُفعت منحة الفصل 53 المكرر.')
      },
      {
        q:t('Que se passe-t-il sans 3 240 jours ?', 'What happens without 3,240 days?', 'ماذا يقع دون 3 240 يوماً؟'),
        a:t('L’article 53 n’ouvre pas la pension. Il ouvre, si l’activité rémunérée a cessé dans les conditions de l’article 526 du Code du travail, une indemnité égale aux cotisations de la part du salarié, mises à jour. Le taux de mise à jour n’est pas écrit dans le texte lu.', 'Article 53 does not open the pension. It opens, if paid activity has stopped on the conditions of article 526 of the Labour Code, a payment equal to the contributions of the employee’s share, updated. The update rate is not written in the text read.', 'لا يفتح الفصل 53 الراتب. ويفتح، إذا توقف النشاط المؤدى عنه وفق شروط المادة 526 من مدونة الشغل، تعويضاً يساوي اشتراكات حصة الأجير بعد تحيينها. ونسبة التحيين غير مكتوبة في النص المقروء.')
      },
      {
        q:t('Quel est le taux lu ?', 'What is the rate read?', 'ما النسبة المقروءة؟'),
        a:t('50 % du salaire moyen défini par l’article 55, plus 1 % par période de 216 jours au-delà de 3 240 jours, sans dépasser 70 %. Aucun plafond de salaire en dirhams n’est recopié.', '50% of the average wage defined by article 55, plus 1% for each period of 216 days beyond 3,240 days, without exceeding 70%. No wage ceiling in dirhams is copied.', '50% من معدل الأجرة الذي يحدده الفصل 55، زائد 1% عن كل مدة من 216 يوماً علاوة على 3 240 يوماً، دون تجاوز 70%. ولا يُنسخ أي سقف أجر بالدراهم.')
      },
      {
        q:t('Dans quel délai adresser la demande ?', 'Within what time must the claim be sent?', 'في أي أجل يوجه الطلب؟'),
        a:t('L’article 54 subordonne le point de départ, le mois qui suit l’arrêt du travail, à une demande adressée à la Caisse dans les six mois. L’effet d’une demande tardive n’est pas assez net dans l’extraction lue pour être affirmé.', 'Article 54 makes the starting point, the month after work stopped, depend on a claim sent to the Fund within six months. The effect of a late claim is not clear enough in the extract read to be stated.', 'يربط الفصل 54 نقطة البداية، وهي الشهر الموالي للتوقف عن العمل، بطلب يوجه إلى الصندوق في ستة أشهر. وأثر الطلب المتأخر ليس واضحاً بما يكفي في المستخرج المقروء ليُجزم به.')
      },
      {
        q:t('La pension se cumule-t-elle avec l’indemnité pour perte d’emploi ?', 'Does the pension combine with the job-loss indemnity?', 'هل يجتمع الراتب مع التعويض عن فقدان الشغل؟'),
        a:t('Non dans l’article 64. Le titulaire d’une pension de vieillesse ou d’invalidité n’a pas droit à cette indemnité, ni aux indemnités journalières.', 'Not under article 64. The holder of an old-age or invalidity pension has no right to that indemnity, nor to the daily benefits.', 'لا في الفصل 64. فصاحب راتب الشيخوخة أو الزمانة لا حق له في هذا التعويض، ولا في التعويضات اليومية.')
      },
      {
        q:t('Le cabinet verse-t-il la pension ou délivre-t-il les pièces ?', 'Does the firm pay the pension or issue the papers?', 'هل يصرف المكتب الراتب أو يسلم الوثائق؟'),
        a:t('Non. C’est un cabinet privé. Les articles lus n’énumèrent pas les pièces, et aucune page de formulaire n’a été lue.', 'No. It is a private firm. The articles read do not list the papers, and no form page was read.', 'لا. فهو مكتب خاص. والفصول المقروءة لا تسرد الوثائق، ولم تُقرأ أي صفحة مطبوع.')
      }
    ],
    links:[
      link('guides/indemnite-perte-emploi-ipe-cnss-maroc-2026', 'L’indemnité pour perte d’emploi', 'The job-loss indemnity', 'التعويض عن فقدان الشغل'),
      link('/fr/guides/cotisations-cnss-maroc-2026/', 'Les cotisations', 'Contributions', 'واجبات الاشتراك'),
      link('/fr/guides/declaration-cnss-maroc/', 'La déclaration à la Caisse', 'The filing with the Fund', 'التصريح لدى الصندوق'),
      link('contact', 'Écrire au cabinet', 'Write to the firm', 'اكتبوا إلى المكتب')
    ],
    sources
  }
];
