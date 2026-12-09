const t = (fr, en, ar) => ({fr, en, ar});
const link = (path, fr, en, ar) => ({path, label:t(fr, en, ar)});
const src = (fr, en, ar, href) => ({name:t(fr, en, ar), href});
const row = (fr, en, ar) => ({fr, en, ar});
const table = (caption, headers, rows) => ({caption:t(...caption), headers:t(...headers), rows});

const sources = [
  src(
    'Médias24, 8 décembre 2026, Adoption finale du PLF 2027',
    'Médias24, 8 December 2026, Final adoption of the 2027 Finance Bill',
    'Médias24، 8 ديسمبر 2026، الاعتماد النهائي لمشروع قانون المالية 2027',
    'https://medias24.com/2026/12/08/adoption-finale-du-plf-2027-1799901/'
  ),
  src(
    'Médias24, 8 décembre 2026, Toutes les mesures fiscales de la loi de finances 2027 dans le détail',
    'Médias24, 8 December 2026, All the tax measures of the 2027 Finance Law in detail',
    'Médias24، 8 ديسمبر 2026، كل التدابير الجبائية لقانون المالية 2027 بالتفصيل',
    'https://medias24.com/2026/12/08/toutes-les-mesures-fiscales-de-la-loi-de-finances-2027-dans-le-detail-1800286/'
  ),
  src(
    'Secrétariat général du gouvernement, Bulletin officiel',
    'General Secretariat of the Government, Official Gazette',
    'الأمانة العامة للحكومة، الجريدة الرسمية',
    'https://www.sgg.gov.ma/'
  )
];

