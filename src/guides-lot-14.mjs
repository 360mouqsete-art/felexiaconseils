const t = (fr, en, ar) => ({fr, en, ar});
const link = (path, fr, en, ar) => ({path, label:t(fr, en, ar)});
const src = (fr, en, ar, href) => ({name:t(fr, en, ar), href});

const sources = [
  src('Loi n° 5-96 relative à la société à responsabilité limitée, textes publiés au Bulletin officiel', 'Law 5-96 on the limited liability company, texts published in the Official Gazette', 'القانون رقم 5.96 المتعلق بالشركة ذات المسؤولية المحدودة، النصوص المنشورة في الجريدة الرسمية', 'https://www.sgg.gov.ma/'),
  src('Code de commerce, loi n° 15-95, secrétariat général du gouvernement', 'Commercial Code, Law 15-95, General Secretariat of the Government', 'مدونة التجارة، القانون رقم 15.95، الأمانة العامة للحكومة', 'https://www.sgg.gov.ma/'),
  src('Portail de l’investissement et centres régionaux d’investissement', 'Investment portal and regional investment centres', 'بوابة الاستثمار والمراكز الجهوية للاستثمار', 'https://www.invest.gov.ma/'),
  src('OMPIC', 'OMPIC', 'المكتب المغربي للملكية الصناعية والتجارية', 'https://www.ompic.ma/'),
  src('Office des Changes', 'Foreign Exchange Office', 'مكتب الصرف', 'https://www.oc.gov.ma/')
];

const cta = t(
  'Felexia Conseils est un cabinet de conseil indépendant. Nous prenons en charge vos démarches auprès des administrations pour vous faire gagner du temps. L’immatriculation reste celle du registre. [Écrire au cabinet](contact) ou [écrire sur WhatsApp](https://wa.me/212661400352).',
  'Felexia Conseils is an independent consulting firm. We handle your formalities with the administrations to save you time. Registration remains with the register. [Write to the firm](contact) or [write on WhatsApp](https://wa.me/212661400352).',
  'فيلكسيا كونساي مكتب استشارات مستقل. نتولى إجراءاتكم لدى الإدارات لنوفر عليكم الوقت. ويبقى التسجيل لدى السجل. [اكتبوا إلى المكتب](contact) أو [اكتبوا على واتساب](https://wa.me/212661400352).'
);

