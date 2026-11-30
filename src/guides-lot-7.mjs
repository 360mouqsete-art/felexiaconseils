const t = (fr, en, ar) => ({fr, en, ar});
const link = (path, fr, en, ar) => ({path, label:t(fr, en, ar)});
const src = (fr, en, ar, href) => ({name:t(fr, en, ar), href});

const igoc = 'https://www.oc.gov.ma/sites/default/files/2026-01/IGOC%202026_1.pdf';
const cgi = 'https://tax.gov.ma/wps/wcm/connect/2558129d-4a94-416b-9219-8aea4a9ceb4c/CGI+2022+FR+act.pdf?CACHEID=ROOTWORKSPACE-2558129d-4a94-416b-9219-8aea4a9ceb4c-nXEwTFQ&MOD=AJPERES';

const sources = [
  src(
    'Office des Changes, Instruction générale des opérations de change 2026, en vigueur le 1er janvier 2026',
    'Foreign Exchange Office, General Instruction on Foreign Exchange Operations 2026, in force on 1 January 2026',
    'مكتب الصرف، المنشور العام لعمليات الصرف 2026، الساري من فاتح يناير 2026',
    igoc
  ),
  src(
    'Office des Changes, page de publication de l’instruction 2026',
    'Foreign Exchange Office, publication page of the 2026 instruction',
    'مكتب الصرف، صفحة إصدار منشور 2026',
    'https://www.oc.gov.ma/fr/actualites/publication-de-l-instruction-generale-des-operations-de-change-2026'
  ),
  src(
    'Office des Changes, formes de l’investissement étranger au Maroc',
    'Foreign Exchange Office, forms of foreign investment in Morocco',
    'مكتب الصرف، أشكال الاستثمار الأجنبي بالمغرب',
    'https://www.oc.gov.ma/fr/faq/quelles-sont-les-formes-possibles-dun-investissement-etranger-au-maroc'
  ),
  src(
    'Office des Changes, formes de l’investissement marocain à l’étranger',
    'Foreign Exchange Office, forms of Moroccan investment abroad',
    'مكتب الصرف، أشكال الاستثمار المغربي بالخارج',
    'https://www.oc.gov.ma/fr/faq/quelles-sont-les-formes-possibles-dun-investissement-marocain-a-letranger'
  ),
  src(
    'Office des Changes',
    'Foreign Exchange Office',
    'مكتب الصرف',
    'https://www.oc.gov.ma/'
  ),
  src(
    'Code général des impôts, édition 2022 publiée par la Direction générale des impôts, articles 2 et 5',
    'General Tax Code, 2022 edition published by the General Tax Directorate, articles 2 and 5',
    'المدونة العامة للضرائب، طبعة 2022 المنشورة لدى المديرية العامة للضرائب، المادتان 2 و5',
    cgi
  ),
  src(
    'Direction générale des impôts, page « Impôt sur les sociétés »',
    'General Tax Directorate, “Corporate tax” page',
    'المديرية العامة للضرائب، صفحة «الضريبة على الشركات»',
    'https://www.tax.gov.ma/wps/portal/DGI/Vos-impots-procedures/Impots-sur-les-societes'
  ),
  src(
    'Direction générale des impôts, page des procédures, rubrique des établissements stables',
    'General Tax Directorate, procedures page, stable-establishment section',
    'المديرية العامة للضرائب، صفحة الإجراءات، باب المؤسسات المستقرة',
    'https://portail.tax.gov.ma/wps/portal/DGI/Vos-impots-procedures/'
  ),
  src(
    'Portail de la Direction générale des impôts',
    'General Tax Directorate portal',
    'بوابة المديرية العامة للضرائب',
    'https://www.tax.gov.ma/'
  ),
  src(
    'OMPIC, directives d’examen d’une demande de certificat négatif, octobre 2019, reproduction de l’article 37 de la loi n° 15-95',
    'OMPIC, guidelines for examining a negative-certificate application, October 2019, reproduction of article 37 of Law 15-95',
    'المكتب المغربي للملكية الصناعية والتجارية، توجيهات فحص طلب الشهادة السلبية، أكتوبر 2019، نقل المادة 37 من القانون رقم 15.95',
    'https://www.ompic.ma/sites/default/files/Directives_Examen%20NC_Oct%20_2019_0.pdf'
  ),
  src(
    'OMPIC',
    'OMPIC',
    'المكتب المغربي للملكية الصناعية والتجارية',
    'https://www.ompic.ma/'
  ),
  src(
    'Portail des Centres régionaux d’investissement',
    'Regional Investment Centres portal',
    'بوابة المراكز الجهوية للاستثمار',
    'https://www.cri-invest.ma/'
  ),
  src(
    'Secrétariat général du gouvernement, Bulletin officiel',
    'General Secretariat of the Government, Official Gazette',
    'الأمانة العامة للحكومة، الجريدة الرسمية',
    'https://www.sgg.gov.ma/'
  ),
  src(
    'Portail juridique du ministère de la Justice (Adala)',
    'Legal portal of the Ministry of Justice (Adala)',
    'البوابة القانونية لوزارة العدل (عدالة)',
    'https://adala.justice.gov.ma/'
  )
];

