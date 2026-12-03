const t = (fr, en, ar) => ({fr, en, ar});
const link = (path, fr, en, ar) => ({path, label:t(fr, en, ar)});
const src = (fr, en, ar, href) => ({name:t(fr, en, ar), href});

const le360 = 'https://fr.le360.ma/economie/plf-2027-la-chambre-des-conseillers-rebat-les-cartes-voici-les-principaux-amendements-adoptes-en_YOA7WZSTMZDSTM4NNTPHRLAG44/';
const medias24 = 'https://medias24.com/2026/12/02/plf-2027-la-facturation-electronique-sera-dabord-facultative-1797609/';

const sources = [
  src(
    'Le360, 1er décembre 2026, amendements au PLF 2027 adoptés en commission des finances de la Chambre des conseillers',
    'Le360, 1 December 2026, amendments to the 2027 Finance Bill adopted in the finance committee of the Chamber of Councillors',
    'لوماتان 360، 1 ديسمبر 2026، تعديلات مشروع قانون المالية 2027 المعتمدة في لجنة المالية بمجلس المستشارين',
    le360
  ),
  src(
    'Médias24, 2 décembre 2026, facturation électronique d’abord facultative',
    'Médias24, 2 December 2026, electronic invoicing optional at first',
    'ميديا 24، 2 ديسمبر 2026، الفوترة الإلكترونية اختيارية في البداية',
    medias24
  ),
  src(
    'Portail de la Direction générale des impôts',
    'General Tax Directorate portal',
    'بوابة المديرية العامة للضرائب',
    'https://www.tax.gov.ma/'
  )
];

