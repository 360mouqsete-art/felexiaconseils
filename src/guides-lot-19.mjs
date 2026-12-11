const t = (fr, en, ar) => ({fr, en, ar});
const link = (path, fr, en, ar) => ({path, label:t(fr, en, ar)});
const src = (fr, en, ar, href) => ({name:t(fr, en, ar), href});

const sources = [
  src(
    'SNRT News, dépêche MAP du 10 décembre 2026 : « Le Conseil de gouvernement approuve un projet de loi relatif au Code de commerce »',
    'SNRT News, MAP dispatch of 10 December 2026: “The Government Council approves a bill on the Commercial Code”',
    'SNRT News، برقية وكالة المغرب العربي للأنباء بتاريخ 10 ديسمبر 2026: «مجلس الحكومة يصادق على مشروع قانون يتعلق بمدونة التجارة»',
    'https://snrtnews.com/article/le-conseil-de-gouvernement-approuve-un-projet-de-loi-relatif-au-code-de-commerce-163904'
  ),
  src(
    'Médias24, compte rendu du Conseil de gouvernement du 10 décembre 2026',
    'Médias24, account of the Government Council of 10 December 2026',
    'Médias24، تقرير مجلس الحكومة ليوم 10 ديسمبر 2026',
    'https://medias24.com/2026/12/10/le-compte-rendu-du-conseil-de-gouvernement-du-10-decembre-2026-1801205/'
  ),
  src(
    'Secrétariat général du gouvernement, pour la lecture du Bulletin officiel lorsque le texte définitif y sera publié',
    'General Secretariat of the Government, for reading the Official Gazette when the final text is published there',
    'الأمانة العامة للحكومة، لقراءة الجريدة الرسمية عندما يُنشر فيها النص النهائي',
    'https://www.sgg.gov.ma/'
  )
];

