const t = (fr, en, ar) => ({fr, en, ar});
const link = (path, fr, en, ar) => ({path, label:t(fr, en, ar)});
const src = (fr, en, ar, href) => ({name:t(fr, en, ar), href});
const row = (fr, en, ar) => ({fr, en, ar});
const table = (caption, headers, rows) => ({caption:t(...caption), headers:t(...headers), rows});

const parliament = 'https://www.chambredesrepresentants.ma/fr/AdoptionL2PLF2027';
const bill = 'https://www.chambredesrepresentants.ma/sites/default/files/loi/01-%20Projet%20loi%20de%20Finances%202027_Fr.pdf';
const matinVote = 'https://lematin.ma/nation/plf-2027-le-parlement-adopte-le-premier-budget-el-mansouri/379837';
const medias = 'https://medias24.com/2026/12/08/toutes-les-mesures-fiscales-de-la-loi-de-finances-2027-dans-le-detail-1800286/';
const auditusScale = 'https://auditus.ma/publications/bareme-ir-2027-maroc/';
const lekjaa = 'https://lematin.ma/economie/plf-2027-lexoneration-de-lir-sous-10000-dh-annoncee-par-lekjaa/371946';
const upsilon = 'https://www.upsilon-consulting.com/documents/loi-de-finances-2027-mesures-fiscales-upsilon-consulting.pdf';
const vignetteMedias = 'https://medias24.com/2026/12/08/vignette-automobile-une-amnistie-pour-les-vehicules-de-plus-de-10-ans-1800074/';
const vignetteLibe = 'https://libe.ma/amnistie-fiscale-sur-les-arrieres-de-la-vignette-pour-les-vehicules-de-plus-de-10-ans/';
const le360 = 'https://fr.le360.ma/economie/plf-2027-la-chambre-des-conseillers-rebat-les-cartes-voici-les-principaux-amendements-adoptes-en_YOA7WZSTMZDSTM4NNTPHRLAG44/';
const lodj = 'https://www.lodj.ma/Loi-de-finances-2027-elargir-l-assiette-fiscale-moderniser-l-economie-et-renforcer-le-civisme-fiscal_a196225.html';
const leseco = 'https://leseco.ma/business/plf-2027-les-derniers-arbitrages-des-conseillers.html';
const cheques = 'https://fr.le360.ma/economie/cheques-impayes-une-nouvelle-amnistie-assortie-dune-contribution-liberatoire-de-15_VZK62OZRHVGBVEMORUSFEP2BY4/';
const aafir = 'https://www.aafir.ma/loi-de-finances-2027-maroc-mesures-fiscales/';
const auditus = 'https://auditus.ma/publications/loi-de-finances-2027-principales-mesures/';

const sources = [
  src('Chambre des représentants, adoption en deuxième lecture de la loi de finances 2027', 'House of Representatives, second-reading adoption of the 2027 Finance Law', 'مجلس النواب، اعتماد قانون المالية 2027 في قراءة ثانية', parliament),
  src('Chambre des représentants, projet de loi de finances n° 60-26', 'House of Representatives, Finance Bill No. 60-26', 'مجلس النواب، مشروع قانون المالية رقم 60.26', bill),
  src('Le Matin, 7 décembre 2026, adoption du budget par le Parlement', 'Le Matin, 7 December 2026, Parliament adopts the budget', 'لوماتان، 7 ديسمبر 2026، اعتماد البرلمان للميزانية', matinVote),
  src('Médias24, 8 décembre 2026, mesures fiscales de la loi de finances 2027', 'Médias24, 8 December 2026, tax measures in the 2027 Finance Law', 'ميديا 24، 8 ديسمبر 2026، التدابير الجبائية لقانون المالية 2027', medias),
  src('Auditus, barème de l’impôt sur le revenu 2027', 'Auditus, 2027 income-tax scale', 'أوديتوس، جدول الضريبة على الدخل 2027', auditusScale),
  src('Le Matin, octobre 2026, estimations du ministre Lekjaa sur l’impôt sur le revenu', 'Le Matin, October 2026, Minister Lekjaa’s income-tax estimates', 'لوماتان، أكتوبر 2026، تقديرات الوزير لكجاع عن الضريبة على الدخل', lekjaa),
  src('Upsilon Consulting, note sur les mesures fiscales de la loi de finances 2027', 'Upsilon Consulting, note on the tax measures in the 2027 Finance Law', 'أبسيلون للاستشارة، مذكرة تدابير قانون المالية 2027', upsilon),
  src('Médias24, 8 décembre 2026, vignette des véhicules de plus de dix ans', 'Médias24, 8 December 2026, road tax for vehicles more than ten years old', 'ميديا 24، 8 ديسمبر 2026، الضريبة السنوية على العربات التي يزيد عمرها على عشر سنوات', vignetteMedias),
  src('Libération, arriérés de vignette des véhicules de plus de dix ans', 'Libération, road-tax arrears for vehicles more than ten years old', 'ليبراسيون، متأخرات الضريبة السنوية للعربات التي يزيد عمرها على عشر سنوات', vignetteLibe),
  src('Le360, amendements adoptés à la Chambre des conseillers', 'Le360, amendments adopted in the House of Councillors', 'لوماتان 360، التعديلات المعتمدة في مجلس المستشارين', le360),
  src('LODJ, 11 décembre 2026, assiette, économie et civisme fiscal', 'LODJ, 11 December 2026, the tax base, the economy and tax civism', 'LODJ، 11 ديسمبر 2026، الوعاء والاقتصاد والسلوك الجبائي', lodj),
  src('LesEco, arbitrages des conseillers sur les terres soulalyates', 'LesEco, the councillors’ decisions on soulalyate land', 'LesEco، تحكيمات المستشارين بشأن الأراضي السلالية', leseco),
  src('Le360, contribution libératoire sur les amendes de chèques impayés', 'Le360, final contribution on unpaid-cheque fines', 'لوماتان 360، المساهمة المحررة عن غرامات الشيكات غير المؤداة', cheques),
  src('Aafir, mesures fiscales de la loi de finances 2027', 'Aafir, tax measures in the 2027 Finance Law', 'عافير، التدابير الجبائية لقانون المالية 2027', aafir),
  src('Auditus, principales mesures de la loi de finances 2027', 'Auditus, main measures in the 2027 Finance Law', 'أوديتوس، التدابير الرئيسية لقانون المالية 2027', auditus)
];

const cover = {
  src:'/images/guides/loi-de-finances-2027-allegements-regularisations.webp',
  smallSrc:'/images/guides/loi-de-finances-2027-allegements-regularisations-640.webp',
  width:1080,
  height:1080,
  alt:t(
    'Visuel Felexia Conseils, fond bleu nuit et or : neuf mesures de la loi de finances 2027, votée le 7 décembre 2026, publication au Bulletin officiel attendue',
    'Felexia Conseils graphic, navy and gold: nine measures in the 2027 Finance Law, voted on 7 December 2026, publication in the Official Gazette still expected',
    'صورة Felexia Conseils بخلفية كحلية وذهبية: تسعة تدابير في قانون المالية 2027، صُوّت عليه في 7 ديسمبر 2026، والنشر في الجريدة الرسمية منتظر'
  )
};