export const lot14 = [
  {
    slug:'creer-sarl-maroc-distance-mre',
    category:t('Création d’entreprise', 'Company formation', 'تأسيس المقاولة'),
    seoTitle:t('Créer une SARL au Maroc à distance (MRE)', 'Form a SARL in Morocco remotely (MRE)', 'تأسيس SARL بالمغرب عن بُعد'),
    title:t('Créer une SARL au Maroc à distance (MRE)', 'Form a SARL in Morocco remotely (MRE)', 'تأسيس SARL بالمغرب عن بُعد'),
    modifiedOn:'2026-12-06',
    description:t(
      'Une SARL peut être préparée à distance. La loi n° 5-96 fixe la forme. La procuration ne couvre que les actes qu’elle liste. Aucun délai n’est promis.',
      'A SARL can be prepared remotely. Law 5-96 sets the form. A power of attorney covers only the acts it lists. No timeline is promised.',
      'يمكن تحضير SARL عن بُعد. والقانون رقم 5.96 يحدد الشكل. ولا تغطي الوكالة إلا الأعمال التي تذكرها. ولا يُوعد بأي أجل.'
    ),
    sections:[
      {heading:t('La forme se lit dans la loi n° 5-96', 'The form is read in Law 5-96', 'الشكل يُقرأ في القانون رقم 5.96'), paragraphs:[
        t('Créer une SARL au Maroc à distance ne change pas la loi applicable. La société à responsabilité limitée est régie par la loi n° 5-96, dans le texte publié au Bulletin officiel. Le fait d’être MRE, c’est-à-dire de résider hors du Maroc, ne crée pas une SARL d’un autre type.', 'Forming a SARL in Morocco remotely does not change the applicable law. The limited liability company is governed by Law 5-96, in the text published in the Official Gazette. Being a Moroccan abroad, that is living outside Morocco, does not create a different kind of SARL.', 'تأسيس SARL بالمغرب عن بُعد لا يغير القانون المطبق. والشركة ذات المسؤولية المحدودة يحكمها القانون رقم 5.96، في النص المنشور بالجريدة الرسمية. وكونكم من مغاربة العالم، أي مقيمين خارج المغرب، لا ينشئ SARL من نوع آخر.'),
        t('Les statuts disent qui sont les associés, qui gère, quel est l’objet et où est le siège. Ce guide ne fixe ni capital, ni délai d’immatriculation, ni coût. Ces points se confirment sur le dossier et sur les barèmes des organismes, non sur cette page.', 'The articles say who the shareholders are, who manages, what the purpose is and where the office is. This guide sets neither capital, nor a registration time, nor a cost. Those points are confirmed on the file and on the bodies’ scales, not on this page.', 'يقول النظام من هم الشركاء ومن يسيّر وما الغرض وأين المقر. ولا يحدد هذا الدليل رأس مال ولا أجل تسجيل ولا تكلفة. وتُؤكد هذه النقاط في الملف وفي تعريفات الهيئات، لا في هذه الصفحة.')
      ]},
      {heading:t('Ce que la distance permet, et ce qu’elle ne permet pas', 'What distance allows, and what it does not', 'ما يسمح به البعد، وما لا يسمح به'), paragraphs:[
        t('Préparer les pièces et les décisions depuis l’étranger est possible. Le centre régional d’investissement de la région du siège est un interlocuteur des démarches. Son portail et celui de l’investissement, invest.gov.ma, décrivent le circuit. Ils ne signent pas à votre place.', 'Preparing the documents and the decisions from abroad is possible. The regional investment centre for the office’s region is a contact for the procedures. Its portal and the investment portal, invest.gov.ma, describe the path. They do not sign for you.', 'يمكن تحضير الوثائق والقرارات من الخارج. والمركز الجهوي للاستثمار لجهة المقر مخاطب للإجراءات. وتصف بوابته وبوابة الاستثمار، invest.gov.ma، المسار. وهما لا يوقعان بدلاً عنكم.'),
        t('Une procuration permet à une personne nommée d’accomplir les actes qu’elle énumère. Elle ne dit pas « créer la société » de façon vague. Le [guide de la procuration](guides/procuration-creation-etranger) précise la forme. La banque peut encore demander une présence que la procuration de dépôt ne couvre pas.', 'A power of attorney lets a named person carry out the acts it lists. It does not vaguely say “form the company”. The [power of attorney guide](guides/procuration-creation-etranger) clarifies the form. The bank may still ask for attendance that the filing power of attorney does not cover.', 'تسمح الوكالة لشخص مسمى بإنجاز الأعمال التي تعدّدها. وهي لا تقول «أسّسوا الشركة» بصيغة فضفاضة. ويوضح [دليل الوكالة](guides/procuration-creation-etranger) الصيغة. وقد يطلب البنك حضوراً لا تغطيه وكالة الإيداع.')
      ]},
      {heading:t('Siège, registre et suite', 'Office, register and what follows', 'المقر والسجل وما يلي'), paragraphs:[
        t('Le siège doit être justifié : domiciliation écrite, bail, ou local dont vous disposez. L’adresse du cabinet à Mabrouka n’est pas le siège tant qu’une proposition ne le prévoit pas. L’immatriculation au registre du commerce relève du Code de commerce, loi n° 15-95. L’OMPIC publie les démarches de création. Ce guide ne recopie pas un mode d’emploi qui peut changer.', 'The office must be evidenced: a written domiciliation, a lease, or premises you control. The firm’s address in Mabrouka is not the office until a proposal provides for it. Registration in the trade register belongs to the Commercial Code, Law 15-95. OMPIC publishes the formation steps. This guide does not copy instructions that may change.', 'يجب إثبات المقر: توطين مكتوب أو كراء أو محل تتصرفون فيه. وعنوان المكتب بمبروكة ليس المقر إلى أن ينص عرض على ذلك. والتسجيل في السجل التجاري يخص مدونة التجارة، القانون رقم 15.95. وينشر المكتب المغربي للملكية الصناعية والتجارية إجراءات التأسيس. ولا ينسخ هذا الدليل دليلاً قد يتغير.'),
        cta
      ]}
    ],
    faqs:[
      {q:t('Un MRE peut-il créer une SARL sans être au Maroc ?', 'Can a Moroccan abroad form a SARL without being in Morocco?', 'هل يمكن لمغربي بالخارج تأسيس SARL دون أن يكون في المغرب؟'), a:t('Il peut préparer le dossier à distance. La loi n° 5-96 reste la loi de la forme. Certains actes, surtout à la banque, peuvent encore exiger une présence. Ce guide ne promet pas un dépôt entièrement sans déplacement.', 'The file can be prepared remotely. Law 5-96 remains the law of the form. Some acts, especially at the bank, may still require attendance. This guide does not promise a filing with no travel at all.', 'يمكن تحضير الملف عن بُعد. ويبقى القانون رقم 5.96 قانون الشكل. وقد تتطلب بعض الأعمال، خصوصاً في البنك، حضوراً. ولا يعد هذا الدليل بإيداع بلا تنقل إطلاقاً.')},
      {q:t('La procuration remplace-t-elle les statuts ?', 'Does the power of attorney replace the articles?', 'هل تعوّض الوكالة النظام الأساسي؟'), a:t('Non. Les statuts organisent la société. La procuration autorise seulement les actes qu’elle liste, par exemple un dépôt ou un retrait de documents. Un texte trop vague peut être refusé.', 'No. The articles organise the company. The power of attorney authorises only the acts it lists, for example a filing or collecting documents. Wording that is too vague may be refused.', 'لا. فالنظام ينظم الشركة. والوكالة تأذن فقط بالأعمال التي تذكرها، مثل الإيداع أو سحب الوثائق. وقد تُرفض صياغة فضفاضة.')},
      {q:t('Quel siège indiquer si je vis à l’étranger ?', 'Which office do you state if you live abroad?', 'أي مقر تذكرون إذا كنتم تعيشون في الخارج؟'), a:t('Un siège que vous pouvez justifier au Maroc. La domiciliation est une option si le contrat et l’activité le permettent. L’adresse affichée du cabinet n’est pas, à elle seule, ce siège.', 'An office you can evidence in Morocco. Domiciliation is an option if the contract and the activity allow it. The address shown for the firm is not, by itself, that office.', 'مقر يمكنكم إثباته في المغرب. والتوطين خيار إذا سمح به العقد والنشاط. وعنوان المكتب المعروض ليس، وحده، هذا المقر.')},
      {q:t('Le CRI immatricule-t-il la société ?', 'Does the CRI register the company?', 'هل يسجل المركز الجهوي الشركة؟'), a:t('Le centre régional d’investissement est un interlocuteur des démarches. Le registre du commerce et l’OMPIC ont leurs propres actes. Le cabinet privé ne délivre aucun de ces documents.', 'The regional investment centre is a contact for the procedures. The trade register and OMPIC have their own acts. The private firm issues none of those documents.', 'المركز الجهوي للاستثمار مخاطب للإجراءات. وللسجل التجاري وللمكتب المغربي للملكية الصناعية والتجارية أعمالهما. والمكتب الخاص لا يسلم أياً من هذه الوثائق.')},
      {q:t('Combien de temps et combien ça coûte ?', 'How long does it take and what does it cost?', 'كم يستغرق وكم يكلف؟'), a:t('Aucun délai et aucun montant ne sont publiés ici. Ils dépendent des pièces, des organismes et de la mission convenue. Demandez un devis avant tout engagement.', 'No time and no amount are published here. They depend on the documents, the bodies and the agreed work. Ask for a quote before any commitment.', 'لا يُنشر هنا أجل ولا مبلغ. فهما يتوقفان على الوثائق والهيئات والعمل المتفق عليه. اطلبوا عرضاً قبل أي التزام.')}
    ],
    links:[
      link('creation-entreprise', 'Création d’entreprise', 'Company formation', 'تأسيس المقاولة'),
      link('guides/procuration-creation-etranger', 'Procuration pour créer une SARL', 'Power of attorney to form a SARL', 'وكالة لتأسيس SARL'),
      link('guides/domiciliation-marrakech', 'Domiciliation à Marrakech', 'Domiciliation in Marrakech', 'التوطين بمراكش'),
      link('contact', 'Demander un devis', 'Request a quote', 'طلب عرض'),
      link('https://wa.me/212661400352', 'Écrire sur WhatsApp', 'Write on WhatsApp', 'الكتابة على واتساب')
    ],
    sources
  },
  {
    slug:'creer-societe-maroc-etranger',
    category:t('Création d’entreprise', 'Company formation', 'تأسيس المقاولة'),
    seoTitle:t('Créer une société au Maroc quand on est étranger', 'Form a company in Morocco as a foreigner', 'تأسيس شركة بالمغرب وأنتم أجنبي'),
    title:t('Créer une société au Maroc quand on est étranger', 'Form a company in Morocco as a foreigner', 'تأسيس شركة بالمغرب وأنتم أجنبي'),
    modifiedOn:'2026-12-06',
    description:t(
      'Un étranger prépare une société selon le droit marocain. La forme, le siège et les signatures se lisent dans les textes de cette forme. Aucun taux ni délai n’est publié.',
      'A foreigner prepares a company under Moroccan law. The form, the office and the signatures are read in the texts of that form. No rate and no timeline are published.',
      'يحضّر الأجنبي شركة وفق القانون المغربي. والشكل والمقر والتوقيعات تُقرأ في نصوص هذا الشكل. ولا يُنشر سعر ولا أجل.'
    ),
    sections:[
      {heading:t('Le droit applicable est marocain', 'The applicable law is Moroccan', 'القانون المطبق مغربي'), paragraphs:[
        t('Créer une société au Maroc quand on est étranger ne transporte pas le droit des sociétés du pays d’origine. Une forme étrangère n’est pas une SARL marocaine. La SARL se lit dans la loi n° 5-96. D’autres formes ont leur propre loi. Ce guide ne choisit pas la forme à votre place.', 'Forming a company in Morocco as a foreigner does not import the company law of the country of origin. A foreign form is not a Moroccan SARL. A SARL is read in Law 5-96. Other forms have their own law. This guide does not choose the form for you.', 'تأسيس شركة بالمغرب وأنتم أجنبي لا ينقل قانون الشركات من بلد الأصل. والشكل الأجنبي ليس SARL مغربية. وتُقرأ SARL في القانون رقم 5.96. ولغيرها قانونها. ولا يختار هذا الدليل الشكل بدلاً عنكم.'),
        t('Cette page ne publie pas de condition de nationalité, de part de capital, ni de délai. Si un texte en vigueur en pose une, c’est ce texte qui fait foi, sur le site du secrétariat général du gouvernement. Le [guide MRE](guides/mre-etranger) décrit un autre trajet, celui du porteur de projet qui n’est pas sur place, sans le confondre avec la nationalité.', 'This page publishes no nationality condition, no share of capital and no timeline. If a text in force sets one, that text prevails, on the website of the General Secretariat of the Government. The [guide for Moroccans abroad](guides/mre-etranger) describes another path, that of a project owner who is not on the spot, without confusing it with nationality.', 'لا تنشر هذه الصفحة شرط جنسية ولا حصة رأس مال ولا أجلاً. وإذا وضع نص جارٍ شرطاً، فذلك النص هو المرجع، في موقع الأمانة العامة للحكومة. ويصف [دليل مغاربة العالم](guides/mre-etranger) مساراً آخر، مسار صاحب مشروع غير موجود في المكان، دون خلطه بالجنسية.')
      ]},
      {heading:t('Siège, change et signatures', 'Office, foreign exchange and signatures', 'المقر والصرف والتوقيعات'), paragraphs:[
        t('Le siège se justifie au Maroc. La domiciliation est une option parmi d’autres, si l’activité et le contrat le permettent. Les fonds venus de l’étranger se lisent auprès de l’Office des Changes. Ce guide ne décrit pas une garantie de transfert et ne fixe aucun plafond.', 'The office is evidenced in Morocco. Domiciliation is one option among others, if the activity and the contract allow it. Funds coming from abroad are read at the Foreign Exchange Office. This guide does not describe a transfer guarantee and sets no ceiling.', 'يُثبت المقر في المغرب. والتوطين خيار بين خيارات، إذا سمح به النشاط والعقد. والأموال الآتية من الخارج تُقرأ لدى مكتب الصرف. ولا يصف هذا الدليل ضمان تحويل ولا يحدد سقفاً.'),
        t('Les actes signés hors du Maroc suivent la forme que le destinataire demande. Le [guide de la procuration](guides/procuration-creation-etranger) sert lorsque quelqu’un signe pour vous. Le centre régional d’investissement de la région du siège est un interlocuteur. Il n’est pas le cabinet.', 'Deeds signed outside Morocco follow the form the recipient asks for. The [power of attorney guide](guides/procuration-creation-etranger) helps when someone signs for you. The regional investment centre for the office’s region is a contact. It is not the firm.', 'تتبع العقود الموقعة خارج المغرب الصيغة التي تطلبها الجهة. ويفيد [دليل الوكالة](guides/procuration-creation-etranger) حين يوقّع أحد عنكم. والمركز الجهوي للاستثمار لجهة المقر مخاطب. وهو ليس المكتب.')
      ]},
      {heading:t('Ce que le cabinet fait', 'What the firm does', 'ما يفعله المكتب'), paragraphs:[cta]}
    ],
    faqs:[
      {q:t('Un étranger peut-il être associé unique ?', 'Can a foreigner be the sole shareholder?', 'هل يمكن للأجنبي أن يكون الشريك الوحيد؟'), a:t('La réponse se lit dans la loi de la forme choisie, pas dans une règle générale inventée ici. Pour une SARL, le texte de référence est la loi n° 5-96. Faites confirmer le nombre d’associés sur votre dossier.', 'The answer is read in the law of the form you choose, not in a general rule invented here. For a SARL, the reference text is Law 5-96. Have the number of shareholders confirmed on your file.', 'تُقرأ الإجابة في قانون الشكل المختار، لا في قاعدة عامة مخترعة هنا. وبالنسبة إلى SARL، النص المرجعي هو القانون رقم 5.96. أكّدوا عدد الشركاء في ملفكم.')},
      {q:t('Faut-il un associé marocain ?', 'Do you need a Moroccan shareholder?', 'هل يلزم شريك مغربي؟'), a:t('Ce guide n’ajoute pas cette condition. Certaines activités réglementées ont leurs propres textes. Ne désignez pas un associé de complaisance pour « avoir quelqu’un sur place ».', 'This guide does not add that condition. Some regulated activities have their own texts. Do not name a nominee shareholder in order to “have someone on the spot”.', 'لا يضيف هذا الدليل هذا الشرط. ولبعض الأنشطة المنظمة نصوصها. ولا تعيّنوا شريكاً صورياً «ليكن أحد على الأرض».')},
      {q:t('Où se font les démarches ?', 'Where are the procedures carried out?', 'أين تُنجز الإجراءات؟'), a:t('Auprès des organismes marocains compétents, notamment le centre régional d’investissement de la région du siège et l’OMPIC pour les démarches qu’il publie. Le cabinet peut préparer les pièces. Il ne se substitue pas à ces organismes.', 'With the competent Moroccan bodies, in particular the regional investment centre for the office’s region and OMPIC for the steps it publishes. The firm can prepare the documents. It does not replace those bodies.', 'لدى الهيئات المغربية المختصة، خصوصاً المركز الجهوي للاستثمار لجهة المقر والمكتب المغربي للملكية الصناعية والتجارية للإجراءات التي ينشرها. ويمكن للمكتب تحضير الوثائق. وهو لا يحل محل هذه الهيئات.')},
      {q:t('Le change est-il automatique ?', 'Is foreign exchange automatic?', 'هل الصرف تلقائي؟'), a:t('Non. Les entrées et les sorties de fonds se vérifient auprès de l’Office des Changes et de la banque. Cette page ne promet aucun transfert.', 'No. Money coming in and going out is checked with the Foreign Exchange Office and the bank. This page promises no transfer.', 'لا. وتُتحقق مداخيل الأموال وخروجها لدى مكتب الصرف والبنك. ولا تعد هذه الصفحة بأي تحويل.')},
      {q:t('Comment commencer ?', 'How do you start?', 'كيف تبدؤون؟'), a:t('Décrivez la forme envisagée, le pays de résidence et si quelqu’un peut signer au Maroc. Écrivez au cabinet ou sur WhatsApp. Aucun honoraire n’est indiqué ici.', 'Describe the form you have in mind, the country of residence and whether someone can sign in Morocco. Write to the firm or on WhatsApp. No fee is stated here.', 'صفوا الشكل المتوقع وبلد الإقامة وهل يستطيع أحد التوقيع في المغرب. اكتبوا إلى المكتب أو على واتساب. ولا تُذكر هنا أي أتعاب.')}
    ],
    links:[
      link('creation-entreprise', 'Création d’entreprise', 'Company formation', 'تأسيس المقاولة'),
      link('guides/creer-sarl-maroc-distance-mre', 'Créer une SARL à distance', 'Form a SARL remotely', 'تأسيس SARL عن بُعد'),
      link('guides/domiciliation-marrakech', 'Domiciliation à Marrakech', 'Domiciliation in Marrakech', 'التوطين بمراكش'),
      link('contact', 'Demander un devis', 'Request a quote', 'طلب عرض'),
      link('https://wa.me/212661400352', 'Écrire sur WhatsApp', 'Write on WhatsApp', 'الكتابة على واتساب')
    ],
    sources
  }
];