export const lot19 = [
  {
    slug:'registre-commerce-adresse-electronique-2026',
    category:t('Création d’entreprise', 'Company formation', 'تأسيس المقاولة'),
    modifiedOn:'2026-12-11',
    seoTitle:t(
      'Adresse e-mail au registre du commerce 2026',
      'Mandatory email on the trade register 2026',
      'البريد الإلكتروني في السجل التجاري 2026'
    ),
    updated:t(
      'Dernière mise à jour : 11 décembre 2026. Les textes lus sont la dépêche MAP reprise par SNRT News et le compte rendu de Médias24, tous deux du 10 décembre 2026. Le projet n’est pas une loi publiée. Relisez le Bulletin officiel avant de décider.',
      'Last updated: 11 December 2026. The texts read are the MAP dispatch carried by SNRT News and the Médias24 account, both of 10 December 2026. The bill is not a published statute. Read the Official Gazette again before you decide.',
      'آخر تحيين: 11 ديسمبر 2026. النصان المقروءان هما برقية وكالة المغرب العربي للأنباء التي نقلتها SNRT News وتقرير Médias24، وكلاهما بتاريخ 10 ديسمبر 2026. والمشروع ليس قانوناً منشوراً. أعيدوا قراءة الجريدة الرسمية قبل القرار.'
    ),
    title:t(
      'Registre du commerce au Maroc : l’adresse électronique obligatoire (2026)',
      'Morocco’s trade register: the mandatory electronic address (2026)',
      'السجل التجاري بالمغرب: العنوان الإلكتروني الإلزامي (2026)'
    ),
    description:t(
      'Le projet de loi n° 62.26, adopté en Conseil de gouvernement le 10 décembre 2026, prévoit une adresse électronique obligatoire au registre du commerce, pour les commerçants et les sociétés. Il n’est pas encore voté au Parlement ni publié au Bulletin officiel. Le texte définitif peut encore changer. Le cabinet ne tient pas le registre.',
      'Bill No. 62.26, adopted by the Government Council on 10 December 2026, would make an electronic address mandatory on the trade register, for traders and companies. It has not yet been voted by Parliament or published in the Official Gazette. The final text can still change. The firm does not keep the register.',
      'مشروع القانون رقم 62.26، الذي صادق عليه مجلس الحكومة في 10 ديسمبر 2026، ينص على عنوان إلكتروني إلزامي في السجل التجاري، للتجار والشركات. ولم يُصوَّت عليه بعد في البرلمان ولم يُنشر في الجريدة الرسمية. ويمكن أن يتغير النص النهائي. والمكتب لا يمسك السجل.'
    ),
    sections:[
      {
        heading:t('Un projet, pas encore une loi', 'A bill, not yet a statute', 'مشروع، وليس قانوناً بعد'),
        paragraphs:[
          t(
            'Le jeudi 10 décembre 2026, le Conseil de gouvernement a adopté le projet de loi n° 62.26. Il complète certains articles de la loi n° 15.95 formant Code de commerce. Il a été présenté par le Secrétaire général du gouvernement. Le porte-parole du gouvernement en a lu le communiqué à l’issue du Conseil. SNRT News a repris la dépêche de la MAP. Médias24 a publié le même jour un compte rendu du Conseil.',
            'On Thursday 10 December 2026, the Government Council adopted Bill No. 62.26. It supplements certain articles of Law No. 15.95 forming the Commercial Code. It was presented by the Secretary-General of the Government. The government spokesperson read the communiqué at the end of the Council. SNRT News carried the MAP dispatch. Médias24 published an account of the Council the same day.',
            'يوم الخميس 10 ديسمبر 2026، صادق مجلس الحكومة على مشروع القانون رقم 62.26. وهو يتمم بعض مواد القانون رقم 15.95 بمثابة مدونة التجارة. وقدمه الأمين العام للحكومة. وقرأ الناطق الرسمي باسم الحكومة البلاغ في ختام المجلس. ونقلت SNRT News برقية وكالة المغرب العربي للأنباء. ونشرت Médias24 في اليوم نفسه تقريراً عن المجلس.'
          ),
          t(
            'Ce statut s’arrête là. Les deux comptes rendus ne disent pas que le Parlement a voté le texte. Ils ne disent pas qu’il est publié au Bulletin officiel. Tant que ces deux étapes ne sont pas faites, le projet n’est pas la règle en vigueur. Le texte définitif peut encore évoluer, au Parlement puis dans la rédaction publiée. Une démarche se prépare avec le texte publié, pas avec un communiqué de Conseil.',
            'The status stops there. The two accounts do not say that Parliament has voted the text. They do not say that it is published in the Official Gazette. Until those two steps are done, the bill is not the rule in force. The final text can still change, in Parliament and then in the published wording. A filing is prepared from the published text, not from a Council communiqué.',
            'ويقف هذا الوضع عند هذا الحد. والتقريران لا يقولان إن البرلمان صوّت على النص. ولا يقولان إنه نُشر في الجريدة الرسمية. وما دامت هاتان المرحلتان لم تُنجزا، فالمشروع ليس القاعدة الجارية. ويمكن أن يتطور النص النهائي، في البرلمان ثم في الصياغة المنشورة. ويُحضَّر الإجراء بالنص المنشور، لا ببلاغ مجلس.'
          ),
          t(
            'Felexia Conseils est un cabinet privé de conseil, non affilié à l’administration. Il ne tient pas le registre du commerce. Il ne délivre pas le duplicata, l’extrait ni le certificat. Il ne fixe ni l’amende ni le jour d’entrée en vigueur. Il ne se substitue pas au greffe, à l’OMPIC ni au centre régional d’investissement. Le [guide de création d’une SARL](guides/creer-une-sarl-maroc) et le [guide du certificat négatif](guides/certificat-negatif-ompic) restent les pages de ces démarches. Ils ne deviennent pas, par ce projet, un mode d’emploi du registre.',
            'Felexia Conseils is a private advisory firm, not affiliated with the administration. It does not keep the trade register. It does not issue the duplicate, the extract or the certificate. It sets neither the fine nor the day the rule takes effect. It does not stand in for the court office, OMPIC or the regional investment centre. The [guide to forming a SARL](guides/creer-une-sarl-maroc) and the [negative-certificate guide](guides/certificat-negatif-ompic) remain the pages for those steps. This bill does not turn them into instructions for the register.',
            'Felexia Conseils مكتب خاص للاستشارة، غير تابع للإدارة. وهو لا يمسك السجل التجاري. ولا يسلم النظير ولا المستخرج ولا الشهادة. ولا يحدد الغرامة ولا يوم دخول القاعدة حيز التنفيذ. ولا يحل محل كتابة الضبط ولا المكتب المغربي للملكية الصناعية والتجارية ولا المركز الجهوي للاستثمار. ويبقى [دليل تأسيس SARL](guides/creer-une-sarl-maroc) و[دليل الشهادة السلبية](guides/certificat-negatif-ompic) صفحتي هذه الإجراءات. ولا يجعلهما هذا المشروع دليلاً للسجل.'
          )
        ]
      },
      {
        heading:t('L’objet décrit par le communiqué', 'The purpose described in the communiqué', 'الغرض كما يصفه البلاغ'),
        paragraphs:[
          t(
            'Le communiqué, tel que la dépêche MAP le rapporte, donne l’objet du projet. Il accompagne la transformation numérique du système juridique, judiciaire et administratif. Il adapte les règles d’inscription au registre du commerce à l’échange électronique des données juridiques. Cette adaptation emporte, dans le même texte, la déclaration des adresses électroniques des commerçants et des sociétés, et leur publication à côté des données qui facilitent les transactions avec eux.',
            'The communiqué, as the MAP dispatch reports it, states the purpose of the bill. It accompanies the digital transformation of the legal, judicial and administrative system. It adapts the rules on registration in the trade register to the electronic exchange of legal data. That adaptation carries, in the same text, the declaration of the electronic addresses of traders and companies, and their publication alongside the data that make transactions with them easier.',
            'يعطي البلاغ، كما تنقله برقية الوكالة، غرض المشروع. فهو يواكب التحول الرقمي للمنظومة القانونية والقضائية والإدارية. ويكيف قواعد التسجيل في السجل التجاري مع التبادل الإلكتروني للمعطيات القانونية. ويترتب على هذا التكييف، في النص نفسه، التصريح بالعناوين الإلكترونية للتجار والشركات، وإشهارها إلى جانب المعطيات التي تيسر المعاملات معهم.'
          ),
          t(
            'Médias24 retient la même ligne : le projet institue l’adresse électronique comme mention obligatoire à déclarer lors de l’immatriculation, pour les personnes physiques comme pour les personnes morales. Les deux rédactions parlent de la même déclaration. L’une dit « inscription », l’autre « immatriculation ». Ce guide ne fabrique pas, à partir de ces deux mots, deux formalités distinctes.',
            'Médias24 keeps the same line: the bill makes the electronic address a mandatory particular to be declared on registration, for natural persons and for legal persons. The two wordings speak of the same declaration. One says “inscription”, the other “immatriculation”. This guide does not turn those two words into two separate formalities.',
            'وتحتفظ Médias24 بالخط نفسه: يجعل المشروع العنوان الإلكتروني بياناً إلزامياً يصرح به عند التسجيل، بالنسبة إلى الأشخاص الذاتيين والأشخاص الاعتباريين. والصياغتان تتكلمان عن التصريح نفسه. ولا يصنع هذا الدليل، من اختلاف اللفظ، إجراءين منفصلين.'
          ),
          t(
            'Les comptes rendus lus ne reproduisent pas les articles modifiés. Ils ne donnent pas le numéro des articles du Code de commerce que le projet complète. Ils ne décrivent pas le formulaire, le téléservice, ni la pièce qui prouverait l’adresse. Le [guide DirectEntreprise](guides/creation-direct-entreprise) rappelle seulement que le téléservice de l’OMPIC est le canal administratif de création, distinct de la préparation du dossier. Il ne dit pas que ce canal demande déjà l’adresse électronique du projet n° 62.26.',
            'The accounts read do not reproduce the amended articles. They do not give the numbers of the Commercial Code articles the bill supplements. They do not describe the form, the online service, or the document that would evidence the address. The [DirectEntreprise guide](guides/creation-direct-entreprise) only recalls that the OMPIC online service is the administrative channel for formation, distinct from preparing the file. It does not say that this channel already asks for the electronic address in Bill No. 62.26.',
            'والتقارير المقروءة لا تعيد المواد المعدلة. ولا تعطي أرقام مواد مدونة التجارة التي يتممها المشروع. ولا تصف الاستمارة ولا الخدمة عن بُعد ولا الوثيقة التي تثبت العنوان. ويذكّر [دليل DirectEntreprise](guides/creation-direct-entreprise) فقط بأن خدمة المكتب المغربي عن بُعد هي القناة الإدارية للتأسيس، وهي مستقلة عن تحضير الملف. وهو لا يقول إن هذه القناة تطلب سلفاً العنوان الإلكتروني الوارد في المشروع رقم 62.26.'
          )
        ]
      },
      {
        heading:t('La mention et sa publicité', 'The particular and its publicity', 'البيان وإشهاره'),
        paragraphs:[
          t(
            'L’adresse électronique devient, dans le projet, une mention obligatoire à déclarer lors de l’inscription au registre du commerce. Le communiqué vise les personnes physiques, c’est-à-dire les commerçants, et les personnes morales, c’est-à-dire les sociétés. Il ne réserve pas la mention à une forme sociale. Il ne cite pas, dans les pages lues, une exception pour une succursale, une agence ou un groupement.',
            'In the bill, the electronic address becomes a mandatory particular to be declared on registration in the trade register. The communiqué covers natural persons, meaning traders, and legal persons, meaning companies. It does not reserve the particular to one company form. In the pages read, it does not cite an exception for a branch, an agency or a grouping.',
            'يصبح العنوان الإلكتروني، في المشروع، بياناً إلزامياً يصرح به عند التسجيل في السجل التجاري. ويشمل البلاغ الأشخاص الذاتيين، أي التجار، والأشخاص الاعتباريين، أي الشركات. وهو لا يقصر البيان على شكل شركة واحد. ولا يذكر، في الصفحات المقروءة، استثناءً لفرع أو وكالة أو تجمع.'
          ),
          t(
            'La même adresse est publiée parmi les données inscrites au registre. Elle est intégrée dans les duplicata, les extraits et les certificats délivrés. Une fois le texte en vigueur, la mention ne resterait donc pas dans un dossier interne : elle sortirait avec les documents que le registre remet. Les comptes rendus ne disent pas si une adresse ancienne, déjà utilisée dans un contrat, est reprise d’office. Ils disent qu’elle est déclarée.',
            'The same address is published among the data entered in the register. It is included in the duplicates, extracts and certificates that are issued. Once the text is in force, the particular would therefore not stay in an internal file: it would go out with the documents the register issues. The accounts do not say whether an old address, already used in a contract, is copied in automatically. They say that it is declared.',
            'ويُشهر العنوان نفسه ضمن المعطيات المقيدة في السجل. ويُدرج في النسخ والمستخرجات والشهادات المسلمة. وعند دخول النص حيز التنفيذ، لا يبقى البيان إذن في ملف داخلي: فهو يخرج مع الوثائق التي يسلمها السجل. ولا تقول التقارير إن عنواناً قديماً، مستعملاً سلفاً في عقد، يُنقل تلقائياً. وهي تقول إنه يُصرح به.'
          ),
          t(
            'Cette publicité ne remplace pas, dans les textes lus, le siège. Le communiqué ajoute une adresse électronique. Il ne dit pas que le siège, le bail ou le contrat de domiciliation disparaissent. Le [guide du siège](guides/siege-social-maroc) compare toujours la domiciliation, le bail et le local dont la société dispose. L’adresse du cabinet à Mabrouka n’est pas, par défaut, le siège d’une société, et elle n’est pas non plus son adresse électronique.',
            'In the texts read, this publicity does not replace the registered office. The communiqué adds an electronic address. It does not say that the office, the lease or the domiciliation contract disappear. The [office guide](guides/siege-social-maroc) still compares domiciliation, a lease and premises the company controls. The firm’s address in Mabrouka is not, by default, a company’s office, and it is not its electronic address either.',
            'وهذا الإشهار لا يحل، في النصوص المقروءة، محل المقر. فالبلاغ يضيف عنواناً إلكترونياً. وهو لا يقول إن المقر أو عقد الكراء أو عقد التوطين يختفي. ولا يزال [دليل المقر](guides/siege-social-maroc) يقارن التوطين والكراء والمحل الذي تتصرف فيه الشركة. وعنوان المكتب بمبروكة ليس، تلقائياً، مقر شركة، وليس عنوانها الإلكتروني أيضاً.'
          )
        ]
      },
      {
        heading:t('Les personnes déjà inscrites', 'Persons already registered', 'الأشخاص المقيدون سلفاً'),
        paragraphs:[
          t(
            'Le communiqué ne vise pas seulement les nouvelles inscriptions. Il impose aux personnes déjà inscrites au registre du commerce de régulariser leur situation et de déclarer leur adresse électronique dans un délai d’un an. Après l’expiration de ce délai, une amende est prévue. Les pages lues ne donnent pas le montant de cette amende. Ce guide ne l’invente pas.',
            'The communiqué does not cover only new registrations. It requires persons already entered in the trade register to regularise their situation and to declare their electronic address within one year. After that period ends, a fine is provided for. The pages read do not give the amount of that fine. This guide does not invent it.',
            'ولا يقتصر البلاغ على التسجيلات الجديدة. فهو يلزم الأشخاص المقيدين سلفاً في السجل التجاري بتسوية وضعيتهم والتصريح بعنوانهم الإلكتروني داخل أجل سنة. وبعد انصرام هذا الأجل، تُتوقع غرامة. والصفحات المقروءة لا تعطي مبلغ هذه الغرامة. وهذا الدليل لا يخترعه.'
          ),
          t(
            'Les mêmes pages ne donnent pas le jour où le délai d’un an commence. Elles ne donnent pas la date d’entrée en vigueur. Un an à compter du Conseil du 10 décembre 2026, un an à compter de la publication, ou un an à compter d’un autre jour : les comptes rendus ne tranchent pas. Retenir une date aujourd’hui serait ajouter au texte. Le point de départ se lira dans la loi publiée, ou dans le texte d’application s’il y en a un.',
            'The same pages do not give the day the one-year period starts. They do not give the date the rule takes effect. One year from the Council of 10 December 2026, one year from publication, or one year from another day: the accounts do not decide. Picking a date today would add to the text. The starting point will be read in the published statute, or in an implementing text if there is one.',
            'والصفحات نفسها لا تعطي اليوم الذي يبدأ فيه أجل السنة. ولا تعطي تاريخ الدخول حيز التنفيذ. سنة من مجلس 10 ديسمبر 2026، أو سنة من النشر، أو سنة من يوم آخر: التقارير لا تحسم. واختيار تاريخ الآن يكون إضافة إلى النص. ونقطة البداية تُقرأ في القانون المنشور، أو في نص التطبيق إن وُجد.'
          ),
          t(
            'Préparer l’adresse n’est pas la même chose que la déposer. Tant que la loi n’est pas publiée, le registre n’a pas, dans les sources lues, une formalité nouvelle à recevoir. Une société déjà immatriculée peut choisir l’adresse et décider qui la lit. Elle ne gagne rien à inventer un dépôt que le greffe n’a pas encore ouvert.',
            'Preparing the address is not the same as filing it. Until the statute is published, the register does not, in the sources read, have a new formality to receive. A company already registered can choose the address and decide who reads it. It gains nothing by inventing a filing the court office has not yet opened.',
            'وتحضير العنوان ليس إيداعه. وما دام القانون غير منشور، فليس للسجل، في المصادر المقروءة، إجراء جديد يتلقاه. ويمكن لشركة مقيدة سلفاً أن تختار العنوان وتقرر من يقرأه. وهي لا تكسب شيئاً باختراع إيداع لم تفتحه كتابة الضبط بعد.'
          )
        ]
      },
      {
        heading:t('Les demandes déposées avant la publication', 'Applications filed before publication', 'الطلبات المودعة قبل النشر'),
        paragraphs:[
          t(
            'Le projet prévoit des mesures transitoires pour les demandes déposées avant la publication de la loi. Les personnes concernées sont informées de la nécessité de régulariser leur situation. Les inscriptions modificatives effectuées dans le délai fixé sont exonérées de droits supplémentaires. Les demandes ultérieures qui ne remplissent pas les nouveaux critères sont rejetées. Le communiqué présente ces trois mesures comme le moyen d’actualiser le registre et d’ordonner le passage à la règle nouvelle.',
            'The bill provides transitional measures for applications filed before the statute is published. The persons concerned are told that they need to regularise their situation. Amending registrations made within the set period are exempt from additional fees. Later applications that do not meet the new criteria are rejected. The communiqué presents these three measures as the way to bring the register up to date and to order the move to the new rule.',
            'وينص المشروع على تدابير انتقالية للطلبات المودعة قبل نشر القانون. ويُخبر المعنيون بضرورة تسوية وضعيتهم. وتُعفى التقييدات التعديلية المنجزة داخل الأجل المحدد من رسوم إضافية. وتُرفض الطلبات اللاحقة التي لا تستوفي المعايير الجديدة. ويعرض البلاغ هذه التدابير الثلاثة بوصفها وسيلة لتحيين السجل وترتيب الانتقال إلى القاعدة الجديدة.'
          ),
          t(
            'Le « délai fixé » de l’exonération n’est pas chiffré dans les pages lues. Elles ne disent pas s’il est le même que le délai d’un an des personnes déjà inscrites. Elles ne donnent pas le montant des droits dont l’inscription modificative est exonérée. Elles ne décrivent pas la lettre par laquelle la personne est informée. Une exonération se constate sur le texte publié et sur la quittance, pas sur ce guide.',
            'The “set period” for the exemption is not given as a number of days in the pages read. They do not say whether it is the same as the one-year period for persons already registered. They do not give the amount of the fees from which the amending registration is exempt. They do not describe the letter by which the person is informed. An exemption is seen on the published text and on the receipt, not on this guide.',
            'و«الأجل المحدد» للإعفاء غير محسوب بالأيام في الصفحات المقروءة. وهي لا تقول هل هو أجل السنة نفسه الخاص بالأشخاص المقيدين سلفاً. ولا تعطي مبلغ الرسوم التي يُعفى منها التقييد التعديلي. ولا تصف الرسالة التي يُخبر بها الشخص. ويُعاين الإعفاء في النص المنشور وفي الوصل، لا في هذا الدليل.'
          ),
          t(
            'Le rejet vise les demandes ultérieures qui ne remplissent pas les nouveaux critères. Les pages lues ne disent pas à partir de quel jour une demande devient « ultérieure ». Elles ne listent pas ces critères au-delà de l’adresse électronique obligatoire. Un dossier déposé aujourd’hui se lit donc avec les règles actuellement en vigueur. Le rejet annoncé ne s’applique pas, dans les sources lues, avant la publication de la loi.',
            'The rejection covers later applications that do not meet the new criteria. The pages read do not say from which day an application becomes “later”. They do not list those criteria beyond the mandatory electronic address. A file filed today is therefore read under the rules now in force. In the sources read, the announced rejection does not apply before the statute is published.',
            'ويرمي الرفض الطلبات اللاحقة التي لا تستوفي المعايير الجديدة. والصفحات المقروءة لا تقول من أي يوم يصبح الطلب «لاحقاً». وهي لا تسرد هذه المعايير خارج العنوان الإلكتروني الإلزامي. والملف المودع اليوم يُقرأ إذن بالقواعد الجارية الآن. والرفض المعلن لا ينطبق، في المصادر المقروءة، قبل نشر القانون.'
          )
        ]
      },
      {
        heading:t('Choisir l’adresse à déclarer', 'Choosing the address to declare', 'اختيار العنوان الذي يُصرح به'),
        paragraphs:[
          t(
            'Le choix qui suit est un conseil du cabinet. Ce n’est pas un article du projet. Les comptes rendus ne disent pas qu’une adresse personnelle est interdite, ni qu’un nom de domaine est exigé. Ils disent qu’une adresse électronique est déclarée, publiée, et recopiée sur les documents du registre.',
            'The choice below is advice from the firm. It is not an article of the bill. The accounts do not say that a personal address is forbidden, or that a domain name is required. They say that an electronic address is declared, published, and copied onto the register’s documents.',
            'والاختيار التالي مشورة من المكتب. وهو ليس مادة من المشروع. والتقارير لا تقول إن العنوان الشخصي ممنوع، ولا إن اسم نطاق مطلوب. وهي تقول إن عنواناً إلكترونياً يُصرح به ويُشهر ويُنقل إلى وثائق السجل.'
          ),
          t(
            'Une adresse publiée sur un extrait est une adresse que les tiers peuvent lire. Une adresse personnelle, déjà utilisée pour la famille ou pour un autre emploi, mélange ces courriers avec ceux de l’entreprise. Le cabinet conseille une adresse professionnelle dédiée, sur le nom de domaine de l’entreprise, plutôt qu’une adresse personnelle. Le nom de domaine se réserve à part. Il n’est pas créé par l’inscription au registre.',
            'An address published on an extract is an address third parties can read. A personal address, already used for family or for another job, mixes those messages with the company’s. The firm advises a dedicated professional address, on the company’s domain name, rather than a personal address. The domain name is reserved separately. It is not created by registration in the register.',
            'والعنوان المنشور على مستخرج عنوان يمكن للغير أن يقرأه. والعنوان الشخصي، المستعمل سلفاً للأسرة أو لعمل آخر، يخلط تلك الرسائل برسائل المقاولة. وينصح المكتب بعنوان مهني مخصص، على اسم نطاق المقاولة، بدل عنوان شخصي. ويُحجز اسم النطاق على حدة. وهو لا يُنشأ بالتسجيل في السجل.'
          ),
          t(
            'Cette adresse se consulte. Une boîte que personne n’ouvre ne sert pas l’échange que le communiqué veut faciliter. Dites qui la lit, à quel rythme, et qui prévient le gérant si un message demande une pièce. La sécurité se décide en même temps : qui détient l’accès, comment on le récupère si une personne part, et qui peut ajouter ou retirer un lecteur. Un mot de passe connu du seul fondateur bloque la société le jour où il ne peut plus le donner.',
            'That address has to be read. A mailbox that nobody opens does not serve the exchange the communiqué wants to make easier. Say who reads it, how often, and who tells the manager if a message asks for a document. Security is decided at the same time: who holds access, how it is recovered if a person leaves, and who can add or remove a reader. A password known only to the founder blocks the company on the day he or she can no longer give it.',
            'وهذا العنوان يُطالع. وصندوق لا يفتحه أحد لا يخدم التبادل الذي يريد البلاغ تيسيره. قولوا من يقرأه، وبأي وتيرة، ومن يخبر المسيّر إذا طلبت رسالة وثيقة. ويُحسم الأمان في الوقت نفسه: من يمسك الولوج، وكيف يُسترجع إذا غادر شخص، ومن يستطيع إضافة قارئ أو حذفه. وكلمة سر لا يعرفها إلا المؤسس تعطل الشركة يوم لا يستطيع إعطاءها.'
          ),
          t(
            'Pour une société nouvelle, prévoyez l’adresse dès la constitution, en même temps que la dénomination, le siège et la gérance. Le jour où le registre demandera la mention, le dossier l’aura déjà. La prévoir n’autorise pas à l’inscrire dans un formulaire qui ne la demande pas encore. Le [guide du siège](guides/siege-social-maroc) et la page [domiciliation](domiciliation) traitent de l’adresse postale. Ils ne choisissent pas l’adresse électronique.',
            'For a new company, provide for the address from formation, together with the name, the office and the management. On the day the register asks for the particular, the file will already have it. Providing for it does not allow you to write it into a form that does not ask for it yet. The [office guide](guides/siege-social-maroc) and the [domiciliation](domiciliation) page deal with the postal address. They do not choose the electronic address.',
            'وبالنسبة إلى شركة جديدة، توقعوا العنوان منذ التأسيس، مع التسمية والمقر والتسيير. ويوم يطلب السجل البيان، يكون الملف قد حازه. وتوقعه لا يبيح كتابته في استمارة لا تطلبه بعد. ويعالج [دليل المقر](guides/siege-social-maroc) وصفحة [التوطين](domiciliation) العنوان البريدي. وهما لا يختاران العنوان الإلكتروني.'
          )
        ]
      },
      {
        heading:t('MRE et investisseurs étrangers', 'Moroccans abroad and foreign investors', 'مغاربة العالم والمستثمرون الأجانب'),
        paragraphs:[
          t(
            'Le projet, dans les pages lues, ne crée pas un régime à part pour un Marocain résidant à l’étranger ni pour un investisseur étranger. La personne physique commerçante et la société sont visées quelle que soit la résidence de celui qui les prépare. Le [guide pour créer sans vivre au Maroc](guides/mre-creer-societe-sans-vivre-au-maroc) et le [guide de la société créée par un étranger](guides/creer-societe-maroc-etranger) restent les pages de ces trajets.',
            'In the pages read, the bill does not create a separate regime for a Moroccan living abroad or for a foreign investor. The trader who is a natural person and the company are covered whatever the residence of the person preparing them. The [guide to forming a company without living in Morocco](guides/mre-creer-societe-sans-vivre-au-maroc) and the [guide to a company formed by a foreigner](guides/creer-societe-maroc-etranger) remain the pages for those paths.',
            'ولا ينشئ المشروع، في الصفحات المقروءة، نظاماً خاصاً لمغربي مقيم في الخارج ولا لمستثمر أجنبي. والتاجر الشخص الذاتي والشركة معنيان أياً كانت إقامة من يحضرهما. ويبقى [دليل التأسيس دون العيش في المغرب](guides/mre-creer-societe-sans-vivre-au-maroc) و[دليل الشركة التي يؤسسها أجنبي](guides/creer-societe-maroc-etranger) صفحتي هذين المسارين.'
          ),
          t(
            'Le point d’attention est pratique. L’adresse déclarée sera publique, sur le registre et sur les extraits. Si la personne qui décide n’est pas au Maroc, la boîte doit quand même être lue au Maroc ou depuis l’étranger, par quelqu’un dont le rôle est écrit. Une adresse personnelle ouverte à l’étranger, ou une adresse du groupe à l’étranger que personne au Maroc ne consulte, laisse passer un message. Les comptes rendus ne disent pas qu’un message envoyé à cette adresse remplace une notification d’huissier ou un acte de procédure. Ils disent que l’adresse facilite les transactions. La lire reste nécessaire pour cette raison-là.',
            'The point of attention is practical. The declared address will be public, on the register and on the extracts. If the person who decides is not in Morocco, the mailbox still has to be read in Morocco or from abroad, by someone whose role is written down. A personal address opened abroad, or a group address abroad that nobody in Morocco reads, lets a message pass. The accounts do not say that a message sent to this address replaces a bailiff’s notification or a procedural act. They say that the address makes transactions easier. Reading it remains necessary for that reason.',
            'ونقطة الانتباه عملية. فالعنوان المصرح به سيكون عمومياً، في السجل وعلى المستخرجات. وإذا لم يكن صاحب القرار في المغرب، فيجب أن يُقرأ الصندوق رغم ذلك في المغرب أو من الخارج، من شخص دوره مكتوب. وعنوان شخصي مفتوح في الخارج، أو عنوان للمجموعة في الخارج لا يطالعه أحد في المغرب، يفوّت رسالة. ولا تقول التقارير إن رسالة موجهة إلى هذا العنوان تحل محل تبليغ مفوض قضائي أو إجراء مسطرة. وهي تقول إن العنوان ييسر المعاملات. وتبقى قراءته لازمة لهذا السبب.'
          ),
          t(
            'Une procuration qui couvre la constitution ne couvre l’adresse électronique que si elle le dit. Quand la loi sera publiée, relisez la procuration avant de déclarer une adresse au nom de la société. Le mandataire ne choisit pas, de son propre chef, une boîte que le mandant ne peut pas ouvrir.',
            'A power of attorney that covers formation covers the electronic address only if it says so. When the statute is published, read the power again before declaring an address in the company’s name. The agent does not, on his or her own, choose a mailbox the principal cannot open.',
            'والوكالة التي تغطي التأسيس لا تغطي العنوان الإلكتروني إلا إذا قالت ذلك. وعندما يُنشر القانون، أعيدوا قراءة الوكالة قبل التصريح بعنوان باسم الشركة. والوكيل لا يختار، من تلقاء نفسه، صندوقاً لا يستطيع الموكّل فتحه.'
          )
        ]
      },
      {
        heading:t('Le rôle du cabinet', 'What the firm does', 'دور المكتب'),
        paragraphs:[
          t(
            'Felexia Conseils prépare, avec vous, le choix de l’adresse et la place de cette mention dans le dossier de constitution ou de modification, le jour où le texte publié le demandera. Il ne dépose pas au registre à la place du greffe. Il n’annonce ni délai de traitement, ni taxe, ni montant d’amende. Un devis se demande au [contact](contact) ou par [WhatsApp](https://wa.me/212661400352).',
            'Felexia Conseils prepares with you the choice of the address and the place of this particular in the formation or amendment file, on the day the published text asks for it. It does not file with the register in place of the court office. It states neither a processing time, nor a fee, nor an amount of fine. A quote is requested through [contact](contact) or by [WhatsApp](https://wa.me/212661400352).',
            'يحضّر Felexia Conseils معكم اختيار العنوان ومكان هذا البيان في ملف التأسيس أو التعديل، يوم يطلبه النص المنشور. وهو لا يودع في السجل بدل كتابة الضبط. ولا يعلن أجل معالجة ولا رسماً ولا مبلغ غرامة. ويُطلب عرض ثمن عبر [الاتصال](contact) أو عبر [واتساب](https://wa.me/212661400352).'
          ),
          t(
            'Les coordonnées du cabinet sont le mobile et le WhatsApp 06 61 40 03 52, le fixe 05 25 41 05 83, l’adresse contact@felexiaconseils.com et le site www.felexiaconseils.com. Ce sont les coordonnées d’un cabinet privé à Marrakech. Elles ne sont pas celles du registre du commerce.',
            'The firm’s details are the mobile and WhatsApp 06 61 40 03 52, the landline 05 25 41 05 83, the address contact@felexiaconseils.com and the site www.felexiaconseils.com. Those are the details of a private firm in Marrakech. They are not those of the trade register.',
            'وعناوين المكتب هي الهاتف المحمول وواتساب 06 61 40 03 52، والهاتف الثابت 05 25 41 05 83، والعنوان contact@felexiaconseils.com والموقع www.felexiaconseils.com. وهذه عناوين مكتب خاص بمراكش. وهي ليست عناوين السجل التجاري.'
          )
        ]
      }
    ],
    faqs:[
      {
        q:t('Le projet de loi n° 62.26 est-il en vigueur ?', 'Is Bill No. 62.26 in force?', 'هل مشروع القانون رقم 62.26 جارٍ؟'),
        a:t('Non, au 11 décembre 2026. Le Conseil de gouvernement l’a adopté le 10 décembre 2026. Les comptes rendus lus ne disent pas qu’il a été voté au Parlement, ni publié au Bulletin officiel. Le texte définitif peut encore changer.', 'No, as of 11 December 2026. The Government Council adopted it on 10 December 2026. The accounts read do not say that it has been voted by Parliament, or published in the Official Gazette. The final text can still change.', 'لا، في 11 ديسمبر 2026. وقد صادق عليه مجلس الحكومة في 10 ديسمبر 2026. والتقارير المقروءة لا تقول إنه صُوّت عليه في البرلمان، ولا إنه نُشر في الجريدة الرسمية. ويمكن أن يتغير النص النهائي.')
      },
      {
        q:t('Qui devra déclarer une adresse électronique ?', 'Who will have to declare an electronic address?', 'من سيتعين عليه التصريح بعنوان إلكتروني؟'),
        a:t('Le communiqué vise les personnes physiques, les commerçants, et les personnes morales, les sociétés, lors de l’inscription au registre. Les personnes déjà inscrites ont, dans le même communiqué, un délai d’un an pour déclarer la leur. Le jour où ce délai commence n’est pas donné.', 'The communiqué covers natural persons, traders, and legal persons, companies, on registration in the register. Persons already registered have, in the same communiqué, one year to declare theirs. The day that period starts is not given.', 'يشمل البلاغ الأشخاص الذاتيين، التجار، والأشخاص الاعتباريين، الشركات، عند التسجيل في السجل. وللأشخاص المقيدين سلفاً، في البلاغ نفسه، أجل سنة للتصريح بعنوانهم. واليوم الذي يبدأ فيه هذا الأجل غير مذكور.')
      },
      {
        q:t('Cette adresse remplace-t-elle le siège ?', 'Does this address replace the registered office?', 'هل يحل هذا العنوان محل المقر؟'),
        a:t('Pas dans les textes lus. Le projet ajoute une adresse électronique publiée sur le registre et sur les extraits. Il ne dit pas que le siège, le bail ou la domiciliation disparaissent.', 'Not in the texts read. The bill adds an electronic address published on the register and on the extracts. It does not say that the office, the lease or the domiciliation disappear.', 'لا في النصوص المقروءة. فالمشروع يضيف عنواناً إلكترونياً مشهراً في السجل وعلى المستخرجات. وهو لا يقول إن المقر أو الكراء أو التوطين يختفي.')
      },
      {
        q:t('Quel est le montant de l’amende ?', 'What is the amount of the fine?', 'ما مبلغ الغرامة؟'),
        a:t('Les comptes rendus lus ne le donnent pas. Ils disent qu’une amende est prévue après le délai d’un an. Ce guide n’en écrit aucun montant.', 'The accounts read do not give it. They say that a fine is provided for after the one-year period. This guide writes no amount.', 'التقارير المقروءة لا تعطيه. وهي تقول إن غرامة متوقعة بعد أجل السنة. وهذا الدليل لا يكتب أي مبلغ.')
      },
      {
        q:t('Quand commence le délai d’un an ?', 'When does the one-year period start?', 'متى يبدأ أجل السنة؟'),
        a:t('Les pages lues ne le disent pas. Elles ne donnent pas non plus la date d’entrée en vigueur. Le point de départ se lira dans le texte publié.', 'The pages read do not say. They do not give the date the rule takes effect either. The starting point will be read in the published text.', 'الصفحات المقروءة لا تقول ذلك. وهي لا تعطي أيضاً تاريخ الدخول حيز التنفيذ. ونقطة البداية تُقرأ في النص المنشور.')
      },
      {
        q:t('Faut-il une adresse sur le nom de domaine de l’entreprise ?', 'Must the address be on the company’s domain name?', 'هل يلزم عنوان على اسم نطاق المقاولة؟'),
        a:t('Les comptes rendus ne l’exigent pas. Ils ne disent pas non plus qu’une adresse personnelle est interdite. Le cabinet conseille une adresse professionnelle dédiée, parce que la mention sera publique et qu’il faut la lire.', 'The accounts do not require it. They also do not say that a personal address is forbidden. The firm advises a dedicated professional address, because the particular will be public and someone has to read it.', 'التقارير لا تشترطه. وهي لا تقول أيضاً إن العنوان الشخصي ممنوع. وينصح المكتب بعنوان مهني مخصص، لأن البيان سيكون عمومياً ولأن أحداً يجب أن يقرأه.')
      },
      {
        q:t('Le cabinet inscrit-il l’adresse au registre ?', 'Does the firm enter the address in the register?', 'هل يقيد المكتب العنوان في السجل؟'),
        a:t('Non. Felexia Conseils est un cabinet privé. Il ne tient pas le registre et ne délivre pas les extraits. Il aide à choisir l’adresse et à la placer dans le dossier quand le texte publié le demandera.', 'No. Felexia Conseils is a private firm. It does not keep the register and does not issue extracts. It helps choose the address and place it in the file when the published text asks for it.', 'لا. Felexia Conseils مكتب خاص. وهو لا يمسك السجل ولا يسلم المستخرجات. ويساعد على اختيار العنوان ووضعه في الملف عندما يطلب ذلك النص المنشور.')
      }
    ],
    links:[
      link('guides/creer-une-sarl-maroc', 'Créer une SARL', 'Form a SARL', 'تأسيس SARL'),
      link('guides/certificat-negatif-ompic', 'Le certificat négatif', 'The negative certificate', 'الشهادة السلبية'),
      link('guides/creation-direct-entreprise', 'Le téléservice de création', 'The online formation service', 'الخدمة عن بُعد للتأسيس'),
      link('guides/siege-social-maroc', 'Le siège', 'The registered office', 'المقر'),
      link('guides/mre-creer-societe-sans-vivre-au-maroc', 'Créer sans vivre au Maroc', 'Form a company without living in Morocco', 'التأسيس دون العيش في المغرب'),
      link('guides/creer-societe-maroc-etranger', 'Créer une société en étant étranger', 'Form a company as a foreigner', 'تأسيس شركة وأنتم أجنبي'),
      link('contact', 'Écrire au cabinet', 'Write to the firm', 'اكتبوا إلى المكتب')
    ],
    sources
  }
];