export const lot21 = [
  {
    slug:'loi-de-finances-2027-allegements-regularisations',
    category:t('Fiscalité', 'Tax', 'الضريبة'),
    modifiedOn:'2026-12-15',
    cover,
    sourcesHeading:t('Sources citées', 'Sources cited', 'المصادر المستشهد بها'),
    seoTitle:t(
      'Loi de finances 2027 : allègements sous conditions',
      '2027 Finance Law: reliefs under conditions',
      'قانون المالية 2027: تخفيف وتسوية بشروط'
    ),
    metaDescription:t(
      'Loi n° 60-26 votée le 7 décembre 2026, publication au BO attendue. IR, loyers, vignette, identification et chèques : chaque allègement a ses conditions.',
      'Law No. 60-26 was voted on 7 December 2026. Official Gazette publication is expected. Income tax, rents, road tax, identification and cheques each have conditions.',
      'القانون رقم 60.26 صُوّت عليه في 7 ديسمبر 2026، والنشر في الجريدة الرسمية منتظر. الضريبة على الدخل والكراء والفييت والتعريف والشيكات: لكل تخفيف شروطه.'
    ),
    updated:t(
      'Lecture arrêtée le 15 décembre 2026. Le texte est voté, publication au BO attendue. Aucune note circulaire de la Direction générale des impôts pour 2027 n’a été trouvée, et le Bulletin officiel ne publie pas encore la loi. Les cabinets et la presse cités sont des sources secondaires. Seul le texte du Bulletin officiel fera foi. Relisez-le avant un conseil individuel.',
      'Reading closed on 15 December 2026. The text is voted, and publication in the Official Gazette is expected. No 2027 circular from the General Tax Directorate was found, and the Official Gazette does not yet publish the statute. The firms and the press cited here are secondary sources. Only the Official Gazette text will prevail. Read it again before individual advice.',
      'أُقفلت القراءة في 15 ديسمبر 2026. النص مصوَّت عليه، والنشر في الجريدة الرسمية منتظر. ولم يُعثر على مذكرة دورية للمديرية العامة للضرائب لسنة 2027، والجريدة الرسمية لا تنشر القانون بعد. والمكاتب والصحافة المستشهد بها مصادر ثانوية. وحدها صيغة الجريدة الرسمية هي المعتمدة. أعيدوا قراءتها قبل أي استشارة فردية.'
    ),
    title:t(
      'Loi de finances 2027 : allègements et régularisations sous conditions',
      '2027 Finance Law: reliefs and regularizations, each with conditions',
      'قانون المالية 2027: تخفيفات وتسويات بشروط'
    ),
    description:t(
      'Le 7 décembre 2026, la Chambre des représentants a voté définitivement la loi de finances 2027, n° 60-26 : 191 voix pour, 128 contre et 8 abstentions. Le texte est voté, publication au BO attendue. Les allègements qui suivent sont prévus pour compter du 1er janvier 2027, chacun avec ses conditions. 2027 se lit comme une année de régularisation, pas comme un effacement général.',
      'On 7 December 2026 the House of Representatives gave the 2027 Finance Law, No. 60-26, its final vote: 191 in favour, 128 against and 8 abstentions. The text is voted, and publication in the Official Gazette is expected. The reliefs below are written to run from 1 January 2027, each with its own conditions. 2027 reads as a year of regularization, not as a general wiping of the slate.',
      'في 7 ديسمبر 2026 صوّت مجلس النواب نهائياً على قانون المالية 2027، رقم 60.26: 191 صوتاً مع، و128 ضد، و8 امتناعات. النص مصوَّت عليه، والنشر في الجريدة الرسمية منتظر. والتخفيفات التالية مكتوبة لتسري ابتداءً من 1 يناير 2027، ولكل منها شروطه. وتُقرأ 2027 سنة تسوية، لا سنة محو عام.'
    ),
    sections:[
      {
        heading:t('Un vote définitif, pas encore une publication', 'A final vote, not yet a publication', 'تصويت نهائي، لم يُنشر بعد'),
        paragraphs:[
          t(
            'Le projet n° 60-26 a été déposé à la Chambre des représentants, avec une première lecture le 14 novembre 2026. La Chambre des conseillers l’a adopté le 3 décembre 2026, avec des amendements. La Chambre des représentants l’a ensuite adopté définitivement en deuxième lecture le lundi 7 décembre 2026. La [page du Parlement](https://www.chambredesrepresentants.ma/fr/AdoptionL2PLF2027) et [Le Matin](https://lematin.ma/nation/plf-2027-le-parlement-adopte-le-premier-budget-el-mansouri/379837) comptent 191 voix pour, 128 contre et 8 abstentions. Le dahir de promulgation et la publication au Bulletin officiel ne sont pas confirmés dans les sources lues jusqu’au 11 décembre 2026, qui parlent encore d’un texte sous réserve de promulgation et de publication. Le site de la Direction générale des impôts ne montre pas, à cette date, de note circulaire pour 2027.',
            'Bill No. 60-26 was tabled in the House of Representatives, with a first reading on 14 November 2026. The House of Councillors adopted it on 3 December 2026, with amendments. The House of Representatives then adopted it definitively at second reading on Monday 7 December 2026. The [Parliament page](https://www.chambredesrepresentants.ma/fr/AdoptionL2PLF2027) and [Le Matin](https://lematin.ma/nation/plf-2027-le-parlement-adopte-le-premier-budget-el-mansouri/379837) count 191 votes in favour, 128 against and 8 abstentions. The promulgating dahir and publication in the Official Gazette are not confirmed in the sources read up to 11 December 2026, which still speak of a text subject to promulgation and publication. On that date the General Tax Directorate site does not show a 2027 circular.',
            'أُودع المشروع رقم 60.26 لدى مجلس النواب، بقراءة أولى في 14 نوفمبر 2026. واعتمده مجلس المستشارين في 3 ديسمبر 2026، مع تعديلات. ثم اعتمده مجلس النواب نهائياً في قراءة ثانية يوم الاثنين 7 ديسمبر 2026. وتحصي [صفحة البرلمان](https://www.chambredesrepresentants.ma/fr/AdoptionL2PLF2027) و[لوماتان](https://lematin.ma/nation/plf-2027-le-parlement-adopte-le-premier-budget-el-mansouri/379837) 191 صوتاً مع و128 ضد و8 امتناعات. وظهير الإصدار والنشر في الجريدة الرسمية غير مؤكدين في المصادر المقروءة إلى غاية 11 ديسمبر 2026، التي ما زالت تتحدث عن نص رهين الإصدار والنشر. وفي هذا التاريخ لا تعرض بوابة المديرية العامة للضرائب مذكرة دورية لسنة 2027.'
          ),
          t(
            'La formule retenue ici est donc celle-ci : votée, publication au BO attendue. Les mesures sont écrites pour s’appliquer à compter du 1er janvier 2027, sous réserve de cette publication. Le visuel de cette page résume neuf points. L’article en reprend les conditions et ajoute la clarification sur les actes prescrits.  Felexia Conseils est un cabinet privé. Il ne promulgue pas la loi et il ne la publie pas. Le guide plus large des [réformes de la loi de finances 2027](guides/loi-de-finances-2027-maroc-reformes-majeures) traite d’autres mesures, dont l’impôt sur les sociétés et la taxe sur la valeur ajoutée.',
            'The wording kept here is therefore this: voted, with publication in the Official Gazette expected. The measures are written to apply from 1 January 2027, subject to that publication. The graphic on this page sums up nine points. The article sets out their conditions and adds the clarification on time-barred deeds.  Felexia Conseils is a private firm. It does not promulgate the statute and it does not publish it. The wider guide to the [2027 Finance Law reforms](guides/loi-de-finances-2027-maroc-reformes-majeures) covers other measures, including corporate tax and value-added tax.',
            'والصيغة المعتمدة هنا هي إذن: مصوَّت عليه، والنشر في الجريدة الرسمية منتظر. والتدابير مكتوبة لتطبق ابتداءً من 1 يناير 2027، رهناً بهذا النشر. وتلخص صورة هذه الصفحة تسع نقاط. ويفصل المقال شروطها ويضيف توضيح العقود المتقادمة.  وFelexia Conseils مكتب خاص. وهو لا يصدر القانون ولا ينشره. والدليل الأوسع عن [إصلاحات قانون المالية 2027](guides/loi-de-finances-2027-maroc-reformes-majeures) يتناول تدابير أخرى، منها الضريبة على الشركات والضريبة على القيمة المضافة.'
          )
        ]
      },
      {
        heading:t('Impôt sur le revenu : 60 000 DH de revenu net imposable', 'Income tax: 60,000 DH of net taxable income', 'الضريبة على الدخل: 60 000 درهم من الدخل الصافي المفروض'),
        paragraphs:[
          t(
            'La première tranche du barème passe de 40 000 à 60 000 DH. Le seuil porte sur le revenu net imposable annuel, pas sur le salaire brut. [Médias24](https://medias24.com/2026/12/08/toutes-les-mesures-fiscales-de-la-loi-de-finances-2027-dans-le-detail-1800286/) et [Auditus](https://auditus.ma/publications/bareme-ir-2027-maroc/) décrivent le barème 2027 ainsi : 0 % jusqu’à 60 000 DH ; 10 % de 60 001 à 80 000 DH ; 20 % de 80 001 à 100 000 DH ; 34 % de 100 001 à 180 000 DH ; 37 % au-delà de 180 000 DH. Les revenus visés sont ceux acquis à compter du 1er janvier 2027. La baisse du taux marginal vers 30 % est une réforme progressive jusqu’en 2031. Le seuil de 40 000 DH date de la loi de finances 2025 : il ne faut pas le confondre avec le seuil de 2027.',
            'The first bracket of the scale rises from 40,000 to 60,000 DH. The threshold is annual net taxable income, not gross salary. [Médias24](https://medias24.com/2026/12/08/toutes-les-mesures-fiscales-de-la-loi-de-finances-2027-dans-le-detail-1800286/) and [Auditus](https://auditus.ma/publications/bareme-ir-2027-maroc/) describe the 2027 scale as follows: 0% up to 60,000 DH; 10% from 60,001 to 80,000 DH; 20% from 80,001 to 100,000 DH; 34% from 100,001 to 180,000 DH; 37% above 180,000 DH. The income concerned is income accrued from 1 January 2027. The cut in the top rate toward 30% is a progressive reform through 2031. The 40,000 DH threshold dates from the 2025 Finance Law: it should not be confused with the 2027 threshold.',
            'ينتقل الشطر الأول من الجدول من 40 000 إلى 60 000 درهم. والعتبة تخص الدخل الصافي السنوي المفروض، لا الأجر الخام. ويصف [ميديا 24](https://medias24.com/2026/12/08/toutes-les-mesures-fiscales-de-la-loi-de-finances-2027-dans-le-detail-1800286/) و[أوديتوس](https://auditus.ma/publications/bareme-ir-2027-maroc/) جدول 2027 هكذا: 0% إلى غاية 60 000 درهم؛ و10% من 60 001 إلى 80 000 درهم؛ و20% من 80 001 إلى 100 000 درهم؛ و34% من 100 001 إلى 180 000 درهم؛ و37% فوق 180 000 درهم. والدخول المقصودة هي المكتسبة ابتداءً من 1 يناير 2027. وخفض السعر الهامشي نحو 30% إصلاح تدريجي إلى غاية 2031. وعتبة 40 000 درهم تعود إلى قانون المالية 2025: لا تُخلط بعتبة 2027.'
          ),
          t(
            'Les chiffres souvent repris à côté de ce barème ne sont pas le texte de la loi. En octobre 2026, le ministre Lekjaa a donné des estimations : des salaires nets inférieurs à 10 000 DH par mois seraient hors impôt, environ 87 % des contribuables seraient hors du barème, le gain mensuel serait d’environ 500 DH pour la majorité des salariés concernés, et le coût serait de 5,5 milliards de dirhams. [Le Matin](https://lematin.ma/economie/plf-2027-lexoneration-de-lir-sous-10000-dh-annoncee-par-lekjaa/371946) rapporte ces estimations. Il faut les présenter comme telles. La même lecture porte la déduction forfaitaire des frais professionnels des salariés à 45 %, avec un plafond de 35 000 DH. Le [barème salarial déjà en ligne](guides/ir-salarial-bareme-2026-maroc) reste la page de l’année précédente.',
            'The figures often repeated next to this scale are not the text of the statute. In October 2026 Minister Lekjaa gave estimates: net salaries below 10,000 DH a month would fall outside the tax, about 87% of taxpayers would fall outside the scale, the monthly gain would be about 500 DH for most of the employees concerned, and the cost would be 5.5 billion dirhams. [Le Matin](https://lematin.ma/economie/plf-2027-lexoneration-de-lir-sous-10000-dh-annoncee-par-lekjaa/371946) reports those estimates. They have to be presented as estimates. The same reading raises the flat deduction for employees’ job expenses to 45%, with a cap of 35,000 DH. The [salary scale already online](guides/ir-salarial-bareme-2026-maroc) remains the page for the previous year.',
            'والأرقام التي تُكرر غالباً إلى جانب هذا الجدول ليست نص القانون. وفي أكتوبر 2026 قدم الوزير لكجاع تقديرات: أجور صافية تقل عن 10 000 درهم في الشهر تكون خارج الضريبة، ونحو 87% من الملزمين خارج الجدول، وربح شهري يقارب 500 درهم لأغلب الأجراء المعنيين، وتكلفة من 5,5 مليارات درهم. وينقل [لوماتان](https://lematin.ma/economie/plf-2027-lexoneration-de-lir-sous-10000-dh-annoncee-par-lekjaa/371946) هذه التقديرات. ويجب عرضها على هذا الأساس. والقراءة نفسها ترفع الخصم الجزافي لمصاريف الأجراء المهنية إلى 45%، بسقف 35 000 درهم. و[جدول الأجور المنشور](guides/ir-salarial-bareme-2026-maroc) يبقى صفحة السنة السابقة.'
          )
        ],
        table:table(
          ['Barème 2027 du revenu net imposable, selon Médias24 et Auditus', '2027 scale of net taxable income, as Médias24 and Auditus state it', 'جدول 2027 للدخل الصافي المفروض، كما يذكره ميديا 24 وأوديتوس'],
          [['Revenu net imposable annuel', 'Taux 2027'], ['Annual net taxable income', '2027 rate'], ['الدخل الصافي السنوي المفروض', 'سعر 2027']],
          [
            row(['Jusqu’à 60 000 DH', '0 %'], ['Up to 60,000 DH', '0%'], ['إلى غاية 60 000 درهم', '0%']),
            row(['60 001 à 80 000 DH', '10 %'], ['60,001 to 80,000 DH', '10%'], ['من 60 001 إلى 80 000 درهم', '10%']),
            row(['80 001 à 100 000 DH', '20 %'], ['80,001 to 100,000 DH', '20%'], ['من 80 001 إلى 100 000 درهم', '20%']),
            row(['100 001 à 180 000 DH', '34 %'], ['100,001 to 180,000 DH', '34%'], ['من 100 001 إلى 180 000 درهم', '34%']),
            row(['Au-delà de 180 000 DH', '37 %, avec une réforme progressive jusqu’en 2031 vers un taux maximal de 30 %'], ['Above 180,000 DH', '37%, with a progressive reform through 2031 toward a top rate of 30%'], ['فوق 180 000 درهم', '37%، مع إصلاح تدريجي إلى غاية 2031 نحو سعر أقصى من 30%'])
          ]
        )
      },
      {
        heading:t('Charges de famille : 700 DH, plafond 4 200 DH', 'Family relief: 700 DH, cap 4,200 DH', 'التكاليف العائلية: 700 درهم، سقف 4 200 درهم'),
        paragraphs:[
          t(
            'La déduction pour charges de famille passe de 600 à 700 DH par personne à charge, dans la limite de 4 200 DH. Cette limite correspond à six personnes. Le passage de 500 à 600 DH date d’une loi de finances antérieure. En 2027, le mouvement lu est bien 600 vers 700 DH. [Médias24](https://medias24.com/2026/12/08/toutes-les-mesures-fiscales-de-la-loi-de-finances-2027-dans-le-detail-1800286/) écrit ces deux montants. La déduction ne se cumule pas toute seule avec n’importe quel revenu : elle s’inscrit dans le calcul du revenu net imposable, celui de la tranche à 0 % jusqu’à 60 000 DH.',
            'The deduction for family responsibilities rises from 600 to 700 DH per dependant, up to 4,200 DH. That limit is six people. The move from 500 to 600 DH dates from an earlier finance law. In 2027 the movement read is 600 to 700 DH. [Médias24](https://medias24.com/2026/12/08/toutes-les-mesures-fiscales-de-la-loi-de-finances-2027-dans-le-detail-1800286/) writes both amounts. The deduction does not combine by itself with just any income: it sits inside the calculation of net taxable income, the same income as the 0% bracket up to 60,000 DH.',
            'ينتقل خصم التكاليف العائلية من 600 إلى 700 درهم عن كل شخص تحت الكفالة، في حدود 4 200 درهم. وهذا الحد يقابل ستة أشخاص. والانتقال من 500 إلى 600 درهم يعود إلى قانون مالية سابق. وفي 2027 الحركة المقروءة هي من 600 إلى 700 درهم. ويكتب [ميديا 24](https://medias24.com/2026/12/08/toutes-les-mesures-fiscales-de-la-loi-de-finances-2027-dans-le-detail-1800286/) هذين المبلغين. والخصم لا يجتمع من تلقاء نفسه مع أي دخل: إنه داخل حساب الدخل الصافي المفروض، وهو دخل الشطر 0% إلى غاية 60 000 درهم.'
          )
        ]
      },
      {
        heading:t('Loyers : seul le seuil de la retenue à la source bouge', 'Rents: only the withholding threshold moves', 'الكراء: عتبة الحجز في المنبع وحدها تتحرك'),
        paragraphs:[
          t(
            'Ce qui change pour les loyers n’est pas une exonération du revenu foncier à 60 000 DH. Le seuil de dispense de la retenue à la source sur les loyers versés à un propriétaire personne physique passe de 40 000 à 60 000 DH par an. Les lectures qui citent l’article visent l’article 160 bis. Les revenus fonciers restent imposés au barème de l’impôt sur le revenu. La tranche à 0 % jusqu’à 60 000 DH s’applique donc au revenu net imposable global, pas à un loyer isolé traité comme une enveloppe exonérée. Un loyer annuel de 100 000 DH n’est pas, par ce seul chiffre, un revenu exonéré : l’abattement forfaitaire de 40 % est le droit actuel, il n’est pas confirmé comme une nouveauté de 2027 dans les sources lues, et il ne jouerait de toute façon qu’en l’absence d’autres revenus. Cette page ne l’affiche pas comme une règle de 2027.',
            'What changes for rents is not an exemption of property income at 60,000 DH. The threshold for dispensing with withholding on rents paid to a landlord who is a natural person rises from 40,000 to 60,000 DH a year. The readings that name the article point to article 160 bis. Property income stays taxed on the income-tax scale. The 0% bracket up to 60,000 DH therefore applies to global net taxable income, not to a single rent treated as an exempt envelope. An annual rent of 100,000 DH is not, by that figure alone, exempt income: the 40% flat allowance is the current rule, it is not confirmed as a 2027 novelty in the sources read, and it would in any case apply only if there is no other income. This page does not display it as a 2027 rule.',
            'ما يتغير في الكراء ليس إعفاء الدخل العقاري عند 60 000 درهم. عتبة الإعفاء من الحجز في المنبع على الكراء المدفوع لمالك شخص ذاتي تنتقل من 40 000 إلى 60 000 درهم في السنة. والقراءات التي تسمي المادة تشير إلى المادة 160 مكرر. والدخول العقارية تبقى مفروضة بجدول الضريبة على الدخل. فشطر 0% إلى غاية 60 000 درهم يسري إذن على الدخل الصافي المفروض الإجمالي، لا على كراء معزول يُعامل كغلاف معفى. وكراء سنوي من 100 000 درهم ليس، بهذا الرقم وحده، دخلاً معفى: التخفيض الجزافي 40% هو الحق الجاري، ولم يُؤكد كجديد لسنة 2027 في المصادر المقروءة، وهو لا يعمل على كل حال إلا إذا لم تكن هناك دخول أخرى. وهذه الصفحة لا تعرضه كقاعدة لسنة 2027.'
          ),
          t(
            'La note d’[Upsilon](https://www.upsilon-consulting.com/documents/loi-de-finances-2027-mesures-fiscales-upsilon-consulting.pdf) est la source principale de cette distinction. Le guide des [revenus fonciers](guides/revenus-fonciers-ir-maroc) décrit le régime déjà publié. Il faut le relire avec la réserve de publication de la loi de 2027, sans transformer le seuil de retenue en exonération du loyer.',
            'The [Upsilon](https://www.upsilon-consulting.com/documents/loi-de-finances-2027-mesures-fiscales-upsilon-consulting.pdf) note is the main source of this distinction. The guide to [property income](guides/revenus-fonciers-ir-maroc) describes the regime already published. It has to be read again with the publication reserve on the 2027 statute, without turning the withholding threshold into an exemption of the rent.',
            'ومذكرة [أبسيلون](https://www.upsilon-consulting.com/documents/loi-de-finances-2027-mesures-fiscales-upsilon-consulting.pdf) هي المصدر الرئيسي لهذا التمييز. ودليل [الدخول العقارية](guides/revenus-fonciers-ir-maroc) يصف النظام المنشور. ويجب إعادة قراءته مع تحفظ النشر على قانون 2027، دون تحويل عتبة الحجز إلى إعفاء للكراء.'
          )
        ]
      },
      {
        heading:t('Cession d’immeubles : 200 000 DH de valeur totale dans l’année', 'Property transfers: 200,000 DH of total value in the year', 'تفويت العقارات: 200 000 درهم قيمة إجمالية في السنة'),
        paragraphs:[
          t(
            'Le profit foncier est exonéré lorsque la valeur totale des cessions d’immeubles de l’année n’excède pas 200 000 DH, au lieu de 140 000 DH. Le seuil porte sur le total des cessions de l’année, pas sur un bien lu isolément si d’autres ventes de la même année font dépasser le plafond. Les sources qui citent l’article visent l’article 63-II-A, pour les cessions à compter du 1er janvier 2027. Upsilon et Médias24 convergent sur ces deux montants. Le guide du [profit de cession](guides/profit-foncier-cession-immobiliere-maroc) reste celui du régime déjà publié.',
            'The property gain is exempt when the total value of the year’s property transfers does not exceed 200,000 DH, instead of 140,000 DH. The threshold is the total of the year’s transfers, not one property read on its own if other sales in the same year push the total over the cap. The sources that name the article point to article 63-II-A, for transfers from 1 January 2027. Upsilon and Médias24 agree on these two amounts. The guide to the [transfer gain](guides/profit-foncier-cession-immobiliere-maroc) remains the one for the regime already published.',
            'يُعفى الربح العقاري حين لا تتجاوز القيمة الإجمالية لتفويتات العقارات في السنة 200 000 درهم، بدل 140 000 درهم. والعتبة تخص مجموع تفويتات السنة، لا عقاراً يُقرأ وحده إذا كانت بيوع أخرى في السنة نفسها تتجاوز السقف. والمصادر التي تسمي المادة تشير إلى المادة 63-II-A، للتفويتات ابتداءً من 1 يناير 2027. وتتفق أبسيلون وميديا 24 على هذين المبلغين. ودليل [ربح التفويت](guides/profit-foncier-cession-immobiliere-maroc) يبقى دليل النظام المنشور.'
          )
        ]
      },
      {
        heading:t('Vignette : seulement les véhicules de plus de dix ans', 'Road tax: only vehicles more than ten years old', 'الفييت: العربات التي يزيد عمرها على عشر سنوات فقط'),
        paragraphs:[
          t(
            'La mesure ne concerne que les véhicules de plus de dix ans. Elle dispense de la taxe spéciale annuelle sur les véhicules exigible pour les années antérieures à 2026, et elle annule d’office les majorations et les pénalités correspondantes. La condition est le paiement spontané de la taxe de la dernière année exigible, entre le 1er janvier et le 31 décembre 2027. C’est une mesure ponctuelle : la vignette reste due pour la suite. Elle a été adoptée par amendement à la Chambre des conseillers. Les lectures qui citent l’article visent l’article 7 ter de la loi de finances. [Médias24](https://medias24.com/2026/12/08/vignette-automobile-une-amnistie-pour-les-vehicules-de-plus-de-10-ans-1800074/) et [Libération](https://libe.ma/amnistie-fiscale-sur-les-arrieres-de-la-vignette-pour-les-vehicules-de-plus-de-10-ans/) décrivent ce périmètre. Un véhicule de moins de dix ans n’entre pas dans cette dispense.',
            'The measure covers only vehicles more than ten years old. It dispenses with the special annual vehicle tax due for years before 2026, and it cancels the related surcharges and penalties as of right. The condition is spontaneous payment of the tax for the latest year due, between 1 January and 31 December 2027. It is a one-off measure: the road tax remains due afterwards. It was adopted by amendment in the House of Councillors. The readings that name the article point to article 7 ter of the finance law. [Médias24](https://medias24.com/2026/12/08/vignette-automobile-une-amnistie-pour-les-vehicules-de-plus-de-10-ans-1800074/) and [Libération](https://libe.ma/amnistie-fiscale-sur-les-arrieres-de-la-vignette-pour-les-vehicules-de-plus-de-10-ans/) describe this scope. A vehicle less than ten years old does not enter this dispense.',
            'لا يخص التدبير إلا العربات التي يزيد عمرها على عشر سنوات. وهو يعفي من الضريبة السنوية الخاصة على العربات المستحقة عن السنوات السابقة لسنة 2026، ويلغي تلقائياً الزيادات والذعائر المرتبطة. والشرط هو الأداء التلقائي لضريبة آخر سنة مستحقة، بين 1 يناير و31 ديسمبر 2027. وهو تدبير ظرفي: تبقى الضريبة مستحقة بعد ذلك. واعتُمد بتعديل في مجلس المستشارين. والقراءات التي تسمي المادة تشير إلى المادة 7 المكررة ثلاثاً من قانون المالية. ويصف [ميديا 24](https://medias24.com/2026/12/08/vignette-automobile-une-amnistie-pour-les-vehicules-de-plus-de-10-ans-1800074/) و[ليبراسيون](https://libe.ma/amnistie-fiscale-sur-les-arrieres-de-la-vignette-pour-les-vehicules-de-plus-de-10-ans/) هذا النطاق. وعربة عمرها أقل من عشر سنوات لا تدخل في هذا الإعفاء.'
          )
        ]
      },
      {
        heading:t('Première identification : 2027 et 2028, sans poursuite sur le passé', 'First identification: 2027 and 2028, with no pursuit of the past', 'التعريف الأول: 2027 و2028، دون متابعة على الماضي'),
        paragraphs:[
          t(
            'La mesure est rétablie pour 2027 et 2028. Elle vise les personnes du secteur informel qui s’identifient pour la première fois auprès de l’administration fiscale, par une inscription au rôle de la taxe professionnelle. Elles ne sont pas poursuivies pour les années antérieures, et elles ne sont imposées que sur les revenus à compter de la date d’identification. Le taux de 5 % ne porte pas sur ces revenus. C’est un autre dispositif, limité aux liquidités, décrit dans la section suivante. [Médias24](https://medias24.com/2026/12/08/toutes-les-mesures-fiscales-de-la-loi-de-finances-2027-dans-le-detail-1800286/) sépare les deux. Une personne déjà inscrite au rôle ne se place pas dans cette identification. Le guide de la [taxe professionnelle](guides/taxe-professionnelle-au-maroc) décrit le rôle déjà publié. Le cabinet n’inscrit personne à la place de l’administration.',
            'The measure is brought back for 2027 and 2028. It covers people in the informal sector who identify themselves for the first time with the tax administration, by registration on the professional-tax roll. They are not pursued for earlier years, and they are taxed only on income from the date of identification. The 5% rate does not apply to that income. That is another scheme, limited to cash, described in the next section. [Médias24](https://medias24.com/2026/12/08/toutes-les-mesures-fiscales-de-la-loi-de-finances-2027-dans-le-detail-1800286/) separates the two. A person already on the roll does not step into this identification. The guide to the [professional tax](guides/taxe-professionnelle-au-maroc) describes the roll already published. The firm does not register anyone in place of the administration.',
            'يُعاد التدبير لسنتي 2027 و2028. وهو يخص أشخاص القطاع غير المهيكل الذين يعرّفون أنفسهم لأول مرة لدى الإدارة الضريبية، بالتسجيل في جدول الرسم المهني. ولا يُتابَعون عن السنوات السابقة، ولا يُفرضون إلا على الدخول ابتداءً من تاريخ التعريف. وسعر 5% لا يقع على هذه الدخول. إنه جهاز آخر، مقصور على السيولة، موصوف في القسم التالي. ويفصل [ميديا 24](https://medias24.com/2026/12/08/toutes-les-mesures-fiscales-de-la-loi-de-finances-2027-dans-le-detail-1800286/) بين الاثنين. والشخص المسجل أصلاً في الجدول لا يدخل في هذا التعريف. ودليل [الرسم المهني](guides/taxe-professionnelle-au-maroc) يصف الجدول المنشور. والمكتب لا يسجل أحداً بدل الإدارة.'
          )
        ]
      },
      {
        heading:t('Liquidités de l’activité : 5 % pour la première identification seulement', 'Cash from the activity: 5% for first identification only', 'سيولة النشاط: 5% للتعريف الأول فقط'),
        paragraphs:[
          t(
            'Le prélèvement de 5 % n’est pas ouvert à tout le monde, et il ne porte pas sur les revenus. Il est réservé aux personnes qui s’identifient pour la première fois auprès de l’administration fiscale. Les liquidités doivent provenir de leur activité professionnelle exercée avant cette identification. Le dépôt se fait auprès d’un établissement de crédit, avec une déclaration sur le modèle de l’administration. La banque prélève un impôt sur le revenu libératoire de 5 %. Les sommes ne sont pas prises en compte dans l’examen de l’ensemble de la situation fiscale. Les lectures qui citent l’article visent l’article 216. La période va du 1er janvier 2027 au 31 décembre 2028. [Le360](https://fr.le360.ma/economie/plf-2027-la-chambre-des-conseillers-rebat-les-cartes-voici-les-principaux-amendements-adoptes-en_YOA7WZSTMZDSTM4NNTPHRLAG44/) et [LODJ](https://www.lodj.ma/Loi-de-finances-2027-elargir-l-assiette-fiscale-moderniser-l-economie-et-renforcer-le-civisme-fiscal_a196225.html) décrivent ce cadre. Ce n’est pas une immunité générale contre tout contrôle, et ce n’est pas une invitation à garder des sommes hors circuit. C’est une régularisation légale, dans des conditions étroites. La [loi de finances 2026](guides/loi-de-finances-2026-au-maroc) est une autre année.',
            'The 5% levy is not open to everyone, and it does not apply to income. It is reserved for people who identify themselves for the first time with the tax administration. The cash must come from their professional activity carried on before that identification. The deposit is made at a credit institution, with a declaration on the administration’s form. The bank withholds a final income tax of 5%. The sums are not taken into account in the review of the whole tax position. The readings that name the article point to article 216. The period runs from 1 January 2027 to 31 December 2028. [Le360](https://fr.le360.ma/economie/plf-2027-la-chambre-des-conseillers-rebat-les-cartes-voici-les-principaux-amendements-adoptes-en_YOA7WZSTMZDSTM4NNTPHRLAG44/) and [LODJ](https://www.lodj.ma/Loi-de-finances-2027-elargir-l-assiette-fiscale-moderniser-l-economie-et-renforcer-le-civisme-fiscal_a196225.html) describe this frame. It is not a general immunity from every audit, and it is not an invitation to keep sums outside the banking circuit. It is a legal regularization, on narrow conditions. The [2026 Finance Law](guides/loi-de-finances-2026-au-maroc) is another year.',
            'اقتطاع 5% ليس مفتوحاً للجميع، ولا يقع على الدخول. وهو مقصور على الأشخاص الذين يعرّفون أنفسهم لأول مرة لدى الإدارة الضريبية. ويجب أن تكون السيولة ناتجة عن نشاطهم المهني المزاول قبل هذا التعريف. والإيداع يتم لدى مؤسسة ائتمان، مع تصريح وفق نموذج الإدارة. ويقتطع البنك ضريبة على الدخل محررة بنسبة 5%. ولا تُحتسب المبالغ في فحص مجموع الوضعية الجبائية. والقراءات التي تسمي المادة تشير إلى المادة 216. والفترة من 1 يناير 2027 إلى 31 ديسمبر 2028. ويصف [لوماتان 360](https://fr.le360.ma/economie/plf-2027-la-chambre-des-conseillers-rebat-les-cartes-voici-les-principaux-amendements-adoptes-en_YOA7WZSTMZDSTM4NNTPHRLAG44/) و[LODJ](https://www.lodj.ma/Loi-de-finances-2027-elargir-l-assiette-fiscale-moderniser-l-economie-et-renforcer-le-civisme-fiscal_a196225.html) هذا الإطار. وهذه ليست حصانة عامة ضد كل مراقبة، وليست دعوة إلى إبقاء مبالغ خارج الدائرة البنكية. إنها تسوية قانونية، بشروط ضيقة. و[قانون المالية 2026](guides/loi-de-finances-2026-au-maroc) سنة أخرى.'
          )
        ]
      },
      {
        heading:t('Actes prescrits : le tarif du jour, sans pénalité', 'Time-barred deeds: the rate of the day, with no penalty', 'العقود المتقادمة: تعريفة اليوم، دون ذعيرة'),
        paragraphs:[
          t(
            'Pour les actes dont les droits d’enregistrement sont prescrits, soit plus de dix ans, les parties peuvent demander l’enregistrement. Les droits se paient au tarif applicable le jour de la formalité, et non au tarif d’origine. Il n’y a ni pénalité ni majoration de retard. Les lectures qui citent les articles visent les articles 184 et 208. Les délais de paiement sont de 30 jours ou de 3 mois à compter de la demande. L’effet est prévu au 1er janvier 2027. Upsilon et Médias24 présentent cela comme une clarification, pas comme un effacement au sens large. Le guide du [délai de prescription fiscale](guides/delai-prescription-fiscale-maroc-2026) décrit un autre délai, celui du contrôle, et non cette formalité d’enregistrement.',
            'For deeds whose registration duties are time-barred, meaning more than ten years, the parties may request registration. The duties are paid at the rate applicable on the day of the formality, not at the original rate. There is neither a penalty nor a late surcharge. The readings that name the articles point to articles 184 and 208. The payment periods are 30 days or 3 months from the request. The effect is written for 1 January 2027. Upsilon and Médias24 present this as a clarification, not as a broad wiping of the slate. The guide to the [tax limitation period](guides/delai-prescription-fiscale-maroc-2026) describes another period, that of an audit, and not this registration formality.',
            'بالنسبة إلى العقود التي تقادمت واجبات تسجيلها، أي أكثر من عشر سنوات، يمكن للأطراف طلب التسجيل. وتؤدى الواجبات بالتعريفة المنطبقة يوم الإجراء، لا بالتعريفة الأصلية. ولا تكون هناك ذعيرة ولا زيادة تأخير. والقراءات التي تسمي المواد تشير إلى المادتين 184 و208. وآجال الأداء 30 يوماً أو 3 أشهر من تاريخ الطلب. والأثر مكتوب في 1 يناير 2027. وتعرض أبسيلون وميديا 24 ذلك كتوضيح، لا كمحو بالمعنى الواسع. ودليل [أجل التقادم الجبائي](guides/delai-prescription-fiscale-maroc-2026) يصف أجلاً آخر، هو أجل المراقبة، لا هذه المسطرة التسجيلية.'
          )
        ]
      },
      {
        heading:t('Terres soulalyates : partage et attribution, hors périmètre irrigué', 'Soulalyate land: division and allocation, outside irrigated areas', 'الأراضي السلالية: القسمة والتمليك، خارج المدار المسقي'),
        paragraphs:[
          t(
            'L’exonération vise le morcellement ou le partage des terres agricoles des collectivités soulalyates, et leur attribution en propriété aux membres et ayants droit. Les terres doivent être situées hors périmètres irrigués et hors documents d’urbanisme, selon la loi 62-17. Les lectures qui citent l’article visent l’article 129-III-22°. Les actes concernés sont ceux enregistrés à compter du 1er janvier 2027. La note d’[Upsilon](https://www.upsilon-consulting.com/documents/loi-de-finances-2027-mesures-fiscales-upsilon-consulting.pdf) et [LesEco](https://leseco.ma/business/plf-2027-les-derniers-arbitrages-des-conseillers.html) retiennent ces conditions.',
            'The exemption covers the subdivision or division of agricultural land of soulalyate communities, and its allocation as property to the members and right-holders. The land must lie outside irrigated perimeters and outside planning documents, under Law 62-17. The readings that name the article point to article 129-III-22°. The deeds concerned are those registered from 1 January 2027. The [Upsilon](https://www.upsilon-consulting.com/documents/loi-de-finances-2027-mesures-fiscales-upsilon-consulting.pdf) note and [LesEco](https://leseco.ma/business/plf-2027-les-derniers-arbitrages-des-conseillers.html) keep these conditions.',
            'يشمل الإعفاء تجزئة أو قسمة الأراضي الفلاحية للجماعات السلالية، وتمليكها للأعضاء وذوي الحقوق. ويجب أن تقع الأراضي خارج المدارات المسقية وخارج وثائق التعمير، وفق القانون 62.17. والقراءات التي تسمي المادة تشير إلى المادة 129-III-22°. والعقود المقصودة هي المسجلة ابتداءً من 1 يناير 2027. وتُبقي مذكرة [أبسيلون](https://www.upsilon-consulting.com/documents/loi-de-finances-2027-mesures-fiscales-upsilon-consulting.pdf) و[LesEco](https://leseco.ma/business/plf-2027-les-derniers-arbitrages-des-conseillers.html) على هذه الشروط.'
          )
        ]
      },
      {
        heading:t('Chèques impayés : 1,5 % sur les amendes, le montant reste dû', 'Unpaid cheques: 1.5% on the fines, the amount stays due', 'الشيكات غير المؤداة: 1,5% على الغرامات، والمبلغ يبقى مستحقاً'),
        paragraphs:[
          t(
            'La contribution libère des amendes, pas de la dette du chèque. Elle est de 1,5 % du montant des chèques impayés, plafonnée à 10 000 DH pour les personnes physiques et à 50 000 DH pour les personnes morales, quel que soit le nombre d’incidents. Elle vise les chèques présentés au paiement jusqu’au 31 décembre 2026 et non régularisés. Le paiement se fait en une seule fois pendant 2027. La personne peut choisir la régularisation de droit commun si elle est plus avantageuse. Le montant du chèque reste dû. Le principe n’est pas nouveau : le même mécanisme figurait dans la loi de finances 2024. [Le360](https://fr.le360.ma/economie/cheques-impayes-une-nouvelle-amnistie-assortie-dune-contribution-liberatoire-de-15_VZK62OZRHVGBVEMORUSFEP2BY4/) décrit l’amendement retenu pour 2027. Le guide du [chèque](guides/cheque-maroc) reste la page du régime déjà publié.',
            'The contribution clears the fines, not the debt on the cheque. It is 1.5% of the amount of the unpaid cheques, capped at 10,000 DH for natural persons and 50,000 DH for legal persons, whatever the number of incidents. It covers cheques presented for payment up to 31 December 2026 and not regularized. Payment is made in a single sum during 2027. The person may choose regularization under ordinary law if that is more advantageous. The amount of the cheque stays due. The principle is not new: the same mechanism was in the 2024 Finance Law. [Le360](https://fr.le360.ma/economie/cheques-impayes-une-nouvelle-amnistie-assortie-dune-contribution-liberatoire-de-15_VZK62OZRHVGBVEMORUSFEP2BY4/) describes the amendment kept for 2027. The guide to the [cheque](guides/cheque-maroc) remains the page for the regime already published.',
            'المساهمة تحرر من الغرامات، لا من دين الشيك. وهي 1,5% من مبلغ الشيكات غير المؤداة، بسقف 10 000 درهم للأشخاص الذاتيين و50 000 درهم للأشخاص الاعتباريين، أياً كان عدد العوارض. وهي تخص الشيكات المقدمة للأداء إلى غاية 31 ديسمبر 2026 وغير المسواة. والأداء يتم دفعة واحدة خلال 2027. ويمكن للشخص اختيار التسوية وفق القانون العادي إذا كانت أفيد. ومبلغ الشيك يبقى مستحقاً. والمبدأ ليس جديداً: الآلية نفسها كانت في قانون المالية 2024. ويصف [لوماتان 360](https://fr.le360.ma/economie/cheques-impayes-une-nouvelle-amnistie-assortie-dune-contribution-liberatoire-de-15_VZK62OZRHVGBVEMORUSFEP2BY4/) التعديل المبقى لسنة 2027. ودليل [الشيك](guides/cheque-maroc) يبقى صفحة النظام المنشور.'
          )
        ]
      },
      {
        heading:t('Ce qu’il faut retenir', 'What to keep in mind', 'ما ينبغي الاحتفاظ به'),
        paragraphs:[
          t(
            'Le texte est voté, publication au BO attendue. Chaque ligne du tableau ci-dessous tombe si sa condition n’est pas remplie. Les estimations du ministre ne remplacent pas le barème. Le seuil des loyers ne remplace pas l’impôt sur le revenu foncier. La vignette ne concerne pas toutes les voitures. Le taux de 5 % ne concerne pas tous les revenus, ni toutes les personnes. Felexia Conseils, cabinet de conseil juridique, fiscal et social à Marrakech, expérience depuis 2013, peut relire un dossier à la lumière de ces conditions. Téléphone/WhatsApp : [06 61 40 03 52](https://wa.me/212661400352). La [déclaration annuelle de revenu](guides/declaration-annuelle-ir-maroc) et le [contact du cabinet](contact) sont les deux portes d’entrée pour la suite.',
            'The text is voted, and publication in the Official Gazette is expected. Each row in the table below falls away if its condition is not met. The minister’s estimates do not replace the scale. The rent threshold does not replace the tax on property income. The road-tax measure does not cover every car. The 5% rate does not cover every income, or every person. Felexia Conseils, a legal, tax and social advisory firm in Marrakech, with experience since 2013, can read a file again in the light of these conditions. Phone/WhatsApp: [06 61 40 03 52](https://wa.me/212661400352). The [annual income return](guides/declaration-annuelle-ir-maroc) and the [firm’s contact page](contact) are the two ways in for what comes next.',
            'النص مصوَّت عليه، والنشر في الجريدة الرسمية منتظر. وكل سطر في الجدول أدناه يسقط إذا لم يُستوفَ شرطه. وتقديرات الوزير لا تحل محل الجدول. وعتبة الكراء لا تحل محل الضريبة على الدخل العقاري. وتدبير الفييت لا يشمل كل السيارات. وسعر 5% لا يشمل كل الدخول ولا كل الأشخاص. وFelexia Conseils، مكتب استشارة قانونية وجبائية واجتماعية بمراكش، خبرة منذ 2013، يمكنه إعادة قراءة ملف على ضوء هذه الشروط. الهاتف/واتساب: [06 61 40 03 52](https://wa.me/212661400352). و[التصريح السنوي بالدخل](guides/declaration-annuelle-ir-maroc) و[صفحة الاتصال بالمكتب](contact) هما المدخلان لما يلي.'
          )
        ],
        table:table(
          ['Les limites à ne pas perdre', 'The limits not to lose', 'الحدود التي لا تُفقد'],
          [['Mesure', 'Ce que le texte voté change', 'La condition'], ['Measure', 'What the voted text changes', 'The condition'], ['التدبير', 'ما يغيره النص المصوت عليه', 'الشرط']],
          [
            row(['Impôt sur le revenu', '0 % jusqu’à 60 000 DH de revenu net imposable', 'Pas le salaire brut ; barème 2027 ; taux maximal visé à 30 % en 2031'], ['Income tax', '0% up to 60,000 DH of net taxable income', 'Not gross salary; 2027 scale; top rate aimed at 30% in 2031'], ['الضريبة على الدخل', '0% إلى غاية 60 000 درهم من الدخل الصافي المفروض', 'ليس الأجر الخام؛ جدول 2027؛ سعر أقصى مستهدف 30% في 2031']),
            row(['Charges de famille', '700 DH par personne, plafond 4 200 DH', 'Six personnes ; le mouvement de 2027 est 600 vers 700'], ['Family relief', '700 DH per person, cap 4,200 DH', 'Six people; the 2027 movement is 600 to 700'], ['التكاليف العائلية', '700 درهم عن كل شخص، سقف 4 200 درهم', 'ستة أشخاص؛ حركة 2027 من 600 إلى 700']),
            row(['Loyers', 'Dispense de retenue à 60 000 DH par an', 'Le revenu foncier reste au barème'], ['Rents', 'Withholding dispensed at 60,000 DH a year', 'Property income stays on the scale'], ['الكراء', 'إعفاء من الحجز عند 60 000 درهم في السنة', 'الدخل العقاري يبقى في الجدول']),
            row(['Cessions d’immeubles', 'Profit exonéré si le total de l’année ne dépasse pas 200 000 DH', 'Valeur totale des cessions de l’année, à compter du 1er janvier 2027'], ['Property transfers', 'Gain exempt if the year’s total does not exceed 200,000 DH', 'Total value of the year’s transfers, from 1 January 2027'], ['تفويتات العقارات', 'ربح معفى إذا لم يتجاوز مجموع السنة 200 000 درهم', 'القيمة الإجمالية لتفويتات السنة، ابتداءً من 1 يناير 2027']),
            row(['Vignette', 'Arriérés d’avant 2026 et pénalités annulés', 'Véhicules de plus de dix ans, et paiement de la dernière année en 2027'], ['Road tax', 'Arrears from before 2026 and penalties cancelled', 'Vehicles more than ten years old, and payment of the latest year in 2027'], ['الفييت', 'متأخرات ما قبل 2026 والذعائر تُلغى', 'عربات عمرها أكثر من عشر سنوات، وأداء آخر سنة في 2027']),
            row(['Identification', 'Pas de poursuite sur les années antérieures', 'Première inscription au rôle de la taxe professionnelle, en 2027 et 2028'], ['Identification', 'No pursuit of earlier years', 'First registration on the professional-tax roll, in 2027 and 2028'], ['التعريف', 'لا متابعة على السنوات السابقة', 'أول تسجيل في جدول الرسم المهني، في 2027 و2028']),
            row(['Liquidités', 'Impôt sur le revenu libératoire de 5 %', 'Même public, liquidités de l’activité antérieure, dépôt bancaire, article 216'], ['Cash', 'Final income tax of 5%', 'The same people, cash from the earlier activity, a bank deposit, article 216'], ['السيولة', 'ضريبة على الدخل محررة 5%', 'نفس الأشخاص، سيولة النشاط السابق، إيداع بنكي، المادة 216']),
            row(['Actes de plus de dix ans', 'Enregistrement sans pénalité', 'Tarif du jour de la formalité, pas le tarif d’origine'], ['Deeds more than ten years old', 'Registration with no penalty', 'Rate of the day of the formality, not the original rate'], ['عقود أكثر من عشر سنوات', 'تسجيل دون ذعيرة', 'تعريفة يوم الإجراء، لا التعريفة الأصلية']),
            row(['Terres soulalyates', 'Partage et attribution exonérés de droits', 'Hors périmètre irrigué et hors document d’urbanisme, loi 62-17'], ['Soulalyate land', 'Division and allocation exempt from duties', 'Outside an irrigated perimeter and outside a planning document, Law 62-17'], ['الأراضي السلالية', 'القسمة والتمليك معفيان من الواجبات', 'خارج مدار مسقي وخارج وثيقة تعمير، القانون 62.17']),
            row(['Chèques impayés', '1,5 % plafonné à 10 000 ou 50 000 DH', 'Amendes seulement ; le montant du chèque reste dû ; présentation jusqu’au 31 décembre 2026'], ['Unpaid cheques', '1.5% capped at 10,000 or 50,000 DH', 'Fines only; the cheque amount stays due; presentation up to 31 December 2026'], ['الشيكات غير المؤداة', '1,5% بسقف 10 000 أو 50 000 درهم', 'الغرامات فقط؛ مبلغ الشيك يبقى مستحقاً؛ التقديم إلى غاية 31 ديسمبر 2026'])
          ]
        )
      }
    ],
    faqs:[
      {
        q:t('La loi de finances 2027 est-elle déjà publiée au Bulletin officiel ?', 'Is the 2027 Finance Law already published in the Official Gazette?', 'هل نُشر قانون المالية 2027 في الجريدة الرسمية؟'),
        a:t('Non, à la lecture du 15 décembre 2026. Elle est votée définitivement le 7 décembre 2026. La publication au Bulletin officiel est attendue. Les mesures sont prévues pour compter du 1er janvier 2027, sous réserve de cette publication.', 'No, on the reading of 15 December 2026. It was voted definitively on 7 December 2026. Publication in the Official Gazette is expected. The measures are written to run from 1 January 2027, subject to that publication.', 'لا، في قراءة 15 ديسمبر 2026. صُوّت عليها نهائياً في 7 ديسمبر 2026. والنشر في الجريدة الرسمية منتظر. والتدابير مكتوبة لتسري ابتداءً من 1 يناير 2027، رهناً بهذا النشر.')
      },
      {
        q:t('Un salaire brut de 60 000 DH est-il exonéré ?', 'Is a gross salary of 60,000 DH exempt?', 'هل أجر خام من 60 000 درهم معفى؟'),
        a:t('Non. Les 60 000 DH visent le revenu net imposable annuel, pas le salaire brut. Les salaires nets inférieurs à 10 000 DH par mois, les 87 % de contribuables et le gain d’environ 500 DH sont des estimations du ministre, pas le texte voté.', 'No. The 60,000 DH is annual net taxable income, not gross salary. Net salaries below 10,000 DH a month, the 87% of taxpayers and the gain of about 500 DH are the minister’s estimates, not the voted text.', 'لا. الـ60 000 درهم تخص الدخل الصافي السنوي المفروض، لا الأجر الخام. والأجور الصافية التي تقل عن 10 000 درهم في الشهر، و87% من الملزمين، وربح يقارب 500 درهم، تقديرات الوزير، لا النص المصوت عليه.')
      },
      {
        q:t('Un loyer de 60 000 DH est-il exonéré d’impôt ?', 'Is a rent of 60,000 DH exempt from tax?', 'هل كراء من 60 000 درهم معفى من الضريبة؟'),
        a:t('Non. Seul le seuil de dispense de la retenue à la source passe à 60 000 DH par an. Le revenu foncier reste imposé au barème. Un loyer de 100 000 DH n’est pas, par ce chiffre, un revenu exonéré.', 'No. Only the threshold for dispensing with withholding rises to 60,000 DH a year. Property income stays taxed on the scale. A rent of 100,000 DH is not, by that figure, exempt income.', 'لا. عتبة الإعفاء من الحجز في المنبع وحدها تنتقل إلى 60 000 درهم في السنة. والدخل العقاري يبقى مفروضاً بالجدول. وكراء من 100 000 درهم ليس، بهذا الرقم، دخلاً معفى.')
      },
      {
        q:t('Qui peut déposer des liquidités au taux de 5 % ?', 'Who can deposit cash at the 5% rate?', 'من يمكنه إيداع سيولة بسعر 5%؟'),
        a:t('Seules les personnes qui s’identifient pour la première fois, pour des liquidités provenant de leur activité professionnelle antérieure, déposées en banque entre le 1er janvier 2027 et le 31 décembre 2028. Le taux ne porte pas sur les revenus. Ce n’est pas une immunité générale.', 'Only people who identify themselves for the first time, for cash coming from their earlier professional activity, deposited at a bank between 1 January 2027 and 31 December 2028. The rate does not apply to income. It is not a general immunity.', 'فقط الأشخاص الذين يعرّفون أنفسهم لأول مرة، عن سيولة ناتجة عن نشاطهم المهني السابق، تودع في البنك بين 1 يناير 2027 و31 ديسمبر 2028. والسعر لا يقع على الدخول. وهذه ليست حصانة عامة.')
      },
      {
        q:t('La vignette est-elle annulée pour toutes les voitures ?', 'Is the road tax cancelled for every car?', 'هل تُلغى الضريبة السنوية لكل السيارات؟'),
        a:t('Non. La dispense vise les véhicules de plus de dix ans, pour les années antérieures à 2026, si la taxe de la dernière année exigible est payée spontanément en 2027. La vignette reste due ensuite.', 'No. The dispense covers vehicles more than ten years old, for years before 2026, if the tax for the latest year due is paid spontaneously in 2027. The road tax remains due afterwards.', 'لا. الإعفاء يخص العربات التي يزيد عمرها على عشر سنوات، عن السنوات السابقة لسنة 2026، إذا أُديت تلقائياً ضريبة آخر سنة مستحقة في 2027. وتبقى الضريبة مستحقة بعد ذلك.')
      },
      {
        q:t('S’agit-il d’un effacement général des impôts ?', 'Is this a general wiping of taxes?', 'هل هذا محو عام للضرائب؟'),
        a:t('Non. Chaque dispositif a son public, sa période et sa formalité. L’identification et les liquidités sont réservées à la première inscription. Les actes anciens se paient au tarif du jour. Le montant d’un chèque impayé reste dû.', 'No. Each scheme has its own people, its period and its formality. Identification and cash are reserved for the first registration. Old deeds are paid at the rate of the day. The amount of an unpaid cheque stays due.', 'لا. لكل جهاز أشخاصه وفترته ومسطرته. والتعريف والسيولة مقصوران على أول تسجيل. والعقود القديمة تؤدى بتعريفة اليوم. ومبلغ الشيك غير المؤدى يبقى مستحقاً.')
      }
    ],
    links:[
      link('guides/loi-de-finances-2027-maroc-reformes-majeures', 'Les autres réformes de la loi de finances 2027', 'The other reforms in the 2027 Finance Law', 'الإصلاحات الأخرى في قانون المالية 2027'),
      link('guides/loi-de-finances-2026-au-maroc', 'La loi de finances 2026', 'The 2026 Finance Law', 'قانون المالية 2026'),
      link('guides/ir-salarial-bareme-2026-maroc', 'Le barème salarial déjà publié', 'The salary scale already published', 'جدول الأجور المنشور'),
      link('guides/revenus-fonciers-ir-maroc', 'Les revenus fonciers', 'Property income', 'الدخول العقارية'),
      link('guides/profit-foncier-cession-immobiliere-maroc', 'Le profit de cession immobilière', 'The property-transfer gain', 'ربح التفويت العقاري'),
      link('guides/taxe-professionnelle-au-maroc', 'La taxe professionnelle', 'The professional tax', 'الرسم المهني'),
      link('guides/cheque-maroc', 'Le chèque au Maroc', 'The cheque in Morocco', 'الشيك في المغرب'),
      link('guides/delai-prescription-fiscale-maroc-2026', 'Le délai de prescription fiscale', 'The tax limitation period', 'أجل التقادم الجبائي'),
      link('guides/declaration-annuelle-ir-maroc', 'La déclaration annuelle de revenu', 'The annual income return', 'التصريح السنوي بالدخل'),
      link('contact', 'Écrire au cabinet', 'Write to the firm', 'راسلوا المكتب')
    ],
    sources
  }
];