export const lot16 = [
  {
    slug:'loi-de-finances-2027-maroc-reformes-majeures',
    category:t('Fiscalité', 'Tax', 'الضريبة'),
    modifiedOn:'2026-12-09',
    updated:t(
      'Dernière mise à jour : 9 décembre 2026. Les deux articles de Médias24 du 8 décembre 2026 décrivent le texte adopté le 7 décembre. Il est en attente de publication au Bulletin officiel.',
      'Last updated: 9 December 2026. The two Médias24 articles of 8 December 2026 describe the text adopted on 7 December. It is awaiting publication in the Official Gazette.',
      'آخر تحيين: 9 ديسمبر 2026. مقالا Médias24 بتاريخ 8 ديسمبر 2026 يصفان النص المعتمد في 7 ديسمبر. وهو في انتظار النشر في الجريدة الرسمية.'
    ),
    title:t(
      'Loi de finances 2027 au Maroc : les réformes majeures',
      'The 2027 Finance Law in Morocco: the major reforms',
      'قانون المالية 2027 بالمغرب: الإصلاحات الكبرى'
    ),
    description:t(
      'La Chambre des représentants a adopté le 7 décembre 2026, en deuxième lecture, le projet de loi de finances 2027 dans la version des conseillers : 191 voix pour, 128 contre, 8 abstentions. Le texte est en attente de publication au Bulletin officiel. Les mesures ci-dessous s’appliquent sous réserve de cette publication.',
      'The House of Representatives adopted the 2027 Finance Bill on 7 December 2026, at second reading, in the councillors’ version: 191 votes in favour, 128 against, 8 abstentions. The text is awaiting publication in the Official Gazette. The measures below apply subject to that publication.',
      'اعتمد مجلس النواب في 7 ديسمبر 2026، في قراءة ثانية، مشروع قانون المالية 2027 في صيغة المستشارين: 191 صوتاً مع، و128 ضد، و8 امتناعات. والنص في انتظار النشر في الجريدة الرسمية. والتدابير أدناه تسري رهناً بهذا النشر.'
    ),
    sections:[
      {
        heading:t('Un texte adopté, pas encore au Bulletin officiel', 'A text that is adopted, not yet in the Official Gazette', 'نص معتمد، لم يُنشر بعد في الجريدة الرسمية'),
        paragraphs:[
          t(
            'Médias24 écrit, le 8 décembre 2026, que la Chambre des représentants a adopté le lundi 7 décembre 2026, en séance plénière et en deuxième lecture, le projet de loi de finances 2027 tel qu’approuvé par la Chambre des conseillers. Le même article compte 191 voix favorables, 128 voix défavorables et huit abstentions, celles du groupement parlementaire de l’Alliance de la gauche. Il ajoute que la procédure parlementaire est achevée après l’adoption par les deux Chambres, avant la publication au Bulletin officiel. Cette page retient donc la formule : en attente de publication au Bulletin officiel. Les mesures qui suivent s’appliquent sous réserve de cette publication. Felexia Conseils est un cabinet privé de conseil juridique, social et fiscal à Marrakech. Il n’est pas une administration et il ne publie pas la loi.',
            'Médias24 writes, on 8 December 2026, that the House of Representatives adopted on Monday 7 December 2026, in plenary and at second reading, the 2027 Finance Bill as approved by the House of Councillors. The same article counts 191 votes in favour, 128 against and eight abstentions, those of the parliamentary group of the Left Alliance. It adds that the parliamentary procedure is complete after adoption by both Houses, before publication in the Official Gazette. This page therefore keeps the wording: awaiting publication in the Official Gazette. The measures that follow apply subject to that publication. Felexia Conseils is a private legal, social and tax advisory firm in Marrakech. It is not an administration and it does not publish the statute.',
            'يكتب Médias24، في 8 ديسمبر 2026، أن مجلس النواب اعتمد يوم الاثنين 7 ديسمبر 2026، في جلسة عامة وقراءة ثانية، مشروع قانون المالية 2027 كما وافق عليه مجلس المستشارين. ويحصي المقال نفسه 191 صوتاً مؤيداً و128 صوتاً معارضاً وثمانية امتناعات، هي امتناعات الفريق البرلماني لتحالف اليسار. ويضيف أن المسطرة البرلمانية اكتملت بعد اعتماد المجلسين، قبل النشر في الجريدة الرسمية. ولذلك تبقي هذه الصفحة الصيغة: في انتظار النشر في الجريدة الرسمية. والتدابير التالية تسري رهناً بهذا النشر. وFelexia Conseils مكتب خاص للاستشارة القانونية والاجتماعية والجبائية بمراكش. وهو ليس إدارة ولا ينشر القانون.'
          )
        ],
        table:table(
          ['Le vote du 7 décembre 2026', 'The vote of 7 December 2026', 'تصويت 7 ديسمبر 2026'],
          [['Élément', 'Ce que Médias24 écrit'], ['Item', 'What Médias24 writes'], ['العنصر', 'ما يكتبه Médias24']],
          [
            row(['Date et lecture', 'Lundi 7 décembre 2026, séance plénière, deuxième lecture'], ['Date and reading', 'Monday 7 December 2026, plenary, second reading'], ['التاريخ والقراءة', 'الاثنين 7 ديسمبر 2026، جلسة عامة، قراءة ثانية']),
            row(['Texte voté', 'La version approuvée par la Chambre des conseillers'], ['Text voted', 'The version approved by the House of Councillors'], ['النص المصوت عليه', 'الصيغة التي وافق عليها مجلس المستشارين']),
            row(['Pour', '191'], ['In favour', '191'], ['مع', '191']),
            row(['Contre', '128'], ['Against', '128'], ['ضد', '128']),
            row(['Abstentions', '8, groupement de l’Alliance de la gauche'], ['Abstentions', '8, the Left Alliance group'], ['امتناعات', '8، فريق تحالف اليسار']),
            row(['Publication', 'En attente de publication au Bulletin officiel'], ['Publication', 'Awaiting publication in the Official Gazette'], ['النشر', 'في انتظار النشر في الجريدة الرسمية'])
          ]
        )
      },
      {
        heading:t('Salariés : un barème qui vise 2031, pas un basculement unique', 'Employees: a scale aimed at 2031, not a single switch', 'الأجراء: جدول يستهدف 2031، لا تحولاً واحداً'),
        paragraphs:[
          t(
            'L’article détaillé de Médias24 dit que la loi de finances 2027 modifie le barème de l’impôt sur le revenu progressivement de 2027 à 2031. L’horizon 2031, et non une date unique au 1er janvier 2027, est celui auquel le texte vise : le relèvement de la première tranche de revenu net exonéré de 40 000 à 60 000 dirhams ; la réduction des tranches imposables de cinq à trois ; des taux de 10 %, 20 % et 30 % ; et la baisse du taux marginal de 37 % à 30 %. L’article ne publie pas les barèmes intermédiaires de 2027, 2028, 2029 et 2030. Cette page ne les invente pas.',
            'Médias24’s detailed article says the 2027 Finance Law changes the income-tax scale progressively from 2027 to 2031. The 2031 horizon, not a single date of 1 January 2027, is the point at which the text aims: raising the first exempt net-income bracket from 40,000 to 60,000 dirhams; cutting the taxable brackets from five to three; rates of 10%, 20% and 30%; and lowering the top rate from 37% to 30%. The article does not publish the intermediate scales for 2027, 2028, 2029 and 2030. This page does not invent them.',
            'يقول المقال المفصل في Médias24 إن قانون المالية 2027 يغير جدول الضريبة على الدخل تدريجياً من 2027 إلى 2031. وأفق 2031، لا تاريخ واحد في 1 يناير 2027، هو النقطة التي يستهدفها النص: رفع الشطر الأول من الدخل الصافي المعفى من 40 000 إلى 60 000 درهم؛ وخفض الأشطر المفروضة من خمسة إلى ثلاثة؛ ونسب 10% و20% و30%؛ وخفض السعر الهامشي من 37% إلى 30%. والمقال لا ينشر الجداول الوسيطة لسنوات 2027 و2028 و2029 و2030. وهذه الصفحة لا تخترعها.'
          ),
          t(
            'La même source décrit, à l’horizon 2031 et en parallèle du barème cible, une rationalisation de l’exonération des indemnités. Elle ne resterait que pour les indemnités spécifiques versées par l’employeur afin de rembourser des frais effectifs et justifiés, engagés dans l’intérêt exclusif de l’employeur, sur états ou forfaitairement. Les indemnités permanentes versées pour l’exercice normal de la fonction deviendraient des compléments de salaire imposables. La loi clarifie aussi que les revenus salariaux comprennent toutes les indemnités et émoluments, quelle que soit leur qualification.',
            'The same source describes, at the 2031 horizon and alongside the target scale, a narrowing of the indemnity exemption. It would remain only for specific indemnities paid by the employer to reimburse actual, documented expenses incurred in the employer’s exclusive interest, on statements or as a flat amount. Permanent indemnities paid for the ordinary performance of the job would become taxable salary supplements. The statute also clarifies that employment income includes every indemnity and emolument, whatever its label.',
            'ويصف المصدر نفسه، في أفق 2031 وبموازاة الجدول المستهدف، ترشيد إعفاء التعويضات. ولا يبقى إلا للتعويضات الخاصة التي يدفعها المشغل لتسديد مصاريف فعلية ومبررة، أنفقت لمصلحته الحصرية، بناءً على بيانات أو جزافاً. وتصبح التعويضات الدائمة المدفوعة لمزاولة الوظيفة العادية تكملة أجر مفروضة. ويوضح القانون أيضاً أن الدخول الأجرية تشمل كل التعويضات والمكافآت، أياً كان تكييفها.'
          )
        ],
        table:table(
          ['Barème de l’impôt sur le revenu : la cible de 2031', 'Income-tax scale: the 2031 target', 'جدول الضريبة على الدخل: هدف 2031'],
          [['Point', 'Avant, selon l’article', 'Cible 2031'], ['Point', 'Before, as the article states it', '2031 target'], ['النقطة', 'قبل، كما يكتبها المقال', 'هدف 2031']],
          [
            row(['Première tranche exonérée', '40 000 DH de revenu net', '60 000 DH'], ['First exempt bracket', '40,000 DH of net income', '60,000 DH'], ['الشطر الأول المعفى', '40 000 درهم من الدخل الصافي', '60 000 درهم']),
            row(['Tranches imposables', '5', '3'], ['Taxable brackets', '5', '3'], ['الأشطر المفروضة', '5', '3']),
            row(['Taux des tranches imposables', 'Non repris pour les années intermédiaires', '10 %, 20 % et 30 %'], ['Rates of the taxable brackets', 'Not restated for the intermediate years', '10%, 20% and 30%'], ['أسعار الأشطر المفروضة', 'غير معاد للسنوات الوسيطة', '10% و20% و30%']),
            row(['Taux marginal', '37 %', '30 %'], ['Top rate', '37%', '30%'], ['السعر الهامشي', '37%', '30%'])
          ]
        )
      },
      {
        heading:t('Frais professionnels, stage et charges de famille', 'Job expenses, internships and family relief', 'مصاريف الوظيفة والتدريب والتكاليف العائلية'),
        paragraphs:[
          t(
            'Avant la loi de finances 2027, Médias24 rappelle un taux forfaitaire de 35 % lorsque le revenu brut annuel imposable n’excède pas 78 000 dirhams, et de 25 % au-delà, avec un plafond de déduction de 35 000 dirhams. Certaines catégories professionnelles allaient jusqu’à 45 %, avec le même plafond, sans cumul avec l’exonération des indemnités de frais prévue à l’article 57-1° du Code général des impôts. La loi de finances 2027 relève ces taux à 45 % pour l’ensemble des salariés, en gardant le plafond de 35 000 dirhams. Le non-cumul avec les indemnités exonérées est, lui, annoncé à l’horizon 2031.',
            'Before the 2027 Finance Law, Médias24 recalls a flat rate of 35% when annual gross taxable income does not exceed 78,000 dirhams, and 25% above that, with a deduction cap of 35,000 dirhams. Some occupational categories went up to 45%, with the same cap, and could not combine it with the exemption of expense indemnities in article 57-1 of the General Tax Code. The 2027 Finance Law raises those rates to 45% for all employees, keeping the cap of 35,000 dirhams. The bar on combining it with exempt indemnities is announced for the 2031 horizon.',
            'قبل قانون المالية 2027، يذكر Médias24 سعراً جزافياً بنسبة 35% حين لا يتجاوز الدخل الإجمالي السنوي المفروض 78 000 درهم، و25% فوق ذلك، مع سقف خصم من 35 000 درهم. وكانت بعض الفئات المهنية تصل إلى 45%، بالسقف نفسه، دون جمع مع إعفاء تعويضات المصاريف المنصوص عليه في المادة 57-1 من المدونة العامة للضرائب. ويرفع قانون المالية 2027 هذه الأسعار إلى 45% لكل الأجراء، مع الإبقاء على سقف 35 000 درهم. ومنع الجمع مع التعويضات المعفاة معلن لأفق 2031.'
          ),
          t(
            'L’indemnité de stage mensuelle brute versée au stagiaire par les entreprises du secteur privé, exonérée de l’impôt sur le revenu, passe de 6 000 à 8 000 dirhams. La déduction pour charges de famille passe de 600 à 700 dirhams par personne à charge, dans la limite de 4 200 dirhams.',
            'The gross monthly internship allowance paid to the intern by private-sector enterprises, and exempt from income tax, rises from 6,000 to 8,000 dirhams. The deduction for family responsibilities rises from 600 to 700 dirhams per dependant, up to 4,200 dirhams.',
            'تعويض التدريب الشهري الخام الذي تدفعه مقاولات القطاع الخاص للمتدرب، والمعفى من الضريبة على الدخل، ينتقل من 6 000 إلى 8 000 درهم. وخصم التكاليف العائلية ينتقل من 600 إلى 700 درهم عن كل شخص تحت الكفالة، في حدود 4 200 درهم.'
          )
        ],
        table:table(
          ['Trois montants de la feuille de paie', 'Three payroll amounts', 'ثلاثة مبالغ في ورقة الأجر'],
          [['Mesure', 'Avant', 'Loi de finances 2027'], ['Measure', 'Before', '2027 Finance Law'], ['التدبير', 'قبل', 'قانون المالية 2027']],
          [
            row(['Déduction forfaitaire des frais', '35 % jusqu’à 78 000 DH de revenu brut imposable, puis 25 %, plafond 35 000 DH ; jusqu’à 45 % pour certaines catégories', '45 % pour tous les salariés, plafond 35 000 DH'], ['Flat deduction for expenses', '35% up to 78,000 DH of gross taxable income, then 25%, cap 35,000 DH; up to 45% for some categories', '45% for all employees, cap 35,000 DH'], ['الخصم الجزافي للمصاريف', '35% إلى غاية 78 000 درهم من الدخل الإجمالي المفروض، ثم 25%، سقف 35 000 درهم؛ وإلى 45% لبعض الفئات', '45% لكل الأجراء، سقف 35 000 درهم']),
            row(['Indemnité de stage exonérée', '6 000 DH par mois', '8 000 DH par mois'], ['Exempt internship allowance', '6,000 DH a month', '8,000 DH a month'], ['تعويض التدريب المعفى', '6 000 درهم في الشهر', '8 000 درهم في الشهر']),
            row(['Charges de famille', '600 DH par personne', '700 DH par personne, limite 4 200 DH'], ['Family responsibilities', '600 DH per person', '700 DH per person, limit 4,200 DH'], ['التكاليف العائلية', '600 درهم عن كل شخص', '700 درهم عن كل شخص، حد 4 200 درهم'])
          ]
        )
      },
      {
        heading:t('Auto-entrepreneurs, contribution professionnelle unique et taux de 20 %', 'Auto-entrepreneurs, the single professional contribution and the 20% rate', 'المقاولون الذاتيون والمساهمة المهنية الموحدة وسعر 20%'),
        paragraphs:[
          t(
            'Le plafond du chiffre d’affaires annuel des prestations de service réalisées pour le compte d’un même client, par un contribuable à la contribution professionnelle unique ou par un auto-entrepreneur, passe de 80 000 à 100 000 dirhams. Le surplus reste soumis à l’impôt sur le revenu par retenue à la source. La baisse du taux spécifique de 30 % à 20 % vise notamment les rémunérations des artistes, des voyageurs, représentants et placiers, et les rémunérations ou indemnités, occasionnelles ou non, versées à des personnes qui ne font pas partie du personnel salarié. Le nouveau taux de 20 % est libératoire, sauf pour ces rémunérations et indemnités versées à des personnes hors personnel. La mesure est progressive, à l’exclusion des contribuables à la contribution professionnelle unique et des auto-entrepreneurs : ceux-là sont soumis au taux de 20 % à compter du 1er janvier 2027.',
            'The annual turnover ceiling for services performed for the same client, by a taxpayer under the single professional contribution or by an auto-entrepreneur, rises from 80,000 to 100,000 dirhams. The surplus remains subject to income tax by withholding. The cut in the specific rate from 30% to 20% covers, among others, the remunerations of artists, of travellers, representatives and sales agents, and the remunerations or indemnities, occasional or not, paid to people who are not employees. The new 20% rate is final, except for those remunerations and indemnities paid to people outside the staff. The measure is progressive, except for taxpayers under the single professional contribution and auto-entrepreneurs: they are subject to the 20% rate from 1 January 2027.',
            'سقف رقم المعاملات السنوي لخدمات تُنجز لحساب الزبون نفسه، من ملزم في المساهمة المهنية الموحدة أو من مقاول ذاتي، ينتقل من 80 000 إلى 100 000 درهم. والفائض يبقى خاضعاً للضريبة على الدخل بالحجز في المنبع. وخفض السعر الخاص من 30% إلى 20% يهم بالخصوص مكافآت الفنانين والجوالين والممثلين والوسطاء التجاريين، والمكافآت أو التعويضات، العرضية أو غير العرضية، المدفوعة لأشخاص ليسوا من المستخدمين الأجراء. والسعر الجديد 20% محرر، إلا لهذه المكافآت والتعويضات المدفوعة لأشخاص خارج المستخدمين. والتدبير تدريجي، باستثناء ملزمي المساهمة المهنية الموحدة والمقاولين الذاتيين: هؤلاء يخضعون لسعر 20% ابتداءً من 1 يناير 2027.'
          ),
          t(
            'Une autre mesure, distincte du plafond, institue un abattement de 50 % sur la fraction de la base imposable qui correspond au chiffre d’affaires encaissé par un procédé de paiement électronique. Elle vise les personnes physiques au régime du résultat net simplifié, à la contribution professionnelle unique ou à celui de l’auto-entrepreneur, au titre des années 2027 à 2031.',
            'Another measure, separate from the ceiling, creates a 50% allowance on the fraction of the taxable base that corresponds to turnover collected by an electronic means of payment. It covers natural persons under the simplified net result, the single professional contribution or the auto-entrepreneur regime, for the years 2027 to 2031.',
            'وتدبير آخر، مستقل عن السقف، يحدث تخفيضاً بنسبة 50% على جزء الأساس المفروض الذي يقابل رقم المعاملات المقبوض بوسيلة أداء إلكترونية. ويهم الأشخاص الذاتيين في نظام النتيجة الصافية المبسطة أو المساهمة المهنية الموحدة أو المقاول الذاتي، عن سنوات 2027 إلى 2031.'
          )
        ],
        table:table(
          ['Le même client et la retenue', 'The same client and the withholding', 'الزبون نفسه والحجز'],
          [['Point', 'Avant', 'Après'], ['Point', 'Before', 'After'], ['النقطة', 'قبل', 'بعد']],
          [
            row(['Plafond de prestations pour un même client', '80 000 DH par an', '100 000 DH par an'], ['Ceiling for services to the same client', '80,000 DH a year', '100,000 DH a year'], ['سقف الخدمات لنفس الزبون', '80 000 درهم في السنة', '100 000 درهم في السنة']),
            row(['Qui est visé par ce plafond', 'Contribution professionnelle unique et auto-entrepreneur', 'Les deux, inchangé sur ce point'], ['Who this ceiling covers', 'Single professional contribution and auto-entrepreneur', 'Both, unchanged on this point'], ['من يشمله هذا السقف', 'المساهمة المهنية الموحدة والمقاول الذاتي', 'الاثنان، دون تغيير في هذه النقطة']),
            row(['Taux de la retenue sur le surplus', '30 %', '20 % à compter du 1er janvier 2027 pour ces deux régimes'], ['Withholding rate on the surplus', '30%', '20% from 1 January 2027 for these two regimes'], ['سعر الحجز على الفائض', '30%', '20% ابتداءً من 1 يناير 2027 لهذين النظامين']),
            row(['Autres revenus à 30 %', 'Artistes, voyageurs, représentants, personnes hors personnel', '20 %, de manière progressive ; libératoire sauf pour les personnes hors personnel'], ['Other income at 30%', 'Artists, travellers, representatives, people outside the staff', '20%, progressively; final except for people outside the staff'], ['مداخيل أخرى بنسبة 30%', 'فنانون وجوالون وممثلون وأشخاص خارج المستخدمين', '20%، تدريجياً؛ محرر إلا للأشخاص خارج المستخدمين'])
          ]
        )
      },
      {
        heading:t('Cessions d’immeubles et loyers', 'Property transfers and rents', 'تفويتات العقارات والكراء'),
        paragraphs:[
          t(
            'Médias24 écrit l’exonération du profit réalisé par toute personne qui effectue dans l’année des cessions d’immeubles dont la valeur totale n’excède pas 200 000 dirhams, au lieu de 140 000. Le seuil porte sur la valeur totale des cessions de l’année, pas sur un régime réservé aux Marocains résidant à l’étranger. Le montant annuel des revenus fonciers dispensé de la retenue à la source passe de 40 000 à 60 000 dirhams. L’article relie ce seuil au relèvement de la première tranche exonérée de l’impôt sur le revenu. Il ne publie pas, pour ce seul seuil, le calendrier progressif qu’il détaille pour le barème.',
            'Médias24 writes the exemption of the profit made by any person who, in a year, transfers property whose total value does not exceed 200,000 dirhams, instead of 140,000. The threshold is the total value of the year’s transfers, not a regime reserved for Moroccans living abroad. The annual amount of property income dispensed from withholding rises from 40,000 to 60,000 dirhams. The article links this threshold to the raising of the first exempt income-tax bracket. It does not publish, for this threshold alone, the progressive calendar it sets out for the scale.',
            'يكتب Médias24 إعفاء الربح الذي يحققه أي شخص ينجز خلال السنة تفويتات عقارات لا تتجاوز قيمتها الإجمالية 200 000 درهم، بدل 140 000. والعتبة تخص القيمة الإجمالية لتفويتات السنة، لا نظاماً خاصاً بالمغاربة المقيمين بالخارج. والمبلغ السنوي للدخول العقارية المعفى من الحجز في المنبع ينتقل من 40 000 إلى 60 000 درهم. ويربط المقال هذه العتبة برفع الشطر الأول المعفى من الضريبة على الدخل. وهو لا ينشر، لهذه العتبة وحدها، الجدول التدريجي الذي يفصله للجدول.'
          )
        ],
        table:table(
          ['Deux seuils immobiliers', 'Two property thresholds', 'عتبتان عقاريتان'],
          [['Mesure', 'Avant', 'Après'], ['Measure', 'Before', 'After'], ['التدبير', 'قبل', 'بعد']],
          [
            row(['Valeur totale des cessions d’immeubles de l’année ouvrant l’exonération du profit', '140 000 DH', '200 000 DH'], ['Total value of the year’s property transfers that opens the exemption of the profit', '140,000 DH', '200,000 DH'], ['القيمة الإجمالية لتفويتات العقارات في السنة التي تفتح إعفاء الربح', '140 000 درهم', '200 000 درهم']),
            row(['Revenus fonciers annuels dispensés de retenue à la source', '40 000 DH', '60 000 DH'], ['Annual property income dispensed from withholding', '40,000 DH', '60,000 DH'], ['الدخول العقارية السنوية المعفاة من الحجز في المنبع', '40 000 درهم', '60 000 درهم'])
          ]
        )
      },
      {
        heading:t('Importateurs qui revendent en l’état', 'Importers who resell goods unchanged', 'المستوردون الذين يعيدون البيع على الحالة'),
        paragraphs:[
          t(
            'La loi de finances 2027 institue une avance au titre de l’impôt sur les sociétés et de l’impôt sur le revenu, versée par les commerçants importateurs de marchandises destinées à la revente en l’état. Elle est appliquée lors du dédouanement, pendant vingt-quatre mois à compter de la date de la première opération d’importation. Pendant cette période, en sont dispensés les importateurs dont le chiffre d’affaires du dernier exercice clos est égal ou supérieur à 50 000 000 de dirhams hors taxe sur la valeur ajoutée, s’ils présentent à la douane une attestation de régularité fiscale délivrée depuis moins de quatre-vingt-dix jours. Au-delà de cette période, l’avance ne s’applique qu’aux sociétés importatrices qui ne présentent pas cette attestation.',
            'The 2027 Finance Law creates an advance on corporate tax and income tax, paid by merchant importers of goods intended for resale in the same state. It is applied at customs clearance, for twenty-four months from the date of the first import. During that period, importers whose turnover for the last closed exercise is at least 50,000,000 dirhams excluding value-added tax are dispensed, if they show customs a certificate of tax regularity issued less than ninety days earlier. After that period, the advance applies only to importing companies that do not show that certificate.',
            'يحدث قانون المالية 2027 تسبيقاً بعنوان الضريبة على الشركات والضريبة على الدخل، يدفعه التجار المستوردون لسلع معدة لإعادة البيع على الحالة. ويطبق عند التخليص الجمركي، طيلة أربعة وعشرين شهراً من تاريخ أول عملية استيراد. وخلال هذه المدة، يُعفى المستوردون الذين يساوي رقم معاملات آخر سنة مختتمة أو يفوق 50 000 000 درهم خارج الضريبة على القيمة المضافة، إذا قدموا للجمارك شهادة انتظام جبائي سلمت منذ أقل من تسعين يوماً. وبعد هذه المدة، لا يطبق التسبيق إلا على الشركات المستوردة التي لا تقدم هذه الشهادة.'
          ),
          t(
            'Le taux est de 3 % de la valeur en douane retenue pour l’assiette des droits de douane. Les avances versées dans l’exercice s’imputent sur les acomptes provisionnels de l’impôt sur les sociétés ou sur la cotisation minimale de l’impôt sur le revenu, et éventuellement sur l’impôt dû, avec droit à restitution. L’avance ne s’applique ni aux marchandises importées dans les régimes économiques en douane, ni aux biens d’investissement importés. Les opérations visées sont celles réalisées à compter du 1er juillet 2027. Le receveur des douanes reverse les sommes à la Trésorerie générale du Royaume, et la douane communique à l’administration fiscale un état récapitulatif.',
            'The rate is 3% of the customs value used as the base for customs duties. Advances paid during the exercise are set against corporate-tax instalments or the income-tax minimum contribution, and if needed against the tax due, with a right to a refund. The advance applies neither to goods imported under customs economic regimes nor to imported investment goods. The operations covered are those carried out from 1 July 2027. The customs receiver remits the sums to the General Treasury of the Kingdom, and customs sends the tax administration a summary statement.',
            'والسعر 3% من القيمة الجمركية المعتمدة لوعاء الرسوم الجمركية. وتخصم التسبيقات المدفوعة خلال السنة من الدفعات المقدمة للضريبة على الشركات أو من الحد الأدنى للضريبة على الدخل، وعند الاقتضاء من الضريبة المستحقة، مع حق الاسترداد. ولا يطبق التسبيق على السلع المستوردة في الأنظمة الاقتصادية الجمركية ولا على سلع الاستثمار المستوردة. والعمليات المقصودة هي المنجزة ابتداءً من 1 يوليو 2027. ويرد قابض الجمارك المبالغ إلى الخزينة العامة للمملكة، وتبلغ الجمارك الإدارة الضريبية بكشف موجز.'
          )
        ],
        table:table(
          ['L’avance à l’importation', 'The import advance', 'التسبيق عند الاستيراد'],
          [['Point', 'Ce que l’article écrit'], ['Point', 'What the article writes'], ['النقطة', 'ما يكتبه المقال']],
          [
            row(['Qui paie', 'Commerçants importateurs de marchandises destinées à la revente en l’état'], ['Who pays', 'Merchant importers of goods intended for resale unchanged'], ['من يدفع', 'التجار المستوردون لسلع معدة لإعادة البيع على الحالة']),
            row(['Impôts', 'Avance d’impôt sur les sociétés et d’impôt sur le revenu'], ['Taxes', 'An advance of corporate tax and income tax'], ['الضرائب', 'تسبيق للضريبة على الشركات وللضريبة على الدخل']),
            row(['Taux', '3 % de la valeur en douane'], ['Rate', '3% of the customs value'], ['السعر', '3% من القيمة الجمركية']),
            row(['Durée', '24 mois à compter de la première importation'], ['Duration', '24 months from the first import'], ['المدة', '24 شهراً من أول استيراد']),
            row(['Dispense pendant ces 24 mois', 'Chiffre d’affaires du dernier exercice clos d’au moins 50 000 000 DH hors taxe, et attestation de moins de 90 jours'], ['Dispense during those 24 months', 'Turnover of the last closed exercise of at least 50,000,000 DH excluding tax, and a certificate less than 90 days old'], ['الإعفاء خلال هذه الأشهر 24', 'رقم معاملات آخر سنة مختتمة لا يقل عن 50 000 000 درهم خارج الضريبة، وشهادة عمرها أقل من 90 يوماً']),
            row(['Après les 24 mois', 'Sociétés importatrices qui ne présentent pas l’attestation'], ['After the 24 months', 'Importing companies that do not show the certificate'], ['بعد الأشهر 24', 'الشركات المستوردة التي لا تقدم الشهادة']),
            row(['Début', 'Importations à compter du 1er juillet 2027'], ['Start', 'Imports from 1 July 2027'], ['البداية', 'الواردات ابتداءً من 1 يوليو 2027']),
            row(['Hors champ', 'Régimes économiques en douane et biens d’investissement importés'], ['Outside the measure', 'Customs economic regimes and imported investment goods'], ['خارج التدبير', 'الأنظمة الاقتصادية الجمركية وسلع الاستثمار المستوردة'])
          ]
        )
      },
      {
        heading:t('Impôt sur les sociétés : 40 % pour deux activités, et d’autres mesures', 'Corporate tax: 40% for two activities, and other measures', 'الضريبة على الشركات: 40% لنشاطين، وتدابير أخرى'),
        paragraphs:[
          t(
            'Pour les sociétés qui importent ou distribuent des hydrocarbures, le taux passe de 35 % à 40 % lorsque le bénéfice net est égal ou supérieur à 100 000 000 de dirhams. Il ne peut être ramené à 20 % que si le bénéfice net est inférieur à ce montant pendant trois exercices consécutifs. Cette redescente ne s’applique pas lorsque le seuil est atteint par des produits non courants. Les sociétés qui importent ou fabriquent du ciment, y compris les centres de broyage, sont au taux de 40 %. L’article ne leur écrit pas le même seuil de bénéfice.',
            'For companies that import or distribute hydrocarbons, the rate rises from 35% to 40% when net profit is at least 100,000,000 dirhams. It can be brought back to 20% only if net profit stays below that amount for three consecutive exercises. That return does not apply when the threshold is reached through non-recurring income. Companies that import or manufacture cement, including grinding centres, are at 40%. The article does not write the same profit threshold for them.',
            'بالنسبة إلى الشركات التي تستورد المحروقات أو توزعها، ينتقل السعر من 35% إلى 40% حين يساوي الربح الصافي 100 000 000 درهم أو يفوقه. ولا يمكن إرجاعه إلى 20% إلا إذا بقي الربح الصافي دون هذا المبلغ طيلة ثلاث سنوات متتالية. وهذا الرجوع لا يطبق حين يُبلغ السقف بمنتوجات غير جارية. والشركات التي تستورد الإسمنت أو تصنعه، بما فيها مراكز الطحن، في سعر 40%. والمقال لا يكتب لها عتبة الربح نفسها.'
          ),
          t(
            'Les sociétés régionales d’exécution des projets sont exonérées en permanence de l’impôt sur les sociétés pour l’ensemble de leurs activités et des revenus qui s’y rattachent. La retenue de 10 % sur les droits de location et rémunérations analogues versés à des non-résidents pour la location de moteurs d’aéronefs destinés au transport international est exonérée en permanence. Les subventions d’investissement affectées à l’acquisition d’éléments non amortissables, comme un fonds de commerce, sont réparties sur dix exercices, comme celles qui financent des terrains. Auparavant, elles étaient rapportées en totalité à l’exercice de perception.',
            'Regional project-delivery companies are permanently exempt from corporate tax on all their activities and the income attached to them. The 10% withholding on rental rights and similar payments made to non-residents for the hire of aircraft engines used in international transport is permanently exempt. Investment subsidies used to acquire non-depreciable assets, such as a business, are spread over ten exercises, like those that finance land. Previously they were brought in full into the exercise in which they were received.',
            'شركات التنفيذ الجهوية للمشاريع معفاة بصفة دائمة من الضريبة على الشركات عن كل أنشطتها والدخول المرتبطة بها. والحجز بنسبة 10% على حقوق الكراء والمكافآت المماثلة المدفوعة لغير المقيمين عن كراء محركات طائرات معدة للنقل الدولي معفى بصفة دائمة. وإعانات الاستثمار المخصصة لاقتناء عناصر غير قابلة للاهتلاك، مثل الأصل التجاري، توزع على عشر سنوات، مثل تلك التي تمول الأراضي. وكانت من قبل تُدرج بكاملها في سنة قبضها.'
          )
        ]
      },
      {
        heading:t('Taxe sur la valeur ajoutée et attestation de régularité', 'Value-added tax and the regularity certificate', 'الضريبة على القيمة المضافة وشهادة الانتظام'),
        paragraphs:[
          t(
            'L’importation des animaux domestiques vivants des espèces bovine, ovine, caprine et caméline, ainsi que de leurs viandes et abats frais, réfrigérés ou congelés, est exonérée de taxe sur la valeur ajoutée de façon permanente. L’exonération sans droit à déduction est élargie à l’ensemble des préparations à base de viandes fraîches, à l’exclusion des viandes et préparations cuites, séchées ou fumées. Les matériels et engins affectés exclusivement à la pêche maritime, importés par des commerçants qui ne sont pas eux-mêmes des professionnels de la pêche, sont au taux de 10 %, avec des formalités fixées par voie réglementaire. Les matières premières et produits qui entrent dans la composition des produits pharmaceutiques sont exonérés de la taxe à l’importation.',
            'The import of live domestic cattle, sheep, goats and camels, and of their meat and offal, fresh, chilled or frozen, is permanently exempt from value-added tax. The exemption without a right to deduct is extended to all preparations based on fresh meat, excluding cooked, dried or smoked meat and preparations. Equipment and gear used exclusively for sea fishing, imported by traders who are not themselves fishing professionals, is at 10%, with formalities set by regulation. Raw materials and products that enter the composition of pharmaceutical products are exempt from the tax on import.',
            'استيراد الحيوانات الأليفة الحية من الأبقار والأغنام والماعز والإبل، ولحومها وأحشائها طازجة أو مبردة أو مجمدة، معفى من الضريبة على القيمة المضافة بصفة دائمة. ويوسع الإعفاء دون حق الخصم إلى كل المستحضرات القائمة على اللحوم الطازجة، باستثناء اللحوم والمستحضرات المطهوة أو المجففة أو المدخنة. والمعدات والآلات المخصصة حصراً للصيد البحري، التي يستوردها تجار ليسوا هم أنفسهم مهنيي صيد، في سعر 10%، مع إجراءات تحدد بنص تنظيمي. والمواد الأولية والمنتجات التي تدخل في تركيب المنتجات الصيدلية معفاة من الضريبة عند الاستيراد.'
          ),
          t(
            'Lorsque la retenue à la source de cette taxe dépasse la taxe due par le fournisseur, l’excédent est restituable sur demande. La demande se dépose après le mois ou le trimestre de l’excédent, dans un délai qui n’excède pas l’année suivante. Le délai de restitution est de trente jours à compter du dépôt. Le montant restitué ne doit pas être imputé et doit être annulé sur la déclaration du mois ou du trimestre de la restitution. La durée de validité de l’attestation de régularité fiscale passe de six mois à quatre-vingt-dix jours. Les marchands de biens immeubles bâtis peuvent opter pour l’assujettissement, afin de déduire la taxe sur les frais de restauration, de rénovation ou de réfection. L’autoliquidation s’étend aux achats de déchets neufs d’industrie, de métaux et d’autres matières de récupération que le commerçant fait transformer en sous-traitance.',
            'When the withholding of this tax exceeds the tax owed by the supplier, the excess is refundable on request. The request is filed after the month or quarter of the excess, within a period that does not exceed the following year. The refund period is thirty days from filing. The amount refunded must not be set off and must be cancelled on the return for the month or quarter of the refund. The validity of the tax-regularity certificate falls from six months to ninety days. Dealers in built property may opt into the tax, so they can deduct the tax on restoration, renovation or repair costs. Self-assessment extends to purchases of new industrial waste, metals and other recovered materials that the trader has processed under subcontracting.',
            'حين يتجاوز الحجز في المنبع لهذه الضريبة الضريبة المستحقة على المورد، يكون الفائض قابلاً للاسترداد بطلب. ويودع الطلب بعد شهر أو ربع الفائض، في أجل لا يتجاوز السنة الموالية. وأجل الاسترداد ثلاثون يوماً من الإيداع. والمبلغ المسترد لا يُخصم ويجب إلغاؤه في تصريح شهر أو ربع الاسترداد. ومدة صلاحية شهادة الانتظام الجبائي تنزل من ستة أشهر إلى تسعين يوماً. ويمكن لتجار العقارات المبنية اختيار الخضوع، ليخصموا الضريبة عن مصاريف الترميم أو التجديد أو الإصلاح. وتمتد التصفية الذاتية إلى مشتريات نفايات الصناعة الجديدة والمعادن ومواد الاسترجاع الأخرى التي يكلف التاجر بتحويلها في إطار المناولة.'
          )
        ]
      },
      {
        heading:t('Enregistrement, timbre et taxe sur les véhicules', 'Registration, stamp duty and the vehicle tax', 'التسجيل والطابع والضريبة على العربات'),
        paragraphs:[
          t(
            'L’enregistrement d’un acte déjà prescrit, lorsque les parties le demandent, se fait aux tarifs de droit commun en vigueur le jour de la formalité, sans pénalité ni majoration de retard. Les droits se paient dans les délais en vigueur à compter de la demande. Les opérations de morcellement des terres agricoles des collectivités ethniques, hors périmètres irrigués et hors documents d’urbanisme, puis leur attribution en propriété aux membres, sont exonérées. L’exonération des actes de réduction de capital s’applique lorsque la réduction est motivée par des pertes ou lorsqu’elle répartit des sommes entre les associés ou les membres à proportion de leur participation. L’attestation d’enregistrement est généralisée à tous les actes et conventions enregistrés. Les actes de mutation d’immeuble, et le modèle déposé à cette occasion, doivent mentionner les références de l’attestation de paiement des impôts et taxes qui grèvent l’immeuble.',
            'Registration of a deed that is already time-barred, when the parties request it, is made at the ordinary rates in force on the day of the formality, without a late penalty or surcharge. The duties are paid within the deadlines in force from the date of the request. The subdivision of agricultural land of ethnic communities, outside irrigated perimeters and outside planning documents, and its allocation as property to the members, is exempt. The exemption of capital-reduction deeds applies when the reduction is driven by losses or when it distributes sums among the partners or members in proportion to their holding. The registration certificate is extended to every registered deed and agreement. Property-transfer deeds, and the form filed on that occasion, must state the references of the certificate of payment of the taxes that burden the property.',
            'تسجيل عقد سقط تقادمه، حين تطلبه الأطراف، يتم بالتعريفة العادية السارية يوم الإجراء، دون ذعيرة ولا زيادة تأخير. وتؤدى الواجبات في الآجال السارية من تاريخ الطلب. وعمليات تجزئة الأراضي الفلاحية للجماعات السلالية، خارج المدارات المسقية وخارج وثائق التعمير، ثم تخصيصها ملكية للأعضاء، معفاة. وإعفاء عقود تخفيض رأس المال يطبق حين يكون التخفيض بسبب خسائر أو حين يوزع مبالغ بين الشركاء أو الأعضاء بنسبة مشاركتهم. وتعمم شهادة التسجيل على كل العقود والاتفاقات المسجلة. ويجب أن تذكر عقود تفويت العقار، والنموذج المودع بهذه المناسبة، مراجع شهادة أداء الضرائب والرسوم التي تثقل العقار.'
          )
        ],
        table:table(
          ['Droit de timbre proportionnel à la première immatriculation', 'Proportional stamp duty on first registration', 'رسم الطابع النسبي عند أول تسجيل'],
          [['Valeur du véhicule hors taxe', 'Avant', 'Après'], ['Vehicle value excluding tax', 'Before', 'After'], ['قيمة العربة خارج الضريبة', 'قبل', 'بعد']],
          [
            row(['De 400 000 à 600 000 DH', '5 %', '5 %'], ['From 400,000 to 600,000 DH', '5%', '5%'], ['من 400 000 إلى 600 000 درهم', '5%', '5%']),
            row(['De 600 001 à 800 000 DH', '10 %', '12 %'], ['From 600,001 to 800,000 DH', '10%', '12%'], ['من 600 001 إلى 800 000 درهم', '10%', '12%']),
            row(['De 800 001 à 1 000 000 DH', '15 %', '18 %'], ['From 800,001 to 1,000,000 DH', '15%', '18%'], ['من 800 001 إلى 1 000 000 درهم', '15%', '18%']),
            row(['Supérieure à 1 000 000 DH', '20 %', '25 %'], ['Above 1,000,000 DH', '20%', '25%'], ['أكثر من 1 000 000 درهم', '20%', '25%'])
          ]
        ),
        list:t(
          [
            'Les propriétaires de véhicules de plus de dix ans sont dispensés de la taxe spéciale annuelle exigible pour les années antérieures à 2026, et les majorations et pénalités correspondantes sont annulées, s’ils paient spontanément la taxe de la dernière année entre le 1er janvier et le 31 décembre 2027.'
          ],
          [
            'Owners of vehicles more than ten years old are dispensed from the special annual tax due for years before 2026, and the related surcharges and penalties are cancelled, if they spontaneously pay the tax for the latest year between 1 January and 31 December 2027.'
          ],
          [
            'يعفى مالكو العربات التي يزيد عمرها على عشر سنوات من الضريبة السنوية الخاصة المستحقة عن السنوات السابقة لسنة 2026، وتلغى الزيادات والذعائر المرتبطة، إذا أدوا تلقائياً ضريبة آخر سنة بين 1 يناير و31 ديسمبر 2027.'
          ]
        )
      },
      {
        heading:t('Paiement, facture électronique, prix de transfert et autres mesures lues', 'Payment, electronic invoicing, transfer prices and other measures as read', 'الأداء والفاتورة الإلكترونية وأسعار التحويل وتدابير أخرى كما قُرئت'),
        paragraphs:[
          t(
            'Le dépôt bancaire est ajouté, aux articles 11-II et 106-II, parmi les modes de paiement admis, comme il l’était déjà pour la sanction de l’article 193. L’amende de 6 % ne s’applique pas aux transactions réglées en espèces lorsque l’entreprise venderesse ou le prestataire dépose ces montants sur ses comptes bancaires et communique, selon le modèle de l’administration, les informations de chaque client et des transactions. L’article 145-IX est modifié : le système de facturation électronique peut être utilisé, à titre optionnel et sans contrainte, pour émettre, envoyer et recevoir des factures électroniques ; l’application devient progressive selon un seuil de chiffre d’affaires fixé par voie réglementaire, que l’article ne chiffre pas ; les fournisseurs des marchés publics peuvent l’utiliser quel que soit leur chiffre d’affaires. Le guide déjà en ligne sur la [facture électronique en 2027](guides/facture-electronique-2027) reste à relire avec cette réserve de publication.',
            'The bank deposit is added, in articles 11-II and 106-II, among the accepted means of payment, as it already was for the sanction in article 193. The 6% fine does not apply to transactions settled in cash when the selling enterprise or the service provider deposits those amounts in its bank accounts and reports, on the administration form, the information for each client and the transactions. Article 145-IX is amended: the electronic invoicing system may be used, optionally and without constraint, to issue, send and receive electronic invoices; application becomes progressive according to a turnover threshold set by regulation, which the article does not quantify; suppliers in public procurement may use it whatever their turnover. The guide already online on [electronic invoicing in 2027](guides/facture-electronique-2027) should be read again with this publication reserve.',
            'يضاف الإيداع البنكي، في المادتين 11-II و106-II، إلى وسائل الأداء المقبولة، كما كان بالفعل لجزاء المادة 193. ولا تطبق غرامة 6% على المعاملات المؤداة نقداً حين تودع المقاولة البائعة أو مقدم الخدمة هذه المبالغ في حساباتها البنكية وتبلغ، وفق نموذج الإدارة، بيانات كل زبون والمعاملات. وتعدل المادة 145-IX: يمكن استعمال نظام الفوترة الإلكترونية، اختيارياً ودون إلزام، لإصدار الفواتير الإلكترونية وإرسالها وتلقيها؛ ويصبح التطبيق تدريجياً حسب عتبة رقم معاملات يحددها نص تنظيمي، ولا يرقمها المقال؛ ويمكن لموردي الصفقات العمومية استعماله أياً كان رقم معاملاتهم. والدليل المنشور عن [الفاتورة الإلكترونية في 2027](guides/facture-electronique-2027) يُعاد قراءته مع هذا التحفظ على النشر.'
          ),
          t(
            'Une déclaration annuelle des prix de transfert est instituée, par voie électronique, pour toute entreprise qui réalise des transactions avec des entreprises situées hors du Maroc et avec lesquelles elle a un lien de dépendance direct ou indirect. Elle porte sur l’entreprise déclarante et sur le groupe. Une sanction est prévue pour le défaut de dépôt dans le délai, ou pour un dépôt comportant des omissions ou des inexactitudes. L’article de Médias24 ne chiffre pas cette sanction. Les personnes qui s’identifient pour la première fois auprès de l’administration fiscale, en s’inscrivant au rôle de la taxe professionnelle, retrouvent pour 2027 et 2028 la mesure qui les impose seulement sur les revenus et opérations postérieurs à cette identification, sans poursuite pour les années antérieures. Celles qui déposent auprès d’une banque des liquidités issues de leur activité professionnelle antérieure peuvent payer l’impôt sur le revenu au taux libératoire de 5 % de ces avoirs. Le montant déclaré et payé n’entre pas dans l’évaluation du revenu global lors de l’examen de l’ensemble de la situation fiscale.',
            'An annual transfer-pricing return is created, filed electronically, for every enterprise that carries out transactions with enterprises located outside Morocco with which it has a direct or indirect relationship of dependence. It covers the reporting enterprise and the group. A sanction is provided for failure to file on time, or for a filing that contains omissions or inaccuracies. The Médias24 article does not quantify that sanction. People who identify themselves for the first time with the tax administration, by registration for the professional tax, recover for 2027 and 2028 the measure that taxes them only on income and operations after that identification, without pursuit for earlier years. Those who deposit at a bank cash from their earlier professional activity may pay income tax at a final rate of 5% of those assets. The amount declared and paid is not included in the assessment of global income when the whole tax position is reviewed.',
            'يحدث تصريح سنوي لأسعار التحويل، بالطريق الإلكترونية، لكل مقاولة تنجز معاملات مع مقاولات موجودة خارج المغرب وتربطها بها علاقة تبعية مباشرة أو غير مباشرة. ويتعلق بالمقاولة المصرحة وبالمجموعة. ويُتوقع جزاء على عدم الإيداع في الأجل، أو على إيداع يتضمن إغفالات أو بيانات غير صحيحة. ومقال Médias24 لا يرقم هذا الجزاء. والأشخاص الذين يعرّفون أنفسهم لأول مرة لدى الإدارة الضريبية، بالتسجيل في جدول الرسم المهني، يستعيدون لسنتي 2027 و2028 التدبير الذي يفرضهم فقط على الدخول والعمليات اللاحقة لهذا التعريف، دون متابعة عن السنوات السابقة. والذين يودعون في بنك سيولة ناتجة عن نشاطهم المهني السابق يمكنهم أداء الضريبة على الدخل بسعر محرر من 5% من هذه الأموال. والمبلغ المصرح به والمدفوع لا يدخل في تقييم الدخل الإجمالي عند فحص الوضعية الجبائية برمتها.'
          )
        ],
        list:t(
          [
            'La déclaration des profits de cession de titres non cotés, non inscrits chez un intermédiaire financier habilité, s’aligne sur le versement : chaque opération se déclare par voie électronique, et l’impôt se verse, avant la fin du mois qui suit celui de la cession. Auparavant, la déclaration annuelle récapitulative était due avant le 1er avril de l’année suivante, tandis que la loi de finances 2026 avait déjà imposé le versement dans les trente jours de la cession.',
            'Les pensions et rentes viagères des contrats d’assurance retraite complémentaire de groupe sont exonérées quel que soit l’organisme qui les verse, pour celles acquises à compter du 1er janvier 2027, lorsque les primes sont périodiques et financées conjointement par l’employeur et le salarié. Le plafond déductible des primes des contrats d’au moins huit ans, servies à partir de 45 ans révolus, passe de 10 % à 18 % pour les primes versées à compter du 1er janvier 2027. La part patronale des contrats collectifs est exonérée dans la limite de 18 % du salaire net. La déduction des contrats de groupe est plafonnée à 18 % du revenu global ; le plafond de 50 % du salaire net imposable ne vaut que pour les contrats individuels. Le total déductible ne peut excéder ni 50 % du salaire net imposable perçu régulièrement, ni 18 % du revenu global imposable.',
            'Un régime temporaire d’exonérations est institué pour l’organisation de la Coupe du monde de la FIFA 2030, au profit des entités que l’article énumère, en matière d’impôt sur les sociétés, de contribution sociale de solidarité, de taxe sur la valeur ajoutée, de retenue à la source et de droits d’enregistrement, ainsi que pour certaines rémunérations liées à la compétition. L’article ne fixe pas ici la date de fin de ce régime temporaire.',
            'D’autres ajustements de procédure sont écrits dans le même article : compétence territoriale des commissions, rectification accélérée des plus-values des sociétés non résidentes sans établissement, droits de réponse sur la retenue à la source, extension du droit de communication au recouvrement et au contentieux, alignement de la sanction du droit de communication en matière de timbre sur l’astreinte de droit commun de 500 dirhams par jour dans la limite de 50 000 dirhams, et abrogation de l’article 230 devenu sans objet.'
          ],
          [
            'The return for gains on the transfer of unlisted securities, not entered with an authorised financial intermediary, is aligned with the payment: each transaction is declared electronically, and the tax is paid, before the end of the month following the month of the transfer. Previously, the annual summary return was due before 1 April of the following year, while the 2026 Finance Law had already required payment within thirty days of the transfer.',
            'Pensions and life annuities from group supplementary retirement-insurance contracts are exempt whoever pays them, for those accrued from 1 January 2027, when the premiums are periodic and funded jointly by the employer and the employee. The deductible ceiling for premiums on contracts of at least eight years, paid from the age of 45, rises from 10% to 18% for premiums paid from 1 January 2027. The employer’s share of collective contracts is exempt up to 18% of net salary. The deduction for group contracts is capped at 18% of global income; the ceiling of 50% of net taxable salary applies only to individual contracts. The deductible total cannot exceed either 50% of net taxable salary received regularly or 18% of global taxable income.',
            'A temporary exemption regime is created for the organisation of the FIFA World Cup 2030, for the entities the article lists, for corporate tax, the social solidarity contribution, value-added tax, withholding and registration duties, and for some remunerations linked to the competition. The article does not set here the end date of that temporary regime.',
            'Other procedural adjustments are written in the same article: territorial jurisdiction of the commissions, accelerated adjustment of gains of non-resident companies without an establishment, rights of reply on withholding, extension of the right to obtain information to collection and litigation, alignment of the stamp-duty information sanction on the ordinary daily charge of 500 dirhams up to 50,000 dirhams, and repeal of article 230, which no longer served a purpose.'
          ],
          [
            'تصريح أرباح تفويت السندات غير المدرجة، غير المقيدة لدى وسيط مالي معتمد، يُواءم مع الدفع: كل عملية تصرح إلكترونياً، وتؤدى الضريبة قبل نهاية الشهر الذي يلي شهر التفويت. ومن قبل، كان التصريح السنوي الموجز مستحقاً قبل 1 أبريل من السنة الموالية، بينما كان قانون المالية 2026 قد أوجب الدفع خلال ثلاثين يوماً من التفويت.',
            'معاشات وإيرادات عقود تأمين التقاعد التكميلي الجماعي معفاة أياً كانت الهيئة التي تؤديها، بالنسبة إلى المكتسبة ابتداءً من 1 يناير 2027، حين تكون الأقساط دورية وممولة مشتركاً من المشغل والأجير. وسقف خصم أقساط العقود التي لا تقل عن ثماني سنوات، وتؤدى ابتداءً من 45 سنة كاملة، ينتقل من 10% إلى 18% للأقساط المدفوعة ابتداءً من 1 يناير 2027. وحصة المشغل في العقود الجماعية معفاة في حدود 18% من الأجر الصافي. وخصم عقود المجموعة محدود في 18% من الدخل الإجمالي؛ وسقف 50% من الأجر الصافي المفروض لا يسري إلا على العقود الفردية. ولا يمكن أن يتجاوز مجموع الخصم 50% من الأجر الصافي المفروض المقبوض بانتظام ولا 18% من الدخل الإجمالي المفروض.',
            'يحدث نظام إعفاءات مؤقت لتنظيم كأس العالم FIFA 2030، لفائدة الهيئات التي يسردها المقال، في الضريبة على الشركات ومساهمة التضامن الاجتماعي والضريبة على القيمة المضافة والحجز في المنبع وواجبات التسجيل، ولبعض المكافآت المرتبطة بالمنافسة. والمقال لا يحدد هنا تاريخ نهاية هذا النظام المؤقت.',
            'وتعديلات مسطرية أخرى مكتوبة في المقال نفسه: الاختصاص الترابي للجان، والتصحيح المعجل لأرباح الشركات غير المقيمة دون منشأة، وحقوق الجواب على الحجز في المنبع، وتوسيع حق الاطلاع إلى التحصيل والمنازعات، ومواءمة جزاء حق الاطلاع في الطابع على الغرامة اليومية العادية من 500 درهم في حدود 50 000 درهم، وإلغاء المادة 230 التي لم يعد لها موضوع.'
          ]
        )
      },
      {
        heading:t('Ce que chaque profil peut retenir', 'What each profile can take from this', 'ما يمكن أن يستخلصه كل وضع'),
        paragraphs:[
          t(
            'Auto-entrepreneur. Le plafond avec un même client passe à 100 000 dirhams par an, et le surplus est soumis à la retenue. Pour vous, comme pour la contribution professionnelle unique, le taux de 20 % est écrit à compter du 1er janvier 2027, sans attendre la progressivité prévue pour d’autres revenus. L’abattement de 50 % ne vise que la fraction encaissée par un procédé électronique, de 2027 à 2031. Le cabinet ne choisit pas le régime à votre place.',
            'Auto-entrepreneur. The ceiling with one client rises to 100,000 dirhams a year, and the surplus is subject to withholding. For you, as for the single professional contribution, the 20% rate is written from 1 January 2027, without waiting for the progressive path set for other income. The 50% allowance covers only the fraction collected by an electronic process, from 2027 to 2031. The firm does not choose the regime for you.',
            'المقاول الذاتي. السقف مع زبون واحد ينتقل إلى 100 000 درهم في السنة، والفائض خاضع للحجز. وبالنسبة إليكم، كما بالنسبة إلى المساهمة المهنية الموحدة، سعر 20% مكتوب ابتداءً من 1 يناير 2027، دون انتظار التدرج المقرر لمداخيل أخرى. وتخفيض 50% لا يهم إلا الجزء المقبوض بوسيلة إلكترونية، من 2027 إلى 2031. والمكتب لا يختار النظام بدلاً عنكم.'
          ),
          t(
            'Importateur. L’avance de 3 % ne commence, dans l’article lu, qu’avec les importations du 1er juillet 2027, et seulement pour la revente en l’état. Les vingt-quatre mois courent depuis votre première importation, pas depuis une date unique pour tout le monde. Le chiffre d’affaires d’au moins 50 000 000 de dirhams hors taxe et l’attestation de moins de quatre-vingt-dix jours sont la dispense pendant cette période. Les régimes économiques en douane et les biens d’investissement importés sont écartés. Une [attestation de régularité](guides/attestation-regularite-fiscale-dgi-2026) dont la durée passerait à quatre-vingt-dix jours est le document que l’article met entre les mains de la douane.',
            'Importer. The 3% advance begins, in the article read, only with imports from 1 July 2027, and only for resale unchanged. The twenty-four months run from your first import, not from one date for everyone. Turnover of at least 50,000,000 dirhams excluding tax and a certificate less than ninety days old are the dispense during that period. Customs economic regimes and imported investment goods are left out. A [regularity certificate](guides/attestation-regularite-fiscale-dgi-2026) whose duration would fall to ninety days is the document the article places in the hands of customs.',
            'المستورد. تسبيق 3% لا يبدأ، في المقال المقروء، إلا مع واردات 1 يوليو 2027، وفقط لإعادة البيع على الحالة. والأشهر الأربعة والعشرون تسري من أول استيراد لكم، لا من تاريخ واحد للجميع. ورقم معاملات لا يقل عن 50 000 000 درهم خارج الضريبة وشهادة عمرها أقل من تسعين يوماً هما الإعفاء خلال هذه المدة. والأنظمة الاقتصادية الجمركية وسلع الاستثمار المستوردة مستبعدة. و[شهادة الانتظام](guides/attestation-regularite-fiscale-dgi-2026) التي تنزل مدتها إلى تسعين يوماً هي الوثيقة التي يضع المقال بين يدي الجمارك.'
          ),
          t(
            'Salarié ou employeur. Ne traitez pas 60 000 dirhams comme la tranche déjà en vigueur le 1er janvier 2027 : c’est la cible de 2031, et les paliers annuels ne sont pas dans l’article. La déduction de 45 %, plafonnée à 35 000 dirhams, est celle que la loi de finances 2027 relève pour tous les salariés. L’indemnité de stage exonérée passe à 8 000 dirhams par mois dans le secteur privé. La déduction familiale passe à 700 dirhams, dans la limite de 4 200. La remise en cause des indemnités permanentes est écrite pour 2031.',
            'Employee or employer. Do not treat 60,000 dirhams as the bracket already in force on 1 January 2027: it is the 2031 target, and the yearly steps are not in the article. The 45% deduction, capped at 35,000 dirhams, is the one the 2027 Finance Law raises for all employees. The exempt internship allowance rises to 8,000 dirhams a month in the private sector. The family deduction rises to 700 dirhams, up to 4,200. The challenge to permanent indemnities is written for 2031.',
            'الأجير أو المشغل. لا تعاملوا 60 000 درهم كأنها الشطر الساري فعلاً في 1 يناير 2027: إنه هدف 2031، والدرجات السنوية ليست في المقال. وخصم 45%، بسقف 35 000 درهم، هو الذي يرفعه قانون المالية 2027 لكل الأجراء. وتعويض التدريب المعفى ينتقل إلى 8 000 درهم في الشهر في القطاع الخاص. والخصم العائلي ينتقل إلى 700 درهم، في حدود 4 200. ومراجعة التعويضات الدائمة مكتوبة لسنة 2031.'
          ),
          t(
            'Particulier ou Marocain résidant à l’étranger, propriétaire ou bailleur. L’article ne crée pas un seuil spécial pour les Marocains de l’étranger. Il exonère le profit lorsque la valeur totale des cessions d’immeubles de l’année n’excède pas 200 000 dirhams, au lieu de 140 000, pour toute personne. Il dispense de la retenue les revenus fonciers annuels jusqu’à 60 000 dirhams, au lieu de 40 000. Le guide de la [loi de finances 2026](/fr/guides/loi-de-finances-2026-au-maroc/) reste celui de l’année précédente.',
            'An individual or a Moroccan living abroad, as owner or landlord. The article does not create a special threshold for Moroccans abroad. It exempts the profit when the total value of the year’s property transfers does not exceed 200,000 dirhams, instead of 140,000, for any person. It dispenses annual property income up to 60,000 dirhams, instead of 40,000, from withholding. The guide to the [2026 Finance Law](/fr/guides/loi-de-finances-2026-au-maroc/) remains the one for the previous year.',
            'الشخص العادي أو المغربي المقيم بالخارج، مالكاً أو مكرياً. المقال لا يحدث عتبة خاصة بمغاربة الخارج. وهو يعفي الربح حين لا تتجاوز القيمة الإجمالية لتفويتات العقارات في السنة 200 000 درهم، بدل 140 000، لأي شخص. ويعفي من الحجز الدخول العقارية السنوية إلى غاية 60 000 درهم، بدل 40 000. ودليل [قانون المالية 2026](/fr/guides/loi-de-finances-2026-au-maroc/) يبقى دليل السنة السابقة.'
          ),
          t(
            'Entreprise. Les taux de 40 % visent les hydrocarbures au-dessus de 100 000 000 de dirhams de bénéfice net, et le ciment sans ce seuil dans l’article lu. La facture électronique reste optionnelle au départ, puis progressive selon un seuil que le texte réglementaire devra fixer. La déclaration annuelle des prix de transfert est nouvelle ; son montant de sanction n’est pas écrit dans la source. Le dépôt bancaire devient un mode de paiement admis dans les articles cités, et l’amende de 6 % sur les espèces a l’issue que l’article décrit.',
            'Enterprise. The 40% rates cover hydrocarbons above 100,000,000 dirhams of net profit, and cement without that threshold in the article read. Electronic invoicing stays optional at the start, then progressive according to a threshold that the regulation will have to set. The annual transfer-pricing return is new; the amount of its sanction is not written in the source. The bank deposit becomes an accepted means of payment in the articles cited, and the 6% fine on cash has the outcome the article describes.',
            'المقاولة. أسعار 40% تهم المحروقات فوق 100 000 000 درهم من الربح الصافي، والإسمنت دون هذه العتبة في المقال المقروء. والفاتورة الإلكترونية تبقى اختيارية في البداية، ثم تدريجية حسب عتبة سيحددها النص التنظيمي. والتصريح السنوي لأسعار التحويل جديد؛ ومبلغ جزائه غير مكتوب في المصدر. والإيداع البنكي يصبح وسيلة أداء مقبولة في المواد المذكورة، وغرامة 6% على النقد لها المخرج الذي يصفه المقال.'
          )
        ]
      },
      {
        heading:t('Écrire au cabinet', 'Write to the firm', 'راسلوا المكتب'),
        paragraphs:[
          t(
            'Felexia Conseils est un cabinet privé de conseil juridique, social et fiscal à Marrakech. Il ne notifie pas un impôt et il ne délivre pas l’attestation de l’administration. Pour un échange sur votre situation, les seules coordonnées de cet appel sont le WhatsApp [06 61 40 03 52](https://wa.me/212661400352) et le courriel [contact@felexiaconseils.com](mailto:contact@felexiaconseils.com).',
            'Felexia Conseils is a private legal, social and tax advisory firm in Marrakech. It does not assess a tax and it does not issue the administration’s certificate. For a conversation about your situation, the only details in this call are WhatsApp [06 61 40 03 52](https://wa.me/212661400352) and the email [contact@felexiaconseils.com](mailto:contact@felexiaconseils.com).',
            'Felexia Conseils مكتب خاص للاستشارة القانونية والاجتماعية والجبائية بمراكش. وهو لا يفرض ضريبة ولا يسلم شهادة الإدارة. ومن أجل حديث عن وضعيتكم، البيانات الوحيدة في هذا النداء هي واتساب [06 61 40 03 52](https://wa.me/212661400352) والبريد [contact@felexiaconseils.com](mailto:contact@felexiaconseils.com).'
          )
        ]
      }
    ],
    faqs:[
      {
        q:t('La loi de finances 2027 est-elle déjà au Bulletin officiel ?', 'Is the 2027 Finance Law already in the Official Gazette?', 'هل قانون المالية 2027 منشور في الجريدة الرسمية؟'),
        a:t('Non, au 8 décembre 2026 selon Médias24. Le texte a été adopté le 7 décembre en deuxième lecture, et il est en attente de publication au Bulletin officiel. Les mesures s’appliquent sous réserve de cette publication.', 'No, as of 8 December 2026 according to Médias24. The text was adopted on 7 December at second reading, and it is awaiting publication in the Official Gazette. The measures apply subject to that publication.', 'لا، في 8 ديسمبر 2026 حسب Médias24. اعتُمد النص في 7 ديسمبر في قراءة ثانية، وهو في انتظار النشر في الجريدة الرسمية. والتدابير تسري رهناً بهذا النشر.')
      },
      {
        q:t('Le plafond de 60 000 dirhams s’applique-t-il dès janvier 2027 ?', 'Does the 60,000-dirham bracket apply from January 2027?', 'هل يطبق سقف 60 000 درهم من يناير 2027؟'),
        a:t('L’article place le passage de 40 000 à 60 000 dirhams à l’horizon 2031, dans une réforme progressive de 2027 à 2031. Il ne publie pas les barèmes des années intermédiaires.', 'The article places the move from 40,000 to 60,000 dirhams at the 2031 horizon, in a reform that runs progressively from 2027 to 2031. It does not publish the scales for the years in between.', 'يضع المقال الانتقال من 40 000 إلى 60 000 درهم في أفق 2031، ضمن إصلاح تدريجي من 2027 إلى 2031. وهو لا ينشر جداول السنوات الوسيطة.')
      },
      {
        q:t('Quel est le taux de l’avance des importateurs ?', 'What is the rate of the importers’ advance?', 'ما سعر تسبيق المستوردين؟'),
        a:t('3 % de la valeur en douane, lors du dédouanement, pendant 24 mois à compter de la première importation, pour la revente en l’état, à compter du 1er juillet 2027, avec la dispense liée aux 50 000 000 de dirhams et à l’attestation de moins de 90 jours.', '3% of the customs value, at clearance, for 24 months from the first import, for resale unchanged, from 1 July 2027, with the dispense tied to 50,000,000 dirhams and a certificate less than 90 days old.', '3% من القيمة الجمركية، عند التخليص، طيلة 24 شهراً من أول استيراد، لإعادة البيع على الحالة، ابتداءً من 1 يوليو 2027، مع الإعفاء المرتبط بـ 50 000 000 درهم وبالشهادة التي يقل عمرها عن 90 يوماً.')
      },
      {
        q:t('Le cabinet délivre-t-il l’attestation de régularité ?', 'Does the firm issue the regularity certificate?', 'هل يسلم المكتب شهادة الانتظام؟'),
        a:t('Non. L’attestation est celle de l’administration fiscale. Felexia Conseils est un cabinet privé à Marrakech.', 'No. The certificate is the tax administration’s. Felexia Conseils is a private firm in Marrakech.', 'لا. الشهادة هي شهادة الإدارة الضريبية. وFelexia Conseils مكتب خاص بمراكش.')
      }
    ],
    links:[
      link('/fr/guides/loi-de-finances-2026-au-maroc/', 'La loi de finances 2026', 'The 2026 Finance Law', 'قانون المالية 2026'),
      link('guides/facture-electronique-2027', 'La facture électronique en 2027', 'Electronic invoicing in 2027', 'الفاتورة الإلكترونية في 2027'),
      link('guides/attestation-regularite-fiscale-dgi-2026', 'L’attestation de régularité fiscale', 'The tax regularity certificate', 'شهادة الانتظام الجبائي'),
      link('conseil-fiscal', 'Conseil fiscal', 'Tax advisory', 'الاستشارة الضريبية'),
      link('contact', 'Écrire au cabinet', 'Write to the firm', 'راسلوا المكتب')
    ],
    sources
  }
];
