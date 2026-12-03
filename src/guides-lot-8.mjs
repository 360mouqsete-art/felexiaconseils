const t = (fr, en, ar) => ({fr, en, ar});
const link = (path, fr, en, ar) => ({path, label:t(fr, en, ar)});
const src = (fr, en, ar, href) => ({name:t(fr, en, ar), href});

const cgi = 'https://www.tax.gov.ma/wps/wcm/connect/08712531-1e81-4e28-a38b-2bd9edf8e09e/CGI+2026+FR.pdf?MOD=AJPERES';
const note = 'https://www.tax.gov.ma/wps/wcm/connect/87da4bb1-e05b-4a4f-82f4-7741888b5527/NOTE+SYNTHETIQUE+DES+MESURES+FISCALES+DE+LA+LOI+DE+FINANCES+N%C2%B0+50-25+POUR+L%E2%80%99ANNEE+BUDGETAIRE+2026.VF.pdf?MOD=AJPERES';

const sources = [
  src(
    'Direction générale des impôts, Code général des impôts, édition 2026, livre III, titre premier, articles 249 à 258, et article 129',
    'General Tax Directorate, General Tax Code, 2026 edition, Book III, Title I, articles 249 to 258, and article 129',
    'المديرية العامة للضرائب، المدونة العامة للضرائب، طبعة 2026، الكتاب الثالث، الباب الأول، المواد 249 إلى 258، والمادة 129',
    cgi
  ),
  src(
    'Direction générale des impôts, page « Droits de timbre »',
    'General Tax Directorate, “Stamp duty” page',
    'المديرية العامة للضرائب، صفحة «واجبات التمبر»',
    'https://www.tax.gov.ma/wps/portal/DGI/Vos-impots-procedures/Droits-de-timbre'
  ),
  src(
    'Direction générale des impôts, page des éditions du Code général des impôts, édition 2026 indiquée au 30 décembre 2025',
    'General Tax Directorate, page of the General Tax Code editions, 2026 edition listed on 30 December 2025',
    'المديرية العامة للضرائب، صفحة طبعات المدونة العامة للضرائب، طبعة 2026 المؤشرة في 30 ديسمبر 2025',
    'https://www.tax.gov.ma/wps/portal/DGI/Documentation-fiscale/Arretes'
  ),
  src(
    'Direction générale des impôts, note synthétique des mesures fiscales de la loi de finances n° 50-25 pour l’année budgétaire 2026',
    'General Tax Directorate, summary note of the tax measures in Finance Law 50-25 for budget year 2026',
    'المديرية العامة للضرائب، مذكرة تركيبية لتدابير قانون المالية رقم 50.25 للسنة المالية 2026',
    note
  ),
  src(
    'Ministère de l’Économie et des Finances, page « Vos impôts en bref », rubrique des droits de timbre',
    'Ministry of Economy and Finance, “Your taxes in brief” page, stamp-duty section',
    'وزارة الاقتصاد والمالية، صفحة «ضرائبكم بإيجاز»، باب واجبات التمبر',
    'https://www.finances.gov.ma/fr/vous-orientez/Pages/Vos-impots-en-bref.aspx'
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

export const lot8 = [
  {
    slug:'droits-de-timbre-maroc-2026',
    category:t('Fiscalité', 'Tax', 'الضريبة'),
    fiscal:true,
    modifiedOn:'2026-12-02',
    updated:t(
      'Dernière mise à jour : 2 décembre 2026. Les textes et les portails peuvent changer. Relisez la source officielle avant de décider.',
      'Last updated: 2 December 2026. Statutes and portals can change. Read the official source again before you decide.',
      'آخر تحيين: 2 ديسمبر 2026. قد تتغير النصوص والبوابات. أعيدوا قراءة المصدر الرسمي قبل القرار.'
    ),
    title:t(
      'Droits de timbre au Maroc 2026',
      'Stamp duty in Morocco in 2026',
      'واجبات التمبر بالمغرب 2026'
    ),
    description:t(
      'Le Code général des impôts, édition 2026 de la DGI, soumet au timbre les actes enregistrables de l’article 127 et les écrits de l’article 252. Ce guide reprend les tarifs lus dans cette édition, et ce que la note de la loi de finances n° 50-25 n’y change pas. Le cabinet ne perçoit pas le droit.',
      'The General Tax Code, the DGI’s 2026 edition, charges stamp duty on the registrable acts of article 127 and the writings of article 252. This guide repeats the tariffs read in that edition, and what the note on Finance Law 50-25 does not change. The firm does not collect the duty.',
      'المدونة العامة للضرائب، طبعة 2026 للمديرية، تخضع للتمبر العقود القابلة للتسجيل في المادة 127 والمحررات في المادة 252. ويعيد هذا الدليل التعريفات المقروءة في هذه الطبعة، وما لا تغيره مذكرة قانون المالية رقم 50.25. والمكتب لا يقبض الواجب.'
    ),
    sections:[
      {
        heading:t('Le texte qui fait foi en 2026', 'The text that governs in 2026', 'النص المعتمد في 2026'),
        paragraphs:[
          t(
            'Le droit de timbre est dans le livre III du Code général des impôts, titre premier, articles 249 à 258. Le texte lu ici est l’édition 2026 que la Direction générale des impôts publie en PDF sur sa page des éditions du code. Cette page indique la date du 30 décembre 2025 à côté de cette édition. La couverture du PDF rappelle que le code a été institué par l’article 5 de la loi de finances n° 43-06 pour l’année budgétaire 2007, promulguée par le dahir n° 1-06-232 du 31 décembre 2006, tel que modifié et complété. Ce guide ne remplace pas ce PDF. Il dit ce qui y a été lu.',
            'Stamp duty is in Book III of the General Tax Code, Title I, articles 249 to 258. The text read here is the 2026 edition that the General Tax Directorate publishes as a PDF on its page of code editions. That page shows the date 30 December 2025 next to this edition. The PDF cover recalls that the code was established by article 5 of Finance Law 43-06 for budget year 2007, promulgated by dahir 1-06-232 of 31 December 2006, as amended and supplemented. This guide does not replace that PDF. It says what was read in it.',
            'واجب التمبر في الكتاب الثالث من المدونة العامة للضرائب، الباب الأول، المواد 249 إلى 258. والنص المقروء هنا هو طبعة 2026 التي تنشرها المديرية العامة للضرائب في PDF على صفحة طبعات المدونة. وتظهر هذه الصفحة تاريخ 30 ديسمبر 2025 إلى جانب هذه الطبعة. وغلاف الملف يذكر أن المدونة أُحدثت بالمادة 5 من قانون المالية رقم 43.06 للسنة المالية 2007، الصادر بتنفيذه الظهير الشريف رقم 1.06.232 بتاريخ 31 ديسمبر 2006، كما وقع تغييره وتتميمه. ولا يعوّض هذا الدليل هذا الملف. وهو يقول ما قُرئ فيه.'
          ),
          t(
            'L’article 249 soumet au timbre deux ensembles. D’une part, les actes et conventions assujettis à la formalité de l’enregistrement visés à l’article 127. D’autre part, les actes, documents et écrits visés à l’article 252. Les photocopies et les autres reproductions obtenues par un moyen photographique, établies pour tenir lieu d’expéditions, d’extraits ou de copies, supportent le même droit que l’écrit reproduit. La page « Droits de timbre » de la DGI reprend ces deux phrases et prévient que son résumé ne remplace pas les lois et règlements. La page « Vos impôts en bref » du ministère de l’Économie et des Finances écrit une formule plus large : tous actes, documents, livres, registres ou répertoires établis pour constituer le titre d’un droit, d’une obligation ou d’une décharge, ou pour constater un fait juridique. Elle dit, elle aussi, que ce résumé ne remplace pas les textes en vigueur. Entre les deux, l’article 249 de l’édition 2026 est le texte lu. Il ne reprend pas la formule large du ministère.',
            'Article 249 charges stamp duty on two sets. First, the acts and agreements subject to the registration formality referred to in article 127. Second, the acts, documents and writings referred to in article 252. Photocopies and other reproductions obtained by a photographic means, drawn up to stand as engrossments, extracts or copies, bear the same duty as the writing reproduced. The DGI “Stamp duty” page repeats those two sentences and warns that its summary does not replace the laws and regulations. The “Your taxes in brief” page of the Ministry of Economy and Finance writes a broader formula: all acts, documents, books, registers or indexes drawn up to constitute the title of a right, an obligation or a discharge, or to record a legal fact. It too says that this summary does not replace the texts in force. Between the two, article 249 of the 2026 edition is the text read. It does not repeat the ministry’s broad formula.',
            'تخضع المادة 249 للتمبر مجموعتين. من جهة، العقود والاتفاقات الخاضعة لإجراء التسجيل المشار إليها في المادة 127. ومن جهة أخرى، العقود والوثائق والمحررات المشار إليها في المادة 252. والنسخ والصور الأخرى المأخوذة بوسيلة فوتوغرافية، المنشأة لتكون نسخاً رسمية أو مستخرجات أو نسخاً، تتحمل الواجب نفسه الذي يتحمله المحرر المنسوخ. وتعيد صفحة «واجبات التمبر» للمديرية هاتين الجملتين وتنبه إلى أن موجزها لا يعوّض القوانين والأنظمة. وتكتب صفحة «ضرائبكم بإيجاز» لوزارة الاقتصاد والمالية صيغة أوسع: كل العقود والوثائق والدفاتر والسجلات أو الفهارس المنشأة لتكون سند حق أو التزام أو إبراء، أو لإثبات واقعة قانونية. وهي تقول أيضاً إن هذا الموجز لا يعوّض النصوص الجارية. وبين الاثنين، المادة 249 من طبعة 2026 هي النص المقروء. وهي لا تعيد الصيغة الواسعة للوزارة.'
          )
        ]
      },
      {
        heading:t('L’enregistrement, puis le timbre', 'Registration, then the stamp', 'التسجيل، ثم التمبر'),
        paragraphs:[
          t(
            'L’article 127-I rend obligatoires la formalité et les droits d’enregistrement, même si l’acte serait sans valeur à raison d’un vice de forme. Parmi les conventions qu’il vise, le 2° cite la constitution, l’augmentation de capital, la prorogation ou la dissolution de sociétés ou de groupements d’intérêt économique, ainsi que tous actes modificatifs du contrat ou des statuts. L’article 249-a fait suivre le timbre à cette formalité. L’article 252-II-I, 7°, fixe pour tous les actes, documents et écrits visés à l’article 249-a un droit fixe de 20 dirhams par feuille de papier utilisé, ou par document établi sur support électronique. Ce chiffre est celui de l’édition 2026. Il n’est pas un forfait de constitution publié par le cabinet.',
            'Article 127-I makes the formality and the registration duties compulsory, even if the deed would have no value because of a defect of form. Among the agreements it covers, item 2 cites the formation, the increase of capital, the extension or the dissolution of companies or economic-interest groups, and every deed amending the contract or the articles. Article 249-a makes stamp duty follow that formality. Article 252-II-I, item 7, sets for all the acts, documents and writings referred to in article 249-a a fixed duty of 20 dirhams per sheet of paper used, or per document drawn up on an electronic medium. That figure is the one in the 2026 edition. It is not a formation flat fee published by the firm.',
            'تجعل المادة 127-I الإجراء وواجبات التسجيل إلزاميين، ولو كان العقد بلا قيمة لعيب في الشكل. ومن بين الاتفاقات التي تقصدها، يذكر البند 2 التأسيس والزيادة في رأس المال والتمديد أو الحل للشركات أو مجموعات المصلحة الاقتصادية، وكذا كل العقود المعدلة للعقد أو للنظام. وتتبع المادة 249-أ التمبر لهذا الإجراء. وتحدد المادة 252-II-I، البند 7، لكل العقود والوثائق والمحررات المشار إليها في المادة 249-أ واجباً ثابتاً قدره 20 درهماً عن كل ورقة مستعملة، أو عن كل وثيقة محررة على حامل إلكتروني. وهذا الرقم هو رقم طبعة 2026. وهو ليس مبلغاً موحداً للتأسيس ينشره المكتب.'
          ),
          t(
            'L’article 250 exonère du timbre les actes et écrits déjà exonérés des droits d’enregistrement par l’article 129, et il ajoute sa propre liste. L’article 129, au 23°, exonère les actes de constitution et d’augmentation de capital des sociétés ou des groupements d’intérêt économique réalisés par apports en numéraire à titre pur et simple, par incorporation de créances en compte courant d’associés, ou par incorporation de bénéfices ou de réserves. Le même point étend l’exonération d’enregistrement aux apports en nature à titre pur et simple, dans les conditions qu’il écrit, et il laisse le passif qui affecte ces apports soumis aux droits de mutation à titre onéreux. Comme l’article 250 renvoie à l’article 129, cette exonération d’enregistrement emporte l’exonération de timbre pour les actes qu’elle vise. Elle ne s’étend pas, dans le texte lu, à toute constitution. Un apport qui n’est pas celui du 23° se relit dans l’article, pas dans ce guide. Le [guide des droits d’enregistrement](guides/droits-enregistrement-maroc-2026) traite de l’enregistrement. Il ne fixe pas le timbre.',
            'Article 250 exempts from stamp duty the acts and writings already exempt from registration duties under article 129, and it adds its own list. Article 129, at item 23, exempts the deeds of formation and of capital increase of companies or economic-interest groups carried out by straightforward cash contributions, by the incorporation of claims on partners’ current accounts, or by the incorporation of profits or reserves. The same item extends the registration exemption to straightforward contributions in kind, on the conditions it writes, and it leaves the liabilities attached to those contributions subject to transfer duty for valuable consideration. Because article 250 refers to article 129, that registration exemption carries the stamp exemption for the deeds it covers. In the text read, it does not extend to every formation. A contribution that is not the one in item 23 is reread in the article, not in this guide. The [registration-duty guide](guides/droits-enregistrement-maroc-2026) deals with registration. It does not set the stamp.',
            'تعفي المادة 250 من التمبر العقود والمحررات المعفاة سلفاً من واجبات التسجيل بالمادة 129، وتضيف لائحتها. وتعفي المادة 129، في البند 23، عقود تأسيس الشركات أو مجموعات المصلحة الاقتصادية والزيادة في رأس مالها المنجزة بتقديمات نقدية خالصة، أو بإدماج ديون في الحساب الجاري للشركاء، أو بإدماج أرباح أو احتياطيات. ويمد البند نفسه إعفاء التسجيل إلى التقديمات العينية الخالصة، وفق الشروط التي يكتبها، ويُبقي الخصوم التي تمس هذه التقديمات خاضعة لواجبات التفويت بعوض. ولأن المادة 250 تحيل على المادة 129، فإن إعفاء التسجيل هذا يستتبع إعفاء التمبر للعقود التي يقصدها. وهو لا يمتد، في النص المقروء، إلى كل تأسيس. والتقديم الذي ليس تقديم البند 23 يُعاد قراءته في المادة، لا في هذا الدليل. ويعالج [دليل واجبات التسجيل](guides/droits-enregistrement-maroc-2026) التسجيل. وهو لا يحدد التمبر.'
          )
        ]
      },
      {
        heading:t('Les autres tarifs lus dans l’article 252', 'The other tariffs read in article 252', 'التعريفات الأخرى المقروءة في المادة 252'),
        paragraphs:[
          t(
            'L’article 252 ne se limite pas aux actes enregistrables. Les chiffres qui suivent sont ceux de l’édition 2026, à l’endroit indiqué. L’article 252-I-A soumet au taux de 5 % les annonces publicitaires sur écran, quelle que soit leur forme et leur mode. L’article 251 liquide ce droit sur le montant brut du prix de la projection versé aux exploitants de salles de spectacles cinématographiques, ou sur le montant brut des redevances ou des factures perçu par les organismes chargés de la gestion ou de la vente des espaces publicitaires lorsque l’annonce visuelle a lieu à la télévision ou sur un autre écran.',
            'Article 252 is not limited to registrable acts. The figures that follow are those of the 2026 edition, at the place indicated. Article 252-I-A charges a rate of 5% on screen advertising, whatever its form and its method. Article 251 assesses that duty on the gross amount of the projection price paid to operators of cinema halls, or on the gross amount of the royalties or invoices received by the bodies in charge of managing or selling advertising space when the visual announcement is on television or on another screen.',
            'المادة 252 لا تقتصر على العقود القابلة للتسجيل. والأرقام التالية هي أرقام طبعة 2026، في الموضع المذكور. وتخضع المادة 252-I-A لنسبة 5 % الإعلانات الإشهارية على الشاشة، كيفما كان شكلها وطريقتها. وتصفّي المادة 251 هذا الواجب على المبلغ الإجمالي لثمن العرض المدفوع لمستغلي قاعات العروض السينمائية، أو على المبلغ الإجمالي للإتاوات أو الفواتير الذي تقبضه الهيئات المكلفة بتدبير أو بيع المساحات الإشهارية حين يكون الإعلان البصري في التلفزيون أو على شاشة أخرى.'
          ),
          t(
            'L’article 252-I-B soumet au taux de 0,25 % les quittances pures et simples ou acquits donnés au pied des factures et mémoires, les tickets de caisse définis à l’article 145-III, les reçus ou décharges de sommes et tous titres qui emportent libération ou décharge, lorsqu’ils sont réglés en espèce. Le même alinéa écarte de cette règle les contribuables qui n’ont pas la qualité de commerçant, les professionnels qui ne sont pas soumis à l’obligation de livres selon le régime du résultat net réel des articles 33 à 37, les stations de distribution de carburant en détail pour les quittances de leurs ventes de produits pétroliers, et les débitants de tabac vendant en détail. L’article 252-II-J, 1°, soumet les effets de commerce négociables à un droit fixe de 5 dirhams. L’article 252-II-K soumet à un droit fixe de 1 dirham les écrits qui comportent un reçu pur et simple ou une décharge de titres ou de valeurs, et les reçus qui constatent un dépôt d’espèces dans un établissement de crédit ou dans une société de bourse. Le même article fixe d’autres droits, notamment pour des passeports, des permis et des véhicules. Ce guide ne recopie pas tout le tableau. Le PDF fait foi pour la ligne qui concerne votre pièce.',
            'Article 252-I-B charges a rate of 0.25% on simple receipts or acknowledgements written at the foot of invoices and statements, the cash tickets defined in article 145-III, receipts or discharges of sums and every instrument that operates a release or a discharge, when they are settled in cash. The same subparagraph sets aside from this rule taxpayers who are not traders, professionals who are not under the duty to keep books according to the real-net-result regime of articles 33 to 37, retail fuel stations for the receipts of their sales of petroleum products, and retail tobacco sellers. Article 252-II-J, item 1, charges negotiable commercial paper a fixed duty of 5 dirhams. Article 252-II-K charges a fixed duty of 1 dirham on writings that contain a simple receipt or a discharge of instruments or securities, and on receipts that record a cash deposit in a credit institution or a brokerage firm. The same article sets other duties, including for passports, licences and vehicles. This guide does not copy the whole table. The PDF governs the line that concerns your document.',
            'تخضع المادة 252-I-B لنسبة 0,25 % الوصولات الخالصة أو المخالصات المكتوبة أسفل الفواتير والكشوف، وتذاكر الصندوق المعرّفة في المادة 145-III، ووصولات المبالغ أو الإبراءات وكل السندات التي تتضمن إبراءً أو مخالصة، حين تُؤدى نقداً. ويستثني البند نفسه من هذه القاعدة الملزمين الذين ليست لهم صفة تاجر، والمهنيين غير الخاضعين لواجب الدفاتر وفق نظام النتيجة الصافية الحقيقية في المواد 33 إلى 37، ومحطات توزيع الوقود بالتقسيط عن وصولات مبيعاتها من المنتجات النفطية، وبائعي التبغ بالتقسيط. وتخضع المادة 252-II-J، البند 1، الأوراق التجارية القابلة للتداول لواجب ثابت قدره 5 دراهم. وتخضع المادة 252-II-K لواجب ثابت قدره درهم واحد المحررات التي تتضمن توصيلاً خالصاً أو إبراء سندات أو قيم، والوصولات التي تثبت إيداع نقود في مؤسسة ائتمان أو في شركة بورصة. وتحدد المادة نفسها واجبات أخرى، منها لجوازات السفر والرخص والعربات. ولا ينسخ هذا الدليل الجدول كله. والملف هو المرجع للسطر الذي يخص وثيقتكم.'
          )
        ]
      },
      {
        heading:t('L’apposition, la déclaration, le contrôle', 'Affixing, the return, the audit', 'الإلصاق، والتصريح، والمراقبة'),
        paragraphs:[
          t(
            'L’article 253 exige que chaque timbre mobile soit oblitéré au moment même de son apposition. L’oblitération est l’inscription, à l’encre, du lieu, de la date et de la signature du souscripteur, des contribuables, de leurs représentants, ou des agents des douanes pour les connaissements concernés. Un cachet à l’encre grasse portant les mêmes indications est aussi admis. Une partie de la signature ou du cachet doit être sur le timbre, et une partie sur le papier. Est considéré comme non timbré l’écrit sur lequel le timbre a été apposé ou oblitéré après usage, ou sans les conditions prescrites, ou sur lequel un timbre déjà servi a été apposé.',
            'Article 253 requires each adhesive stamp to be cancelled at the very moment it is affixed. Cancellation is the writing, in ink, of the place, the date and the signature of the subscriber, of the taxpayers, of their representatives, or of the customs officers for the bills of lading concerned. A grease-ink stamp bearing the same particulars is also accepted. Part of the signature or of the stamp must be on the duty stamp, and part on the paper. A writing is treated as unstamped if the stamp was affixed or cancelled after use, or without the prescribed conditions, or if a stamp already used was affixed.',
            'تقتضي المادة 253 أن يُبطل كل طابع متنقل في لحظة إلصاقه نفسها. والإبطال هو كتابة المكان والتاريخ وتوقيع المكتتب أو الملزمين أو ممثليهم، أو أعوان الجمارك بالنسبة إلى سندات الشحن المعنية، بالحبر. ويُقبل أيضاً خاتم بحبر دهني يحمل البيانات نفسها. ويجب أن يكون جزء من التوقيع أو الخاتم على الطابع، وجزء على الورق. ويُعد غير متمبر المحرر الذي أُلصق عليه الطابع أو أُبطل بعد الاستعمال، أو دون الشروط المقررة، أو الذي أُلصق عليه طابع سبق استعماله.'
          ),
          t(
            'L’article 254-I vise les exploitants de salles de spectacles cinématographiques et les organismes chargés de la gestion ou de la vente des espaces publicitaires sur écran. Ils déposent chaque mois une déclaration des annonces du mois précédent et versent les droits auprès du receveur de l’administration fiscale compétent. Lorsque les annonces passent par des organismes non résidents, le dépôt et le paiement sont faits par les annonceurs. L’article 254-II ajoute que, pour les entreprises qui s’acquittent des droits de timbre sur déclaration, les droits d’un mois sont versés au receveur avant l’expiration du mois suivant. L’article 256 prescrit aux secrétaires-greffiers de ne pas agir, aux magistrats de ne pas statuer, et aux administrations de ne pas décider sur le fondement d’actes non régulièrement timbrés. Il interdit d’encaisser des effets de commerce non timbrés. L’article 258 aligne le contrôle, le contentieux, la prescription et le recouvrement du timbre sur ceux des droits d’enregistrement, sauf le timbre payé sur déclaration, qui est contrôlé dans les conditions des articles 220 et 221. Le montant d’une amende n’est pas écrit dans ces articles tels qu’ils ont été lus. Il n’est donc pas donné ici.',
            'Article 254-I concerns operators of cinema halls and the bodies in charge of managing or selling screen advertising space. Each month they file a return of the previous month’s announcements and pay the duties to the competent tax receiver. When the announcements go through non-resident bodies, the filing and the payment are made by the advertisers. Article 254-II adds that, for businesses that pay stamp duty on a return, the duties of one month are paid to the receiver before the end of the following month. Article 256 directs court clerks not to act, judges not to rule, and administrations not to decide on the basis of deeds that are not properly stamped. It forbids collecting unstamped commercial paper. Article 258 aligns the audit, the disputes, the limitation and the collection of stamp duty with those of registration duties, except stamp duty paid on a return, which is audited on the conditions of articles 220 and 221. The amount of a fine is not written in those articles as they were read. It is therefore not given here.',
            'تقصد المادة 254-I مستغلي قاعات العروض السينمائية والهيئات المكلفة بتدبير أو بيع المساحات الإشهارية على الشاشة. وهم يودعون كل شهر تصريحاً بإعلانات الشهر السابق ويؤدون الواجبات لدى قابض الإدارة الجبائية المختص. وحين تمر الإعلانات عبر هيئات غير مقيمة، يقوم المعلنون بالإيداع والأداء. وتضيف المادة 254-II أن المقاولات التي تؤدي واجبات التمبر بناء على تصريح، تؤدي واجبات شهر قبل انصرام الشهر الموالي. وتأمر المادة 256 كتاب الضبط ألا يتصرفوا، والقضاة ألا يبتوا، والإدارات ألا تقرر على أساس عقود غير ممترة بانتظام. وتمنع قبض أوراق تجارية غير ممترة. وتُسوي المادة 258 مراقبة التمبر ومنازعاته وتقادمه وتحصيله على ما هو مقرر في واجبات التسجيل، ما عدا التمبر المؤدى بناء على تصريح، الذي تُراقَب وفق شروط المادتين 220 و221. ومبلغ الغرامة غير مكتوب في هذه المواد كما قُرئت. ولذلك لا يُعطى هنا.'
          )
        ]
      },
      {
        heading:t('Ce que 2026 ne réécrit pas, et ce que le cabinet ne fait pas', 'What 2026 does not rewrite, and what the firm does not do', 'ما لا تعيد 2026 كتابته، وما لا يفعله المكتب'),
        paragraphs:[
          t(
            'La Direction générale des impôts publie aussi une note synthétique des mesures fiscales de la loi de finances n° 50-25 pour l’année budgétaire 2026. Le PDF lu, page après page, ne contient pas le mot « timbre ». Cette note n’est donc pas citée ici comme une réforme du titre premier du livre III. Si une disposition de cette loi figure au Bulletin officiel et n’est pas encore dans l’édition lue, c’est le Bulletin qui tranche. Le secrétariat général du gouvernement le publie. Le [guide des prix de transfert](guides/prix-de-transfert-au-maroc) est un autre sujet, déjà en ligne. Il ne dit pas le tarif du timbre.',
            'The General Tax Directorate also publishes a summary note of the tax measures in Finance Law 50-25 for budget year 2026. The PDF read, page by page, does not contain the word “stamp”. That note is therefore not cited here as a reform of Title I of Book III. If a provision of that law appears in the Official Gazette and is not yet in the edition read, the Gazette decides. The General Secretariat of the Government publishes it. The [transfer-pricing guide](guides/prix-de-transfert-au-maroc) is another subject, already online. It does not state the stamp tariff.',
            'تنشر المديرية العامة للضرائب أيضاً مذكرة تركيبية لتدابير قانون المالية رقم 50.25 للسنة المالية 2026. والملف المقروء، صفحة صفحة، لا يتضمن كلمة «تمبر». ولذلك لا تُستشهد بهذه المذكرة هنا كإصلاح للباب الأول من الكتاب الثالث. وإذا ورد مقتضى من هذا القانون في الجريدة الرسمية ولم يكن بعد في الطبعة المقروءة، فالجريدة هي التي تحسم. وتنشرها الأمانة العامة للحكومة. و[دليل أسعار التحويل](guides/prix-de-transfert-au-maroc) موضوع آخر، منشور سلفاً. وهو لا يذكر تعريفة التمبر.'
          ),
          t(
            'Felexia Conseils est un cabinet privé de conseil à Marrakech. Il ne perçoit pas le droit de timbre, il ne délivre pas le timbre mobile, et il n’oblitère pas un acte au nom de l’administration fiscale. Il peut aider à rapprocher une pièce des articles 127, 129, 249 et 252, et à préparer les questions à poser au receveur. Il ne se substitue pas à lui. Aucun honoraire n’est indiqué sur cette page. Le périmètre se lit dans un devis, après le dossier. La page [conseil fiscal](conseil-fiscal) cadre cet échange. Le [contact](contact) sert à le demander. N’y déposez pas les identifiants du téléservice.',
            'Felexia Conseils is a private advisory firm in Marrakech. It does not collect stamp duty, it does not issue the adhesive stamp, and it does not cancel a deed in the name of the tax administration. It can help match a document to articles 127, 129, 249 and 252, and prepare the questions to put to the receiver. It does not take his place. No fee is stated on this page. The scope is read in a quote, after the file. The [tax advisory](conseil-fiscal) page frames that conversation. [Contact](contact) is for requesting it. Do not put online-service identifiers there.',
            'Felexia Conseils مكتب خاص للاستشارة بمراكش. وهو لا يقبض واجب التمبر، ولا يسلم الطابع المتنقل، ولا يبطل عقداً باسم الإدارة الجبائية. ويمكنه المساعدة على مقارنة وثيقة بالمواد 127 و129 و249 و252، وتحضير الأسئلة التي تُطرح على القابض. وهو لا يحل محله. ولا يُذكر أي أتعاب في هذه الصفحة. ويُقرأ النطاق في عرض، بعد الملف. وتؤطر صفحة [الاستشارة الضريبية](conseil-fiscal) هذا الحوار. و[الاتصال](contact) لطلبه. ولا تضعوا فيه معرّفات الخدمة عن بعد.'
          )
        ]
      }
    ],
    faqs:[
      {q:t('Qui fixe le tarif ?', 'Who sets the tariff?', 'من يحدد التعريفة؟'), a:t('L’édition 2026 du Code général des impôts, à l’article 252, pour les lignes qui y sont écrites. La page de la DGI et celle du ministère sont des résumés. Elles disent elles-mêmes qu’elles ne remplacent pas le code. Felexia Conseils ne publie pas un tarif à la place de ce code.', 'The 2026 edition of the General Tax Code, at article 252, for the lines written there. The DGI page and the ministry page are summaries. They themselves say that they do not replace the code. Felexia Conseils does not publish a tariff in place of that code.', 'طبعة 2026 من المدونة العامة للضرائب، في المادة 252، للأسطر المكتوبة فيها. وصفحة المديرية وصفحة الوزارة موجزان. وهما تقولان إنهما لا يعوّضان المدونة. وFelexia Conseils لا ينشر تعريفة مكان هذه المدونة.')},
      {q:t('Toute constitution de société paie-t-elle 20 dirhams par feuille ?', 'Does every company formation pay 20 dirhams per sheet?', 'هل كل تأسيس شركة يؤدي 20 درهماً عن كل ورقة؟'), a:t('L’article 252-II-I, 7°, vise les actes de l’article 249-a, donc ceux que l’article 127 soumet à l’enregistrement, à 20 dirhams par feuille ou par document électronique. L’article 129, 23°, exonère d’enregistrement certaines constitutions et augmentations de capital, et l’article 250 étend cette exonération au timbre. Un apport qui n’entre pas dans ce 23° se vérifie dans le code, pas par une règle ajoutée ici.', 'Article 252-II-I, item 7, covers the acts of article 249-a, therefore those that article 127 subjects to registration, at 20 dirhams per sheet or per electronic document. Article 129, item 23, exempts some formations and capital increases from registration, and article 250 extends that exemption to stamp duty. A contribution that does not fall within that item 23 is checked in the code, not by a rule added here.', 'تقصد المادة 252-II-I، البند 7، عقود المادة 249-أ، أي تلك التي تخضعها المادة 127 للتسجيل، بـ 20 درهماً عن كل ورقة أو كل وثيقة إلكترونية. وتعفي المادة 129، البند 23، بعض التأسيسات والزيادات في رأس المال من التسجيل، وتمد المادة 250 هذا الإعفاء إلى التمبر. والتقديم الذي لا يدخل في هذا البند 23 يُتحقق منه في المدونة، لا بقاعدة تُضاف هنا.')},
      {q:t('La loi de finances pour 2026 change-t-elle le timbre ?', 'Does the 2026 finance law change the stamp?', 'هل يغير قانون المالية لسنة 2026 التمبر؟'), a:t('La note synthétique des mesures de la loi n° 50-25, publiée par la DGI, a été lue en entier. Le mot « timbre » n’y figure pas. L’édition 2026 du code reste le texte cité pour les articles 249 à 258. Un numéro du Bulletin officiel qui modifierait ces articles se lit sur le site du secrétariat général du gouvernement.', 'The summary note of the measures in Law 50-25, published by the DGI, was read in full. The word “stamp” does not appear in it. The 2026 edition of the code remains the text cited for articles 249 to 258. An issue of the Official Gazette that amended those articles is read on the website of the General Secretariat of the Government.', 'قُرئت المذكرة التركيبية لتدابير القانون رقم 50.25، المنشورة لدى المديرية، كاملة. وكلمة «تمبر» لا ترد فيها. وتبقى طبعة 2026 من المدونة النص المستشهد به للمواد 249 إلى 258. وعدد من الجريدة الرسمية يغير هذه المواد يُقرأ في موقع الأمانة العامة للحكومة.')},
      {q:t('Le cabinet peut-il timbrer l’acte ?', 'Can the firm stamp the deed?', 'هل يمكن للمكتب تمبير العقد؟'), a:t('Non. Felexia Conseils est un cabinet privé. Il ne perçoit pas le droit, il ne vend pas le timbre mobile et il n’oblitère pas l’acte à la place du contribuable ou de l’administration. Il peut seulement aider à lire les articles cités.', 'No. Felexia Conseils is a private firm. It does not collect the duty, it does not sell the adhesive stamp and it does not cancel the deed in place of the taxpayer or the administration. It can only help read the articles cited.', 'لا. Felexia Conseils مكتب خاص. وهو لا يقبض الواجب، ولا يبيع الطابع المتنقل، ولا يبطل العقد بدل الملزم أو الإدارة. ويمكنه فقط المساعدة على قراءة المواد المذكورة.')}
    ],
    links:[
      link('guides/droits-enregistrement-maroc-2026', 'Droits d’enregistrement', 'Registration duties', 'واجبات التسجيل'),
      link('guides/prix-de-transfert-au-maroc', 'Prix de transfert', 'Transfer pricing', 'أسعار التحويل'),
      link('guides/attestation-regularite-fiscale-dgi-2026', 'Attestation de régularité fiscale', 'Tax regularity certificate', 'شهادة الوضعية الجبائية'),
      link('guides/reclamation-recours-imposition-maroc-2026', 'Réclamation et recours', 'Tax claim and appeal', 'التظلم والطعن'),
      link('conseil-fiscal', 'Conseil fiscal', 'Tax advisory', 'الاستشارة الضريبية'),
      link('contact', 'Demander un échange', 'Request a conversation', 'طلب حوار')
    ],
    sources
  }
];