export const lot7 = [
  {
    slug:'bureau-de-liaison-maroc-2026',
    category:t('Investissement', 'Investment', 'الاستثمار من الخارج'),
    fiscal:true,
    modifiedOn:'2026-11-30',
    updated:t(
      'Dernière mise à jour : 30 novembre 2026. Les textes et les portails peuvent changer. Relisez la source officielle avant de décider.',
      'Last updated: 30 November 2026. Statutes and portals can change. Read the official source again before you decide.',
      'آخر تحيين: 30 نوفمبر 2026. قد تتغير النصوص والبوابات. أعيدوا قراءة المصدر الرسمي قبل القرار.'
    ),
    title:t(
      'Bureau de liaison au Maroc 2026',
      'A liaison office in Morocco in 2026',
      'مكتب ارتباط بالمغرب 2026'
    ),
    description:t(
      'L’instruction de change de 2026 nomme le bureau de liaison parmi les formes d’investissement étranger au Maroc. Elle définit la succursale, pas ce bureau. Ce guide ne lui ajoute ni activité interdite ni délai. Le cabinet ne l’ouvre pas.',
      'The 2026 exchange instruction names a liaison office among the forms of foreign investment in Morocco. It defines the branch, not that office. This guide adds neither a forbidden activity nor a deadline. The firm does not open it.',
      'منشور الصرف لسنة 2026 يسمي مكتب الارتباط بين أشكال الاستثمار الأجنبي بالمغرب. وهو يعرّف الفرع، لا هذا المكتب. ولا يضيف هذا الدليل نشاطاً ممنوعاً ولا أجلاً. والمكتب الخاص لا يفتحه.'
    ),
    sections:[
      {
        heading:t('Deux bureaux, deux sens', 'Two offices, two directions', 'مكتبان، اتجاهان'),
        paragraphs:[
          t(
            'L’Office des Changes a publié l’Instruction générale des opérations de change 2026. Sa page dit que les dispositions entrent en vigueur le 1er janvier 2026. Dans cette instruction, les mots « bureau de liaison » servent deux fois, dans deux sens qu’il ne faut pas mélanger. L’article 170 vise l’investissement étranger au Maroc. L’une de ses formes est la création d’une succursale ou d’un bureau de représentation ou de liaison. Plus loin, l’instruction vise l’investissement d’une personne morale marocaine à l’étranger. L’une de ses formes est l’ouverture de bureaux de liaison, de représentation ou de succursales hors du Maroc. Cette page traite d’abord du bureau ouvert au Maroc par une société étrangère. Le régime du bureau ouvert à l’étranger par une société marocaine est un autre chapitre, plus bas.',
            'The Foreign Exchange Office published the General Instruction on Foreign Exchange Operations 2026. Its page says the provisions take effect on 1 January 2026. In that instruction, the words “liaison office” are used twice, in two directions that must not be mixed. Article 170 covers foreign investment in Morocco. One of its forms is the creation of a branch or of a representation or liaison office. Later, the instruction covers investment abroad by a Moroccan legal person. One of its forms is the opening of liaison offices, representation offices or branches outside Morocco. This page deals first with the office opened in Morocco by a foreign company. The regime of the office opened abroad by a Moroccan company is another chapter, further down.',
            'أصدر مكتب الصرف المنشور العام لعمليات الصرف 2026. وتقول صفحته إن المقتضيات تدخل حيز التنفيذ في فاتح يناير 2026. وفي هذا المنشور، تُستعمل عبارة «مكتب ارتباط» مرتين، في اتجاهين لا يجوز خلطهما. والمادة 170 تخص الاستثمار الأجنبي بالمغرب. وأحد أشكاله إحداث فرع أو مكتب تمثيل أو ارتباط. ثم يخص المنشور استثمار شخص معنوي مغربي بالخارج. وأحد أشكاله فتح مكاتب ارتباط أو تمثيل أو فروع خارج المغرب. وتعالج هذه الصفحة أولاً المكتب الذي تفتحه شركة أجنبية بالمغرب. ونظام المكتب الذي تفتحه شركة مغربية بالخارج باب آخر، في الأسفل.'
          ),
          t(
            'La même liste figure sur la foire aux questions de l’Office : création d’une succursale ou d’un bureau de représentation ou de liaison. Le [guide de la filiale et de la succursale](guides/filiale-ou-succursale-maroc) et les pages françaises sur la [succursale](/fr/guides/succursale-au-maroc/) et la [succursale d’une société étrangère](/fr/guides/succursale-dune-societe-etrangere/) traitent de la succursale. Ils ne définissent pas le bureau de liaison. Cette page ne recopie pas ces guides.',
            'The same list appears on the Office’s questions page: creation of a branch or of a representation or liaison office. The [subsidiary and branch guide](guides/filiale-ou-succursale-maroc) and the French pages on the [branch](/fr/guides/succursale-au-maroc/) and the [branch of a foreign company](/fr/guides/succursale-dune-societe-etrangere/) deal with the branch. They do not define the liaison office. This page does not copy those guides.',
            'واللائحة نفسها في أسئلة مكتب الصرف: إحداث فرع أو مكتب تمثيل أو ارتباط. ويعالج [دليل الشركة التابعة والفرع](guides/filiale-ou-succursale-maroc) والصفحتان الفرنسيتان عن [الفرع](/fr/guides/succursale-au-maroc/) و[فرع شركة أجنبية](/fr/guides/succursale-dune-societe-etrangere/) الفرع. وهما لا يعرّفان مكتب الارتباط. وهذه الصفحة لا تنسخ تلك الأدلة.'
          )
        ]
      },
      {
        heading:t('Ce que l’instruction définit', 'What the instruction defines', 'ما يعرّفه المنشور'),
        paragraphs:[
          t(
            'L’article 170 entend par investissement étranger au Maroc une opération par laquelle une personne morale étrangère, une personne physique de nationalité étrangère résidente ou non résidente, ou une personne physique de nationalité marocaine résidant à l’étranger, constitue un avoir financier ou réel au Maroc. Lorsqu’il est financé en devises selon l’article 173, cet investissement bénéficie d’un régime de convertibilité. L’instruction dit que ce régime garantit la liberté de transférer les revenus produits par l’investissement, le produit de cession ou de liquidation, le remboursement en principal des avances en compte courant d’associés et des prêts apparentés contractés en devises selon l’instruction, et le produit de cession ou de liquidation issu d’une dévolution successorale. Elle ne dit pas que tout mouvement d’argent est libre. Le transfert visé est celui de ces produits, et seulement lorsque le financement en devises est celui de l’article 173.',
            'Article 170 means by foreign investment in Morocco an operation by which a foreign legal person, a foreign natural person who is resident or non-resident, or a Moroccan natural person living abroad, creates a financial or real asset in Morocco. When it is financed in foreign currency under article 173, that investment benefits from a convertibility regime. The instruction says this regime guarantees freedom to transfer the income produced by the investment, the proceeds of sale or liquidation, the principal repayment of partners’ current-account advances and of related loans taken out in foreign currency under the instruction, and the sale or liquidation proceeds coming from an inheritance. It does not say that every movement of money is free. The transfer it covers is that of these proceeds, and only when the foreign-currency financing is that of article 173.',
            'تقصد المادة 170 بالاستثمار الأجنبي بالمغرب عملية يكوّن بها شخص معنوي أجنبي، أو شخص ذاتي أجنبي مقيم أو غير مقيم، أو شخص ذاتي مغربي مقيم بالخارج، أصلاً مالياً أو عينياً بالمغرب. وإذا مُوّل بالعملة حسب المادة 173، يستفيد هذا الاستثمار من نظام للقابلية للتحويل. ويقول المنشور إن هذا النظام يضمن حرية تحويل المداخيل التي ينتجها الاستثمار، وحصيلة التفويت أو التصفية، وتسديد أصل التسبيقات في الحساب الجاري للشركاء والقروض المرتبطة المبرمة بالعملة حسب المنشور، وحصيلة التفويت أو التصفية الآتية من انتقال الإرث. وهو لا يقول إن كل حركة مال حرة. والتحويل المقصود هو تحويل هذه الحصائل، وفقط حين يكون التمويل بالعملة هو تمويل المادة 173.'
          ),
          t(
            'Les définitions de l’instruction donnent un sens à « succursale » : toute entité créée par une société étrangère en vue d’exercer une activité au Maroc, sans personnalité juridique distincte de la société mère. Elle ajoute qu’il s’agit soit d’une succursale imposée sur le plan fiscal comme une société de droit marocain, soit d’une succursale qui ne l’est pas. Le même glossaire ne donne pas de définition séparée du bureau de liaison ni du bureau de représentation. Nommer le bureau dans la liste de l’article 170 ne dit donc pas quelles opérations il peut faire, ni qu’il est une succursale, ni qu’il en est dispensé. Ce guide n’ajoute pas cette règle.',
            'The instruction’s definitions give a meaning to “branch”: any entity created by a foreign company in order to carry on an activity in Morocco, without a legal personality separate from the parent company. It adds that this is either a branch taxed as a Moroccan company, or a branch that is not. The same glossary does not give a separate definition of the liaison office or of the representation office. Naming the office in the article 170 list therefore does not say which operations it may carry out, nor that it is a branch, nor that it is excused from being one. This guide does not add that rule.',
            'تعاريف المنشور تعطي معنى لـ«الفرع»: كل كيان تحدثه شركة أجنبية لمزاولة نشاط بالمغرب، دون شخصية اعتبارية مستقلة عن الشركة الأم. ويضيف أنه إما فرع يُفرض جبائياً كشركة خاضعة للقانون المغربي، وإما فرع لا يُفرض كذلك. والمعجم نفسه لا يعطي تعريفاً مستقلاً لمكتب الارتباط ولا لمكتب التمثيل. وتسمية المكتب في لائحة المادة 170 لا تقول إذن أي عمليات يجوز له أن يقوم بها، ولا أنه فرع، ولا أنه معفى من أن يكون فرعاً. ولا يضيف هذا الدليل هذه القاعدة.'
          )
        ]
      },
      {
        heading:t('Les comptes et le financement', 'Accounts and financing', 'الحسابات والتمويل'),
        paragraphs:[
          t(
            'L’article 173 décrit les modes de financement en devises des opérations de l’article 170. Le texte lu cite, parmi ces modes, le règlement selon l’article 11, la consolidation de comptes courants d’associés déjà financés selon cet article, y compris les intérêts et les dividendes transférables, l’incorporation de réserves et de reports à nouveau, la consolidation de créances commerciales nées d’importations non encore réglées, la consolidation de créances de brevets ou de licences non encore réglées, l’apport en nature financé en devises ou en dirhams convertibles, et l’utilisation des disponibilités de comptes convertibles à terme dans les conditions qu’il écrit. Il ajoute que, pour les investissements financés par ces disponibilités, le régime de convertibilité s’applique dans un délai de deux années après leur réalisation. Ce délai est celui de ce mode de financement. Ce n’est pas un délai d’ouverture du bureau, que l’instruction ne fixe pas dans les pages lues.',
            'Article 173 describes the foreign-currency financing methods for the operations in article 170. The text read cites, among those methods, settlement under article 11, the consolidation of partners’ current accounts already financed under that article, including the interest and the transferable dividends, the incorporation of reserves and retained earnings, the consolidation of trade receivables arising from imports not yet settled, the consolidation of patent or licence receivables not yet settled, a contribution in kind financed in foreign currency or convertible dirhams, and the use of the balances of forward convertible accounts on the conditions it states. It adds that, for investments financed by those balances, the convertibility regime applies within two years after they are carried out. That time belongs to this financing method. It is not a time for opening the office, which the instruction does not set in the pages read.',
            'تصف المادة 173 طرق التمويل بالعملة لعمليات المادة 170. ويذكر النص المقروء، من بين هذه الطرق، التسوية حسب المادة 11، وإدماج الحسابات الجارية للشركاء الممولة سلفاً حسب هذه المادة، بما فيها الفوائد والأرباح القابلة للتحويل، وإدماج الاحتياطيات والأرباح المرحلة، وإدماج الديون التجارية الناشئة عن واردات لم تُسوَّ بعد، وإدماج ديون البراءات أو الرخص التي لم تُسوَّ بعد، والتقديم العيني الممول بالعملة أو بالدراهم القابلة للتحويل، واستعمال أرصدة الحسابات القابلة للتحويل لأجل وفق الشروط التي يكتبها. ويضيف أن الاستثمارات الممولة بهذه الأرصدة يسري عليها نظام القابلية للتحويل خلال أجل سنتين بعد إنجازها. وهذا الأجل يخص طريقة التمويل هذه. وهو ليس أجل فتح المكتب، والمنشور لا يحدده في الصفحات المقروءة.'
          ),
          t(
            'L’article 228 autorise les banques à ouvrir des comptes en devises et des comptes en dirhams convertibles au nom, notamment, des personnes morales étrangères et de leurs représentations au Maroc. Ces comptes ne doivent pas fonctionner en position débitrice. L’exception que l’instruction écrit vise une ligne de crédit accordée à une société installée dans une zone d’accélération industrielle. Elle ne vise pas, dans le texte lu, le bureau de liaison. Les opérations au crédit et au débit sont celles que l’article énumère, dont les virements venus de l’étranger et, au débit, tout règlement au Maroc ou vers l’étranger, y compris les retraits de billets. Le versement de billets étrangers est soumis aux pièces que l’article exige. Ce guide ne transforme pas cette liste en une autorisation générale de dépenser.',
            'Article 228 allows banks to open foreign-currency accounts and convertible-dirham accounts in the name, among others, of foreign legal persons and their representations in Morocco. Those accounts must not run a debit balance. The exception the instruction writes concerns a credit line granted to a company located in an industrial acceleration zone. In the text read, it does not concern the liaison office. The credit and debit operations are those the article lists, including transfers from abroad and, on the debit side, any settlement in Morocco or abroad, including cash withdrawals. Paying in foreign banknotes is subject to the documents the article requires. This guide does not turn that list into a general permission to spend.',
            'تجيز المادة 228 للبنوك فتح حسابات بالعملة وحسابات بالدراهم القابلة للتحويل باسم، من بين آخرين، الأشخاص المعنويين الأجانب وتمثيلياتهم بالمغرب. ويجب ألا تعمل هذه الحسابات برصيد مدين. والاستثناء الذي يكتبه المنشور يخص خطاً ائتمانياً ممنوحاً لشركة مستقرة في منطقة تسريع صناعي. وهو لا يخص، في النص المقروء، مكتب الارتباط. وعمليات الدائن والمدين هي التي تعدها المادة، ومنها التحويلات الآتية من الخارج، وفي المدين كل تسوية بالمغرب أو نحو الخارج، بما فيها سحوبات الأوراق. وإيداع الأوراق الأجنبية خاضع للوثائق التي تقتضيها المادة. ولا يحوّل هذا الدليل هذه اللائحة إلى إذن عام بالإنفاق.'
          )
        ]
      },
      {
        heading:t('L’impôt ne nomme pas le bureau', 'Tax law does not name the office', 'الضريبة لا تسمي المكتب'),
        paragraphs:[
          t(
            'L’édition 2022 du Code général des impôts, mise en ligne par la Direction générale des impôts, ne contient pas, dans le texte lu, les mots « bureau de liaison ». L’article 2, I, 5°, rend passibles de l’impôt sur les sociétés les établissements des sociétés non résidentes ou des groupements de ces sociétés. L’article 5, I, impose les sociétés, qu’elles aient ou non un siège au Maroc, pour les produits, bénéfices et revenus qui se rapportent aux biens qu’elles possèdent, à l’activité qu’elles exercent et aux opérations lucratives qu’elles réalisent au Maroc, même à titre occasionnel, ainsi que pour ceux dont une convention attribue le droit d’imposition au Maroc. L’article 5, II, ajoute une imposition des produits bruts de l’article 15 perçus par une société non résidente en contrepartie de travaux ou de services, y compris pour le compte de ses propres succursales ou établissements au Maroc. Il écarte cette règle lorsque les travaux ou les services sont faits au Maroc par une succursale ou un établissement, sans intervention du siège étranger : ces rémunérations entrent alors dans le résultat fiscal de la succursale ou de l’établissement, imposé comme une société de droit marocain. Le code parle de succursale et d’établissement. Il ne dit pas que l’étiquette « bureau de liaison » sort de ces articles.',
            'The 2022 edition of the General Tax Code, published online by the General Tax Directorate, does not contain, in the text read, the words “liaison office”. Article 2, I, 5°, makes the establishments of non-resident companies, or of groups of those companies, subject to corporate tax. Article 5, I, taxes companies, whether or not they have a registered office in Morocco, on the products, profits and income relating to the property they own, the activity they carry on and the profit-making operations they carry out in Morocco, even occasionally, and on those for which a treaty gives Morocco the taxing right. Article 5, II, adds a tax on the gross products in article 15 received by a non-resident company in return for works or services, including for its own branches or establishments in Morocco. It sets that rule aside when the works or services are done in Morocco by a branch or an establishment, without intervention by the foreign head office: those payments then enter the tax result of the branch or the establishment, taxed as a Moroccan company. The code speaks of a branch and of an establishment. It does not say that the label “liaison office” falls outside these articles.',
            'طبعة 2022 من المدونة العامة للضرائب، التي نشرتها المديرية العامة للضرائب، لا تتضمن، في النص المقروء، عبارة «مكتب ارتباط». والمادة 2، أولاً، 5، تجعل مؤسسات الشركات غير المقيمة أو مجموعات هذه الشركات خاضعة للضريبة على الشركات. والمادة 5، أولاً، تفرض الشركات، سواء كان لها مقر بالمغرب أم لا، عن النواتج والأرباح والمداخيل المتعلقة بالأملاك التي تملكها، والنشاط الذي تزاوله، والعمليات الربحية التي تنجزها بالمغرب، ولو بصفة عرضية، وكذا عما تمنح اتفاقيةٌ المغربَ حق فرضه. وتضيف المادة 5، ثانياً، فرضاً على النواتج الإجمالية في المادة 15 التي تقبضها شركة غير مقيمة مقابل أشغال أو خدمات، بما في ذلك لحساب فروعها أو مؤسساتها بالمغرب. وتستبعد هذه القاعدة حين تُنجز الأشغال أو الخدمات بالمغرب من فرع أو مؤسسة، دون تدخل المقر الأجنبي: فتدخل هذه المكافآت آنذاك في النتيجة الجبائية للفرع أو المؤسسة، وتُفرض كشركة خاضعة للقانون المغربي. والمدونة تتكلم عن فرع ومؤسسة. وهي لا تقول إن وصف «مكتب ارتباط» يخرج من هذه المواد.'
          ),
          t(
            'La page des procédures de la Direction générale des impôts a une rubrique « Cas des établissements stables ». Elle demande alors le formulaire AAC050, une copie du bail ou de l’acte d’acquisition enregistré, ou de l’acte de domiciliation, une copie des statuts de la société mère, traduits le cas échéant, une copie du procès-verbal de création de l’établissement stable, une copie du marché, et une copie de la carte d’identité, du passeport ou de la carte de séjour du représentant. Cette liste est celle de ce cas. Elle ne dit pas que tout bureau de liaison est un établissement stable, ni qu’un marché est toujours exigé. La page de l’impôt sur les sociétés renvoie au code. Une édition plus récente peut déplacer un article : la Direction annonce ses éditions sur son portail. Relisez l’édition en vigueur. Ce guide ne fixe aucun taux.',
            'The General Tax Directorate’s procedures page has a section “Stable establishments”. It then asks for form AAC050, a copy of the registered lease or acquisition deed, or of the domiciliation deed, a copy of the parent company’s constitution, translated where needed, a copy of the minutes creating the stable establishment, a copy of the contract, and a copy of the identity card, passport or residence card of the representative. That list belongs to that case. It does not say that every liaison office is a stable establishment, nor that a contract is always required. The corporate-tax page refers back to the code. A later edition can move an article: the Directorate announces its editions on its portal. Reread the edition in force. This guide sets no rate.',
            'لصفحة إجراءات المديرية العامة للضرائب باب «حالة المؤسسات المستقرة». وتطلب آنذاك المطبوع AAC050، ونسخة من عقد الكراء أو الاقتناء المسجل، أو من عقد التوطين، ونسخة من النظام الأساسي للشركة الأم، مترجمة عند الاقتضاء، ونسخة من محضر إحداث المؤسسة المستقرة، ونسخة من الصفقة، ونسخة من بطاقة التعريف أو جواز السفر أو بطاقة الإقامة للممثل. وهذه اللائحة تخص هذه الحالة. وهي لا تقول إن كل مكتب ارتباط مؤسسة مستقرة، ولا إن الصفقة مطلوبة دائماً. وصفحة الضريبة على الشركات تحيل على المدونة. وقد تنقل طبعة أحدث مادة: والمديرية تعلن طبعاتها في بوابتها. أعيدوا قراءة الطبعة السارية. ولا يحدد هذا الدليل أي سعر.'
          )
        ]
      },
      {
        heading:t('Le registre vise la succursale', 'The register covers the branch', 'السجل يخص الفرع'),
        paragraphs:[
          t(
            'Les directives de l’OMPIC d’octobre 2019 pour l’examen d’une demande de certificat négatif reproduisent l’article 37 de la loi n° 15-95 formant Code de commerce. Dans cette reproduction, doivent se faire immatriculer au registre du commerce les personnes physiques et morales, marocaines ou étrangères, qui exercent une activité commerciale sur le territoire du Royaume. L’obligation s’impose en outre à toute succursale ou agence d’une entreprise marocaine ou étrangère, à toute représentation commerciale ou agence commerciale d’un État, d’une collectivité ou d’un établissement public étranger, aux établissements publics marocains à caractère industriel ou commercial lorsque leur loi le prévoit, et à tout groupement d’intérêt économique. Le bureau de liaison d’une société privée n’est pas nommé dans cet extrait. La succursale et l’agence le sont. Si la présence est une succursale ou une agence, l’article reproduit la vise. Si elle est seulement appelée bureau de liaison, cet extrait ne lui donne pas de régime propre, et il ne l’en dispense pas non plus. Le texte consolidé du code se relit sur le portail Adala et au Bulletin officiel, sur le site du secrétariat général du gouvernement : une loi postérieure à octobre 2019 peut avoir déplacé l’article.',
            'OMPIC’s October 2019 guidelines for examining a negative-certificate application reproduce article 37 of Law 15-95, the Commercial Code. In that reproduction, natural and legal persons, Moroccan or foreign, who carry on a commercial activity in the Kingdom must be entered in the trade register. The duty also covers every branch or agency of a Moroccan or foreign enterprise, every commercial representation or commercial agency of a foreign state, local authority or public establishment, Moroccan public establishments of an industrial or commercial character when their statute so provides, and every economic interest grouping. The liaison office of a private company is not named in that extract. The branch and the agency are. If the presence is a branch or an agency, the reproduced article covers it. If it is only called a liaison office, that extract gives it no regime of its own, and it does not excuse it either. The consolidated text of the code is reread on the Adala portal and in the Official Gazette, on the General Secretariat of the Government’s site: a statute later than October 2019 may have moved the article.',
            'توجيهات المكتب المغربي للملكية الصناعية والتجارية لشهر أكتوبر 2019 لفحص طلب الشهادة السلبية تنقل المادة 37 من القانون رقم 15.95 بمثابة مدونة التجارة. وفي هذا النقل، يجب تقييد الأشخاص الذاتيين والمعنويين، المغاربة أو الأجانب، الذين يزاولون نشاطاً تجارياً في تراب المملكة، في السجل التجاري. ويسري الواجب أيضاً على كل فرع أو وكالة لمقاولة مغربية أو أجنبية، وعلى كل تمثيلية تجارية أو وكالة تجارية لدولة أو جماعة أو مؤسسة عمومية أجنبية، وعلى المؤسسات العمومية المغربية ذات الطابع الصناعي أو التجاري حين ينص قانونها على ذلك، وعلى كل تجمع ذي نفع اقتصادي. ومكتب ارتباط شركة خاصة غير مسمى في هذا المقتطف. والفرع والوكالة مسميان. وإذا كان الحضور فرعاً أو وكالة، فالمادة المنقولة تشمله. وإذا سُمي فقط مكتب ارتباط، فهذا المقتطف لا يعطيه نظاماً خاصاً، ولا يعفيه أيضاً. ويُعاد قراءة النص المحين للمدونة في بوابة عدالة وفي الجريدة الرسمية، في موقع الأمانة العامة للحكومة: فقد تنقل مادةً قانونٌ لاحق لأكتوبر 2019.'
          ),
          t(
            'La page de l’OMPIC sur la création dit, pour une société, que l’immatriculation au registre se fait dans les trois mois qui suivent la création, et, pour un commerçant, dans les trois mois qui suivent l’ouverture de l’établissement ou l’acquisition du fonds. Ces phrases visent la société et le commerçant. Elles ne répètent pas, dans le texte lu, un délai propre au bureau de liaison. Le portail des centres régionaux d’investissement oriente l’investisseur. Les pages lues n’y décrivent pas une procédure réservée à ce bureau. Ni l’OMPIC, ni un centre régional, ni le cabinet ne « délivrent » le bureau.',
            'OMPIC’s company-formation page says, for a company, that entry in the register is made within three months after formation, and, for a merchant, within three months after the establishment opens or the business is acquired. Those sentences concern the company and the merchant. In the text read, they do not repeat a deadline of their own for the liaison office. The regional investment centres’ portal guides the investor. The pages read do not describe a procedure there that is reserved for this office. Neither OMPIC, nor a regional centre, nor the firm “issues” the office.',
            'تقول صفحة المكتب عن التأسيس، بالنسبة إلى شركة، إن التقييد في السجل يتم خلال ثلاثة أشهر من التأسيس، وبالنسبة إلى تاجر، خلال ثلاثة أشهر من فتح المؤسسة أو اقتناء الأصل. وهذه الجمل تخص الشركة والتاجر. وهي لا تكرر، في النص المقروء، أجلاً خاصاً بمكتب الارتباط. وبوابة المراكز الجهوية للاستثمار توجه المستثمر. والصفحات المقروءة لا تصف فيها إجراءاً محفوظاً لهذا المكتب. لا المكتب المغربي، ولا مركز جهوي، ولا المكتب الخاص «يسلم» هذا المكتب.'
          )
        ]
      },
      {
        heading:t('Le bureau marocain ouvert à l’étranger', 'The Moroccan office opened abroad', 'المكتب المغربي المفتوح بالخارج'),
        paragraphs:[
          t(
            'Il ne faut pas appliquer au bureau ouvert au Maroc les plafonds écrits pour l’autre sens. Pour une personne morale marocaine inscrite au registre du commerce, l’instruction définit l’investissement à l’étranger comme celui qui consolide et développe son activité et établit un intérêt économique durable, hors des zones d’accélération industrielle et des places financières offshore sises au Maroc. Elle exige au moins trois années d’activité. Elle exige que les comptes soient certifiés sans réserve par un commissaire aux comptes. L’investissement doit être en rapport avec l’activité, la consolider et la développer, et ne pas porter sur des placements ni sur des biens immobiliers. L’ouverture de bureaux de liaison, de représentation ou de succursales est l’une des formes. Les dotations peuvent couvrir les équipements d’exploitation et les frais de fonctionnement de ces bureaux. Le montant que les banques peuvent transférer, par personne morale résidente et par année civile, pour les opérations définies à l’article 178, peut atteindre 200 000 000 de dirhams. Les transferts se font au fur et à mesure de l’avancement et selon le besoin réel. Les revenus et le produit de cession ou de liquidation sont rapatriés et cédés sur le marché des changes dans les trente jours de leur mise en paiement. Les prêts et avances en compte courant d’associés sont rapatriés dans un délai maximum de cinq ans à compter de leur octroi, sauf incorporation au capital dans les conditions de l’article 180. Ce plafond et ces délais sont ceux de l’investissement marocain à l’étranger. Ils ne sont pas, dans le texte lu, ceux d’un bureau de liaison ouvert au Maroc.',
            'The ceilings written for the other direction must not be applied to the office opened in Morocco. For a Moroccan legal person entered in the trade register, the instruction defines investment abroad as investment that consolidates and develops its activity and creates a lasting economic interest, outside the industrial acceleration zones and the offshore financial centres located in Morocco. It requires at least three years of activity. It requires the accounts to be certified without reservation by a statutory auditor. The investment must relate to the activity, consolidate and develop it, and not concern portfolio investment or real property. Opening liaison offices, representation offices or branches is one of the forms. The endowments may cover the operating equipment and the running costs of those offices. The amount the banks may transfer, per resident legal person and per calendar year, for the operations defined in article 178, may reach 200,000,000 dirhams. Transfers are made as the project advances and according to the real need. Income and the proceeds of sale or liquidation are repatriated and sold on the foreign-exchange market within thirty days of being made payable. Loans and partners’ current-account advances are repatriated within a maximum of five years from when they were granted, unless they are incorporated into capital on the conditions in article 180. That ceiling and those times belong to Moroccan investment abroad. In the text read, they are not those of a liaison office opened in Morocco.',
            'لا يجوز تطبيق السقوف المكتوبة للاتجاه الآخر على المكتب المفتوح بالمغرب. وبالنسبة إلى شخص معنوي مغربي مقيد في السجل التجاري، يعرّف المنشور الاستثمار بالخارج بأنه الذي يعزز نشاطه وينمّيه ويقيم مصلحة اقتصادية دائمة، خارج مناطق التسريع الصناعي والمراكز المالية البعيدة عن الشاطئ الموجودة بالمغرب. ويشترط ثلاث سنوات من النشاط على الأقل. ويشترط أن تكون الحسابات مصادقاً عليها دون تحفظ من مدقق حسابات. ويجب أن يكون الاستثمار مرتبطاً بالنشاط، وأن يعززه وينمّيه، وألا ينصب على توظيفات ولا على عقارات. وفتح مكاتب ارتباط أو تمثيل أو فروع أحد الأشكال. ويمكن أن تغطي الاعتمادات معدات الاستغلال ومصاريف تسيير هذه المكاتب. والمبلغ الذي يجوز للبنوك تحويله، عن كل شخص معنوي مقيم وعن كل سنة مدنية، للعمليات المعرّفة في المادة 178، يمكن أن يبلغ 200 000 000 درهم. وتتم التحويلات بحسب تقدم المشروع وحسب الحاجة الحقيقية. وتُعاد المداخيل وحصيلة التفويت أو التصفية وتُباع في سوق الصرف خلال ثلاثين يوماً من تاريخ استحقاق دفعها. وتُعاد القروض وتسبيقات الحساب الجاري للشركاء في أجل أقصاه خمس سنوات من تاريخ منحها، ما لم تُدمج في الرأسمال وفق شروط المادة 180. وهذا السقف وهذه الآجال تخص الاستثمار المغربي بالخارج. وهي ليست، في النص المقروء، آجال مكتب ارتباط مفتوح بالمغرب.'
          )
        ]
      },
      {
        heading:t('Ce qu’un cabinet privé peut faire', 'What a private firm can do', 'ما يمكن لمكتب خاص أن يفعله'),
        paragraphs:[
          t(
            'Felexia Conseils est un cabinet privé de conseil à Marrakech. Il peut aider à lire l’article 170, à distinguer le bureau de liaison de la succursale définie par l’instruction, et à préparer les questions pour l’Office des Changes, la direction des impôts et le greffe. Il n’ouvre pas le bureau. Il ne l’inscrit pas au registre. Il ne délivre aucun acte de l’Office, de l’OMPIC ni de l’administration fiscale. Le portail des centres régionaux d’investissement n’est pas le cabinet.',
            'Felexia Conseils is a private advisory firm in Marrakech. It can help read article 170, separate the liaison office from the branch defined by the instruction, and prepare the questions for the Foreign Exchange Office, the tax directorate and the court registry. It does not open the office. It does not enter it in the register. It does not issue any act of the Office, of OMPIC or of the tax administration. The regional investment centres’ portal is not the firm.',
            'Felexia Conseils مكتب خاص للاستشارة بمراكش. ويمكنه المساعدة على قراءة المادة 170، وعلى تمييز مكتب الارتباط من الفرع الذي يعرّفه المنشور، وعلى تحضير الأسئلة لمكتب الصرف ومديرية الضرائب وكتابة الضبط. وهو لا يفتح المكتب. ولا يقيده في السجل. ولا يسلم أي محرر للمكتب ولا للمكتب المغربي للملكية الصناعية والتجارية ولا للإدارة الضريبية. وبوابة المراكز الجهوية ليست هذا المكتب.'
          ),
          t(
            'Le périmètre se fixe dans un devis, après lecture du dossier. Aucun honoraire n’est indiqué ici. La page [contact](contact) sert à demander un échange. N’y déposez pas les identifiants d’un téléservice. Apportez la situation : société étrangère qui veut une présence au Maroc, ou société marocaine qui veut un bureau à l’étranger, et l’activité envisagée.',
            'The scope is set in a quote, after the file is read. No fee is stated here. The [contact](contact) page is for requesting a conversation. Do not put online-service identifiers in it. Bring the situation: a foreign company that wants a presence in Morocco, or a Moroccan company that wants an office abroad, and the activity envisaged.',
            'يُحدد النطاق في عرض، بعد قراءة الملف. ولا تُذكر هنا أي أتعاب. وصفحة [الاتصال](contact) لطلب حوار. ولا تضعوا فيها معرّفات خدمة عن بعد. أحضروا الوضعية: شركة أجنبية تريد حضوراً بالمغرب، أو شركة مغربية تريد مكتباً بالخارج، والنشاط المقصود.'
          )
        ]
      }
    ],
    faqs:[
      {
        q:t('Le bureau de liaison est-il une succursale ?', 'Is a liaison office a branch?', 'هل مكتب الارتباط فرع؟'),
        a:t('L’article 170 les nomme côte à côte : succursale, ou bureau de représentation ou de liaison. L’instruction définit seulement la succursale. Elle ne dit pas que les deux mots sont le même régime.', 'Article 170 names them side by side: a branch, or a representation or liaison office. The instruction defines only the branch. It does not say that the two words are the same regime.', 'المادة 170 تسميهما جنباً إلى جنب: فرع، أو مكتب تمثيل أو ارتباط. والمنشور يعرّف الفرع فقط. وهو لا يقول إن الكلمتين نظام واحد.')
      },
      {
        q:t('Le nom « bureau de liaison » dispense-t-il de l’impôt ?', 'Does the name “liaison office” remove the tax?', 'هل اسم «مكتب ارتباط» يعفي من الضريبة؟'),
        a:t('Non, pas dans le code lu. L’édition 2022 ne contient pas ces mots. L’article 5 impose l’activité et les opérations lucratives réalisées au Maroc. L’étiquette ne remplace pas cet article.', 'No, not in the code read. The 2022 edition does not contain those words. Article 5 taxes the activity and the profit-making operations carried out in Morocco. The label does not replace that article.', 'لا، ليس في المدونة المقروءة. فطبعة 2022 لا تتضمن هذه الكلمات. والمادة 5 تفرض النشاط والعمليات الربحية المنجزة بالمغرب. والوصف لا يحل محل هذه المادة.')
      },
      {
        q:t('Quel délai l’instruction fixe-t-elle pour ouvrir le bureau au Maroc ?', 'What deadline does the instruction set for opening the office in Morocco?', 'أي أجل يحدده المنشور لفتح المكتب بالمغرب؟'),
        a:t('Aucun, dans les articles lus sur l’investissement étranger au Maroc. Le délai de deux années vise un mode de financement par des comptes convertibles à terme. Les délais de trente jours et de cinq ans, et le plafond de 200 000 000 de dirhams, visent l’investissement marocain à l’étranger.', 'None, in the articles read on foreign investment in Morocco. The two-year period concerns a financing method that uses forward convertible accounts. The periods of thirty days and of five years, and the ceiling of 200,000,000 dirhams, concern Moroccan investment abroad.', 'لا أجل، في المواد المقروءة عن الاستثمار الأجنبي بالمغرب. وأجل السنتين يخص طريقة تمويل بحسابات قابلة للتحويل لأجل. وآجال الثلاثين يوماً والخمس سنوات، وسقف 200 000 000 درهم، تخص الاستثمار المغربي بالخارج.')
      },
      {
        q:t('Faut-il immatriculer le bureau parce qu’il s’appelle ainsi ?', 'Must the office be registered because of its name?', 'هل يجب تقييد المكتب لأنه سُمي كذلك؟'),
        a:t('L’article 37, tel que l’OMPIC le reproduisait en octobre 2019, vise l’activité commerciale et, en outre, toute succursale ou agence. Il ne nomme pas le bureau de liaison. Il ne crée pas non plus une dispense. Le greffe et le texte consolidé disent ce qu’il en est ce jour-là.', 'Article 37, as OMPIC reproduced it in October 2019, covers commercial activity and, in addition, every branch or agency. It does not name the liaison office. It does not create an exemption either. The registry and the consolidated text say what applies on the day.', 'المادة 37، كما نقلها المكتب المغربي في أكتوبر 2019، تخص النشاط التجاري، وفوق ذلك كل فرع أو وكالة. وهي لا تسمي مكتب الارتباط. وهي لا تنشئ إعفاء أيضاً. وكتابة الضبط والنص المحين يقولان ما يسري ذلك اليوم.')
      },
      {
        q:t('Le cabinet ouvre-t-il le bureau ?', 'Does the firm open the office?', 'هل يفتح المكتب الخاص هذا المكتب؟'),
        a:t('Non. Felexia Conseils est un cabinet privé. Il ne se substitue pas à l’Office des Changes, à la direction des impôts, à l’OMPIC ni au greffe.', 'No. Felexia Conseils is a private firm. It does not stand in for the Foreign Exchange Office, the tax directorate, OMPIC or the registry.', 'لا. فـ Felexia Conseils مكتب خاص. وهو لا يحل محل مكتب الصرف، ولا مديرية الضرائب، ولا المكتب المغربي للملكية الصناعية والتجارية، ولا كتابة الضبط.')
      }
    ],
    links:[
      link('guides/filiale-ou-succursale-maroc', 'Filiale ou succursale', 'Subsidiary or branch', 'شركة تابعة أو فرع'),
      link('/fr/guides/succursale-au-maroc/', 'La succursale', 'The branch', 'الفرع'),
      link('/fr/guides/succursale-dune-societe-etrangere/', 'Succursale d’une société étrangère', 'Branch of a foreign company', 'فرع شركة أجنبية'),
      link('contact', 'Demander un échange', 'Request a conversation', 'طلب حوار')
    ],
    sources
  }
];