export const lot10 = [
  {
    slug:'facture-electronique-2027',
    category:t('Fiscalité', 'Tax', 'الضريبة'),
    fiscal:true,
    modifiedOn:'2026-12-03',
    updated:t(
      'Dernière mise à jour : 3 décembre 2026. Les textes et les portails peuvent changer. Relisez la source officielle avant de décider.',
      'Last updated: 3 December 2026. Statutes and portals can change. Read the official source again before you decide.',
      'آخر تحيين: 3 ديسمبر 2026. قد تتغير النصوص والبوابات. أعيدوا قراءة المصدر الرسمي قبل القرار.'
    ),
    title:t(
      'Facture électronique en 2027 : obligatoire ou pas pour votre société ?',
      'Electronic invoicing in 2027: compulsory or not for your company?',
      'الفوترة الإلكترونية في 2027: هل هي إلزامية لشركتكم؟'
    ),
    description:t(
      'PLF 2027, en cours d’adoption. La commission des finances de la Chambre des conseillers a adopté un amendement qui rend d’abord facultative la facturation électronique. Aucun seuil chiffré et aucune date de démarrage ne figurent dans les articles lus. Le cabinet ne délivre pas la facture.',
      '2027 Finance Bill, still being adopted. The finance committee of the Chamber of Councillors adopted an amendment that first makes electronic invoicing optional. No numbered threshold and no start date appear in the articles read. The firm does not issue the invoice.',
      'مشروع قانون المالية 2027، قيد الاعتماد. اعتمدت لجنة المالية بمجلس المستشارين تعديلاً يجعل الفوترة الإلكترونية اختيارية في البداية. ولا يرد في المقالات المقروءة سقف مرقم ولا تاريخ انطلاق. والمكتب لا يصدر الفاتورة.'
    ),
    sections:[
      {
        heading:t('Ce qui a été adopté, et ce qui ne l’est pas encore', 'What was adopted, and what is not yet', 'ما اعتُمد، وما لم يصبح بعد'),
        paragraphs:[
          t(
            'PLF 2027, en cours d’adoption. Le360, le 1er décembre 2026, et Médias24, le 2 décembre 2026, rapportent un amendement adopté par la commission des finances de la Chambre des conseillers. Médias24 date cette adoption du mardi 1er décembre. Le360 écrit que les débats se sont prolongés dans la nuit de mardi à mercredi, et que le vote en séance plénière était prévu le jeudi à partir de 15 h, puis le vendredi à partir de 9 h. Aucun des deux articles ne dit que la séance plénière a voté le texte, ni qu’il est publié au Bulletin officiel. Cette page ne le tient donc pas pour une loi.',
            '2027 Finance Bill, still being adopted. Le360, on 1 December 2026, and Médias24, on 2 December 2026, report an amendment adopted by the finance committee of the Chamber of Councillors. Médias24 dates that adoption to Tuesday 1 December. Le360 writes that the debates continued into the night of Tuesday to Wednesday, and that the plenary vote was scheduled for Thursday from 3 p.m., then Friday from 9 a.m. Neither article says that the plenary sitting voted the text, or that it is published in the Official Gazette. This page therefore does not treat it as a statute.',
            'مشروع قانون المالية 2027، قيد الاعتماد. ينقل لوماتان 360، في 1 ديسمبر 2026، وميديا 24، في 2 ديسمبر 2026، تعديلاً اعتمدته لجنة المالية بمجلس المستشارين. وتؤرخ ميديا 24 هذا الاعتماد يوم الثلاثاء 1 ديسمبر. ويكتب لوماتان 360 أن النقاش امتد إلى ليل الثلاثاء-الأربعاء، وأن التصويت في الجلسة العامة كان مقرراً الخميس من الساعة 15، ثم الجمعة من الساعة 9. ولا يقول أي المقالين إن الجلسة العامة صوتت النص، ولا إنه نُشر في الجريدة الرسمية. ولذلك لا تعده هذه الصفحة قانوناً.'
          ),
          t(
            'Les deux articles disent que l’amendement revoit l’article 145-IX du Code général des impôts. Médias24 rappelle la rédaction en vigueur depuis la loi de finances 2018 : les contribuables concernés se dotent d’un système informatique de facturation répondant aux critères techniques de l’administration, selon des modalités fixées par voie réglementaire en fonction des activités de chaque secteur. La rédaction adoptée en commission leur donnerait la possibilité d’utiliser ce système pour émettre, transmettre et recevoir leurs factures électroniques. Les deux articles en tirent le caractère facultatif, dans un premier temps.',
            'Both articles say the amendment revises article 145-IX of the General Tax Code. Médias24 recalls the wording in force since the 2018 finance law: the taxpayers concerned equip themselves with a computerized invoicing system meeting the administration’s technical criteria, on terms set by regulation according to the activities of each sector. The wording adopted in committee would give them the possibility to use that system to issue, transmit and receive their electronic invoices. Both articles draw from this an optional character, at first.',
            'يقول المقالان إن التعديل يراجع المادة 145-IX من المدونة العامة للضرائب. وتذكر ميديا 24 الصيغة الجارية منذ قانون المالية 2018: يتزود الملزمون المعنيون بنظام معلوماتي للفوترة يستجيب للمعايير التقنية للإدارة، وفق كيفيات يحددها نص تنظيمي بحسب أنشطة كل قطاع. والصيغة المعتمدة في اللجنة تمنحهم إمكانية استعمال هذا النظام لإصدار فواتيرهم الإلكترونية وإرسالها وتلقيها. ويستخلص المقالان من ذلك الطابع الاختياري، في مرحلة أولى.'
          )
        ]
      },
      {
        heading:t('Qui est visé, et qui ne l’est pas de la même façon', 'Who is covered, and who is not covered in the same way', 'من هو معني، ومن ليس معنياً بالطريقة نفسها'),
        paragraphs:[
          t(
            'Médias24 vise les assujettis à l’impôt sur les sociétés, à l’impôt sur le revenu au titre des revenus professionnels imposés selon le régime du résultat net réel ou du résultat net simplifié, et les assujettis à la TVA. Le360 vise les contribuables soumis à l’impôt sur les sociétés ou à l’impôt sur le revenu au titre de leurs revenus professionnels, ainsi que les assujettis à la TVA, sans reprendre les deux régimes de résultat. Là où les deux textes diffèrent, cette page retient la précision de Médias24 et signale que Le360 est plus court.',
            'Médias24 covers taxpayers subject to corporate tax, to income tax on professional income taxed under the real-net-result regime or the simplified-net-result regime, and VAT taxpayers. Le360 covers taxpayers subject to corporate tax or to income tax on their professional income, and VAT taxpayers, without repeating the two result regimes. Where the two texts differ, this page keeps Médias24’s precision and notes that Le360 is shorter.',
            'تقصد ميديا 24 الخاضعين للضريبة على الشركات، وللضريبة على الدخل عن المداخيل المهنية المفروضة وفق نظام النتيجة الصافية الحقيقية أو النتيجة الصافية المبسطة، والخاضعين للضريبة على القيمة المضافة. ويقصد لوماتان 360 الملزمين الخاضعين للضريبة على الشركات أو للضريبة على الدخل عن مداخيلهم المهنية، وكذا الخاضعين للضريبة على القيمة المضافة، دون ذكر نظامي النتيجة. وحيث يختلف النصان، تبقي هذه الصفحة دقة ميديا 24 وتشير إلى أن لوماتان 360 أقصر.'
          ),
          t(
            'Le recours serait ensuite ouvert progressivement aux contribuables dont le chiffre d’affaires du dernier exercice clos dépasse un seuil fixé par voie réglementaire. Aucun des deux articles ne donne le montant de ce seuil. Le360 et Médias24 écrivent qu’il ne s’applique pas aux fournisseurs de l’État, des collectivités territoriales, des établissements publics et des autres personnes morales de droit public soumis à la réglementation des marchés publics. Médias24 ajoute qu’ils pourront établir leurs factures dans le système électronique avant de les transmettre à leurs clients publics, selon les modalités de cette réglementation, quel que soit leur chiffre d’affaires.',
            'Use would then be opened gradually to taxpayers whose turnover for the last closed year exceeds a threshold set by regulation. Neither article gives the amount of that threshold. Le360 and Médias24 write that it does not apply to suppliers of the State, local authorities, public establishments and other public legal persons subject to public-procurement rules. Médias24 adds that they will be able to draw up their invoices in the electronic system before sending them to their public customers, on the terms of those rules, whatever their turnover.',
            'ثم يُفتح اللجوء تدريجياً للملزمين الذين يتجاوز رقم أعمال آخر سنة مقفلة سقفاً يحدده نص تنظيمي. ولا يعطي أي المقالين مبلغ هذا السقف. ويكتب لوماتان 360 وميديا 24 أنه لا يسري على موردي الدولة والجماعات الترابية والمؤسسات العمومية وباقي أشخاص القانون العام الخاضعين لتنظيم الصفقات العمومية. وتضيف ميديا 24 أنهم سيتمكنون من إعداد فواتيرهم في النظام الإلكتروني قبل إرسالها إلى زبنائهم العموميين، وفق كيفيات هذا التنظيم، أياً كان رقم أعمالهم.'
          )
        ]
      },
      {
        heading:t('Ce que les articles ne fixent pas', 'What the articles do not set', 'ما لا تحدده المقالات'),
        paragraphs:[
          t(
            'Médias24 écrit que le directeur général des impôts avait, en avril 2026, envisagé un lancement courant 2026, en commençant par les transactions entre entreprises et en donnant la priorité aux grandes entreprises. Le même article dit que l’amendement adopté en commission ne fixe aucune date de démarrage et renvoie les modalités à un texte réglementaire. Cette page ne retient donc pas 2026 comme date d’obligation. Elle ne retient pas non plus de sanction : aucun des deux articles n’en écrit une pour le fait de ne pas utiliser le dispositif.',
            'Médias24 writes that the director-general of taxes had, in April 2026, considered a launch during 2026, starting with transactions between businesses and giving priority to large businesses. The same article says the amendment adopted in committee sets no start date and refers the terms to a regulatory text. This page therefore does not treat 2026 as a date of obligation. It also states no penalty: neither article writes one for not using the scheme.',
            'تكتب ميديا 24 أن المدير العام للضرائب كان، في أبريل 2026، قد تصور انطلاقاً خلال 2026، بدءاً بالمعاملات بين المقاولات مع إعطاء الأولوية للمقاولات الكبرى. ويقول المقال نفسه إن التعديل المعتمد في اللجنة لا يحدد أي تاريخ انطلاق ويحيل الكيفيات على نص تنظيمي. ولذلك لا تعتمد هذه الصفحة 2026 تاريخ إلزام. وهي لا تذكر أيضاً جزاءً: لا يكتب أي المقالين جزاءً عن عدم استعمال الجهاز.'
          ),
          t(
            'Médias24 attribue aussi au directeur général, toujours en avril 2026, un schéma : le fournisseur émet une facture dans un format structuré, elle est validée en temps réel puis transmise au client avec une confirmation de réception datée, et cette date doit faciliter le suivi des délais de paiement. Il indiquait que l’accès aux factures dans le système de la Direction générale des impôts devrait simplifier les dossiers de remboursement de TVA, qu’un outil gratuit en ligne était prévu pour les petites entreprises, et que les grandes entreprises pourraient transmettre les données depuis leurs logiciels. Ce schéma est celui rapporté pour avril 2026. Il n’est pas le texte de l’amendement. Le [guide déjà en ligne](guides/facturation-electronique-maroc) décrit l’état antérieur. Il ne remplace pas cet amendement.',
            'Médias24 also attributes to the director-general, still in April 2026, a scheme: the supplier issues an invoice in a structured format, it is validated in real time then sent to the customer with a dated acknowledgement of receipt, and that date is meant to help track payment times. He indicated that access to invoices in the General Tax Directorate’s system should simplify VAT refund files, that a free online tool was planned for small businesses, and that large businesses could send the data from their software. That scheme is the one reported for April 2026. It is not the text of the amendment. The [guide already online](guides/facturation-electronique-maroc) describes the earlier state. It does not replace this amendment.',
            'تنسب ميديا 24 أيضاً إلى المدير العام، دائماً في أبريل 2026، مخططاً: يصدر المورد فاتورة بصيغة مهيكلة، تُصادق في الوقت الفعلي ثم تُرسل إلى الزبون مع تأكيد تسلّم مؤرخ، وهذا التاريخ يفترض أن يسهل تتبع آجال الأداء. وكان يشير إلى أن الولوج إلى الفواتير في نظام المديرية العامة للضرائب يفترض أن يبسط ملفات استرداد الضريبة على القيمة المضافة، وأن أداة مجانية على الخط كانت مرتقبة للمقاولات الصغيرة، وأن المقاولات الكبرى يمكنها إرسال البيانات من برمجياتها. وهذا المخطط هو المروي عن أبريل 2026. وهو ليس نص التعديل. و[الدليل المنشور](guides/facturation-electronique-maroc) يصف الوضع السابق. وهو لا يعوّض هذا التعديل.'
          )
        ]
      },
      {
        heading:t('Ce que le cabinet ne fait pas', 'What the firm does not do', 'ما لا يفعله المكتب'),
        paragraphs:[
          t(
            'Felexia Conseils est un cabinet privé de conseil, non affilié à l’administration. Il n’émet pas la facture électronique à la place de votre société, il ne fixe pas le seuil réglementaire, et il ne dit pas qu’une obligation est déjà en vigueur. Il peut aider à lire si votre activité est parmi les contribuables que les deux articles visent. Aucun honoraire n’est indiqué ici. La page [conseil fiscal](conseil-fiscal) cadre un échange. Le [contact](contact) sert à le demander.',
            'Felexia Conseils is a private advisory firm, not affiliated with the administration. It does not issue the electronic invoice in place of your company, it does not set the regulatory threshold, and it does not say that an obligation is already in force. It can help read whether your activity is among the taxpayers the two articles cover. No fee is stated here. The [tax advisory](conseil-fiscal) page frames a conversation. [Contact](contact) is for requesting it.',
            'Felexia Conseils مكتب خاص للاستشارة، غير تابع للإدارة. وهو لا يصدر الفاتورة الإلكترونية بدل شركتكم، ولا يحدد السقف التنظيمي، ولا يقول إن التزاماً سارٍ بالفعل. ويمكنه المساعدة على قراءة ما إذا كان نشاطكم من الملزمين الذين يقصدهم المقالان. ولا يُذكر أي أتعاب هنا. وتؤطر صفحة [الاستشارة الضريبية](conseil-fiscal) حواراً. و[الاتصال](contact) لطلبه.'
          )
        ]
      }
    ],
    faqs:[
      {q:t('La facture électronique est-elle obligatoire en 2027 ?', 'Is electronic invoicing compulsory in 2027?', 'هل الفوترة الإلكترونية إلزامية في 2027؟'), a:t('Non, d’après les deux articles lus. L’amendement adopté en commission rend le recours d’abord facultatif. Il n’est pas encore une loi. PLF 2027, en cours d’adoption.', 'No, according to the two articles read. The amendment adopted in committee makes use optional at first. It is not yet a statute. 2027 Finance Bill, still being adopted.', 'لا، حسب المقالين المقروءين. والتعديل المعتمد في اللجنة يجعل اللجوء اختيارياً في البداية. وهو ليس قانوناً بعد. مشروع قانون المالية 2027، قيد الاعتماد.')},
      {q:t('Quel chiffre d’affaires déclenche l’obligation ?', 'What turnover triggers the obligation?', 'أي رقم أعمال يطلق الإلزام؟'), a:t('Aucun montant n’est écrit. Le seuil du dernier exercice clos sera fixé par voie réglementaire. Les fournisseurs des personnes publiques soumises aux marchés publics ne sont pas soumis à ce seuil, selon Le360 et Médias24.', 'No amount is written. The threshold for the last closed year will be set by regulation. Suppliers of public persons subject to public procurement are not subject to that threshold, according to Le360 and Médias24.', 'لا يُكتب أي مبلغ. وسيُحدد سقف آخر سنة مقفلة بنص تنظيمي. وموردو الأشخاص العموميين الخاضعين للصفقات العمومية غير خاضعين لهذا السقف، حسب لوماتان 360 وميديا 24.')},
      {q:t('Une date de démarrage est-elle fixée ?', 'Is a start date set?', 'هل حُدد تاريخ انطلاق؟'), a:t('Non dans l’amendement. Médias24 oppose cette absence à l’hypothèse d’un lancement courant 2026, formulée en avril 2026 par le directeur général des impôts. Cette page ne transforme pas cette hypothèse en échéance.', 'Not in the amendment. Médias24 contrasts that absence with the idea of a launch during 2026, stated in April 2026 by the director-general of taxes. This page does not turn that idea into a deadline.', 'لا في التعديل. وتقابل ميديا 24 هذا الغياب بفرضية انطلاق خلال 2026، قال بها المدير العام للضرائب في أبريل 2026. وهذه الصفحة لا تحول هذه الفرضية إلى أجل.')},
      {q:t('Le cabinet émet-il la facture ?', 'Does the firm issue the invoice?', 'هل يصدر المكتب الفاتورة؟'), a:t('Non. Felexia Conseils est un cabinet privé, non affilié à l’administration. La facture, si le dispositif est utilisé, est celle de votre société.', 'No. Felexia Conseils is a private firm, not affiliated with the administration. The invoice, if the scheme is used, is your company’s.', 'لا. Felexia Conseils مكتب خاص، غير تابع للإدارة. والفاتورة، إذا استُعمل الجهاز، هي فاتورة شركتكم.')}
    ],
    links:[
      link('guides/facturation-electronique-maroc', 'Facturation électronique, état antérieur', 'Electronic invoicing, the earlier state', 'الفوترة الإلكترونية، الوضع السابق'),
      link('conseil-fiscal', 'Conseil fiscal', 'Tax advisory', 'الاستشارة الضريبية'),
      link('contact', 'Demander un échange', 'Request a conversation', 'طلب حوار')
    ],
    sources
  }
];
