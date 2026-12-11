const t = (fr, en, ar) => ({fr, en, ar});
const link = (path, fr, en, ar) => ({path, label:t(fr, en, ar)});
const src = (fr, en, ar, href) => ({name:t(fr, en, ar), href});

const bo = 'https://www.sgg.gov.ma/Portals/0/lois/Code_travail_fr.pdf';
const adala = 'https://adala.justice.gov.ma/api/uploads/2024/04/30/code%20du%20travail-1714463246806.pdf';

const sources = [
  src(
    'Bulletin officiel n° 5210 du 16 rabii I 1425 (6 mai 2004), traduction officielle de la loi n° 65-99, articles 72 à 76 et 78',
    'Official Gazette No. 5210 of 16 Rabii I 1425 (6 May 2004), official translation of Law 65-99, articles 72 to 76 and 78',
    'الجريدة الرسمية عدد 5210 بتاريخ 16 ربيع الأول 1425 (6 ماي 2004)، الترجمة الرسمية للقانون رقم 65.99، المواد 72 إلى 76 و78',
    bo
  ),
  src(
    'Ministère de la Justice, portail Adala, Code du travail, version consolidée au 26 octobre 2011, articles 72 à 76 et 78',
    'Ministry of Justice, Adala portal, Labour Code, consolidation of 26 October 2011, articles 72 to 76 and 78',
    'وزارة العدل، بوابة عدالة، مدونة الشغل، صيغة محينة بتاريخ 26 أكتوبر 2011، المواد 72 إلى 76 و78',
    adala
  ),
  src(
    'Dahir n° 1-03-194 du 14 rejeb 1424 (11 septembre 2003) portant promulgation de la loi n° 65-99, tel que rappelé en tête de la consolidation Adala',
    'Dahir 1-03-194 of 14 Rajab 1424 (11 September 2003) promulgating Law 65-99, as stated at the head of the Adala consolidation',
    'الظهير الشريف رقم 1.03.194 بتاريخ 14 رجب 1424 (11 سبتمبر 2003) بتنفيذ القانون رقم 65.99، كما هو مذكور في صدر الصيغة المحينة لعدالة',
    adala
  ),
  src(
    'Portail du ministère de l’Emploi',
    'Portal of the Ministry of Employment',
    'بوابة وزارة الإدماج الاقتصادي والمقاولة الصغرى والتشغيل والكفاءات',
    'https://www.emploi.gov.ma/'
  ),
  src(
    'Secrétariat général du gouvernement',
    'General Secretariat of the Government',
    'الأمانة العامة للحكومة',
    'https://www.sgg.gov.ma/'
  ),
  src(
    'Portail de la Caisse nationale de sécurité sociale, institution nommée à l’article 76',
    'Portal of the National Social Security Fund, the institution named in article 76',
    'بوابة الصندوق الوطني للضمان الاجتماعي، المؤسسة المذكورة في المادة 76',
    'https://www.cnss.ma/'
  )
];

export const lot11 = [
  {
    slug:'certificat-travail-solde-tout-compte-maroc-2026',
    category:t('Droit du travail', 'Labour law', 'قانون الشغل'),
    modifiedOn:'2026-12-04',
    updated:t(
      'Dernière mise à jour : 4 décembre 2026. Les textes lus sont le Bulletin officiel n° 5210 et la consolidation du ministère de la Justice au 26 octobre 2011. Relisez-les avant de décider.',
      'Last updated: 4 December 2026. The texts read are Official Gazette No. 5210 and the Ministry of Justice consolidation of 26 October 2011. Read them again before you decide.',
      'آخر تحيين: 4 ديسمبر 2026. النصان المقروءان هما الجريدة الرسمية عدد 5210 والصيغة المحينة لوزارة العدل بتاريخ 26 أكتوبر 2011. أعيدوا قراءتهما قبل القرار.'
    ),
    title:t(
      'Certificat de travail et reçu pour solde de tout compte au Maroc 2026',
      'Work certificate and final-settlement receipt in Morocco in 2026',
      'شهادة الشغل ووصل تصفية كل حساب بالمغرب 2026'
    ),
    description:t(
      'À la fin du contrat, l’article 72 impose le certificat de travail sous huit jours. Les articles 73 à 76 fixent le reçu pour solde de tout compte, ses mentions, le délai de soixante jours et sa valeur. L’article 78 fixe l’amende sur le certificat. Le cabinet ne délivre aucun de ces documents.',
      'At the end of the contract, article 72 requires the work certificate within eight days. Articles 73 to 76 set the final-settlement receipt, its statements, the sixty-day period and its value. Article 78 sets the fine for the certificate. The firm issues none of these documents.',
      'عند نهاية العقد، تفرض المادة 72 شهادة الشغل خلال ثمانية أيام. وتحدد المواد 73 إلى 76 وصل تصفية كل حساب وبياناته وأجل ستين يوماً وقيمته. وتحدد المادة 78 الغرامة عن الشهادة. والمكتب لا يسلم أياً من هذه الوثائق.'
    ),
    sections:[
      {
        heading:t('Les textes lus', 'The texts read', 'النصوص المقروءة'),
        paragraphs:[
          t(
            'Le texte de départ est la traduction officielle publiée au Bulletin officiel n° 5210 du 6 mai 2004, page 603 et suivantes, de la loi n° 65-99 promulguée par le dahir n° 1-03-194 du 11 septembre 2003. La consolidation du ministère de la Justice, datée du 26 octobre 2011, reprend les mêmes articles 72 à 76 et 78. Elle indique deux modifications postérieures, sur la Cour de cassation et sur le service militaire, qui ne portent pas sur ces articles. Ce guide ne décrit pas un texte plus récent que ces deux documents.',
            'The starting text is the official translation published in Official Gazette No. 5210 of 6 May 2004, page 603 onwards, of Law 65-99 promulgated by dahir 1-03-194 of 11 September 2003. The Ministry of Justice consolidation dated 26 October 2011 repeats the same articles 72 to 76 and 78. It lists two later amendments, on the Court of Cassation and on military service, which do not concern these articles. This guide does not describe a text more recent than those two documents.',
            'النص المنطلق هو الترجمة الرسمية المنشورة في الجريدة الرسمية عدد 5210 بتاريخ 6 ماي 2004، من الصفحة 603، للقانون رقم 65.99 الصادر بتنفيذه الظهير الشريف رقم 1.03.194 بتاريخ 11 سبتمبر 2003. وتعيد الصيغة المحينة لوزارة العدل، المؤرخة في 26 أكتوبر 2011، المواد 72 إلى 76 و78 نفسها. وتشير إلى تعديلين لاحقين، بشأن محكمة النقض وبشأن الخدمة العسكرية، لا يهمان هذه المواد. ولا يصف هذا الدليل نصاً أحدث من هاتين الوثيقتين.'
          ),
          t(
            'Felexia Conseils est un cabinet privé de conseil, non affilié à l’administration. Il ne délivre pas le certificat de travail. Il ne signe pas le reçu pour solde de tout compte. Il ne remplace pas l’agent chargé de l’inspection de travail. Les pages déjà en ligne sur le [contrat de travail](/fr/guides/contrat-de-travail-au-maroc/), le [préavis](/fr/guides/preavis-rupture-contrat-maroc/) et l’[indemnité de licenciement](/fr/guides/indemnite-de-licenciement-au-maroc/) restent ces pages-là. Celle-ci ne calcule aucune indemnité.',
            'Felexia Conseils is a private advisory firm, not affiliated with the administration. It does not issue the work certificate. It does not sign the final-settlement receipt. It does not replace the official in charge of labour inspection. The pages already online on the [employment contract](/fr/guides/contrat-de-travail-au-maroc/), [notice](/fr/guides/preavis-rupture-contrat-maroc/) and the [dismissal indemnity](/fr/guides/indemnite-de-licenciement-au-maroc/) remain those pages. This one calculates no indemnity.',
            'Felexia Conseils مكتب خاص للاستشارة، غير تابع للإدارة. وهو لا يسلم شهادة الشغل. ولا يوقع وصل تصفية كل حساب. ولا يحل محل العون المكلف بتفتيش الشغل. والصفحات المنشورة عن [عقد الشغل](/fr/guides/contrat-de-travail-au-maroc/) و[الأجل](/fr/guides/preavis-rupture-contrat-maroc/) و[تعويض الفصل](/fr/guides/indemnite-de-licenciement-au-maroc/) تبقى تلك الصفحات. وهذه الصفحة لا تحتسب أي تعويض.'
          )
        ]
      },
      {
        heading:t('Le certificat de travail', 'The work certificate', 'شهادة الشغل'),
        paragraphs:[
          t(
            'L’article 72 dit que l’employeur doit délivrer au salarié un certificat de travail, à la cessation du contrat de travail, dans un délai maximum de huit jours, sous peine de dommages-intérêts. Le texte lu ne fixe pas le montant de ces dommages-intérêts. Il ne distingue pas, dans cet article, selon la cause de la cessation.',
            'Article 72 says the employer must give the employee a work certificate, when the employment contract ends, within a maximum of eight days, on pain of damages. The text read does not set the amount of those damages. In this article it does not distinguish according to the cause of the ending.',
            'تقول المادة 72 إن المشغل يجب أن يسلم للأجير شهادة شغل، عند انتهاء عقد الشغل، في أجل أقصاه ثمانية أيام، تحت طائلة التعويض عن الضرر. والنص المقروء لا يحدد مبلغ هذا التعويض. ولا يميز، في هذه المادة، بحسب سبب الانتهاء.'
          ),
          t(
            'Le certificat doit exclusivement indiquer la date de l’entrée du salarié dans l’entreprise, celle de sa sortie et les postes de travail qu’il a occupés. Par accord entre les deux parties, il peut aussi comporter des mentions relatives aux qualifications professionnelles du salarié et aux services qu’il a rendus. Le salaire n’est pas dans cette liste. Le certificat est exempté des droits d’enregistrement même s’il comporte d’autres indications. L’exemption s’étend au certificat qui porte la mention « libre de tout engagement », ou toute autre formule établissant que le contrat a pris fin de manière ordinaire.',
            'The certificate must exclusively state the date the employee entered the business, the date of leaving, and the posts held. By agreement between the two parties, it may also include statements about the employee’s professional qualifications and the services rendered. Wages are not on that list. The certificate is exempt from registration duties even if it contains other statements. The exemption extends to a certificate bearing the words “libre de tout engagement”, or any other formula stating that the contract ended in the ordinary way.',
            'يجب أن تبين الشهادة حصراً تاريخ دخول الأجير إلى المقاولة، وتاريخ خروجه، ومناصب الشغل التي شغلها. ويمكن، باتفاق الطرفين، أن تتضمن أيضاً بيانات عن المؤهلات المهنية للأجير والخدمات التي أداها. والأجر ليس في هذه القائمة. والشهادة معفاة من واجبات التسجيل ولو تضمنت بيانات أخرى. ويسري الإعفاء على الشهادة التي تحمل عبارة « libre de tout engagement »، أو أي صيغة أخرى تثبت أن العقد انتهى بكيفية عادية.'
          ),
          t(
            'L’article 78 punit d’une amende de 300 à 500 dirhams, parmi d’autres manquements, le défaut de mise à la disposition du salarié du certificat prévu à l’article 72, le défaut de mention de l’une des indications prescrites par cet article, ou le défaut de délivrance dans le délai fixé. L’amende est appliquée autant de fois qu’il y a de salariés à l’égard desquels les dispositions des articles visés n’ont pas été observées, sans que le total des amendes dépasse 20.000 dirhams. Le même article fixe d’autres amendes, qui ne visent pas le certificat : 2.000 à 5.000 dirhams pour la priorité de réembauchage de l’article 71, et 10.000 à 20.000 dirhams pour les articles 66, 67 et 69.',
            'Article 78 punishes with a fine of 300 to 500 dirhams, among other failures, failure to place the certificate of article 72 at the employee’s disposal, failure to include one of the statements that article requires, or failure to deliver it within the time it sets. The fine is applied as many times as there are employees in respect of whom the provisions of the articles concerned were not observed, without the total of the fines exceeding 20,000 dirhams. The same article sets other fines, which do not concern the certificate: 2,000 to 5,000 dirhams for the rehiring priority of article 71, and 10,000 to 20,000 dirhams for articles 66, 67 and 69.',
            'تعاقب المادة 78 بغرامة من 300 إلى 500 درهم، من بين إخلالات أخرى، على عدم وضع شهادة المادة 72 رهن إشارة الأجير، أو عدم ذكر أحد البيانات التي تفرضها هذه المادة، أو عدم تسليمها في الأجل المحدد. وتطبق الغرامة بقدر عدد الأجراء الذين لم تراع تجاههم مقتضيات المواد المعنية، دون أن يتجاوز مجموع الغرامات 20.000 درهم. وتحدد المادة نفسها غرامات أخرى لا تخص الشهادة: من 2.000 إلى 5.000 درهم عن أولوية إعادة الإدماج في المادة 71، ومن 10.000 إلى 20.000 درهم عن المواد 66 و67 و69.'
          )
        ]
      },
      {
        heading:t('Le reçu pour solde de tout compte', 'The final-settlement receipt', 'وصل تصفية كل حساب'),
        paragraphs:[
          t(
            'L’article 73 définit le « reçu pour solde de tout compte » comme le reçu délivré par le salarié à l’employeur, à la cessation du contrat, pour quelque cause que ce soit, pour s’acquitter de tout paiement envers lui. Le même article annule tout quitus ou toute conciliation qui, conformément à l’article 1098 du Code des obligations et des contrats, emporte renonciation à tout paiement dû au salarié en raison de l’exécution ou de la cessation du contrat. La note de la consolidation du 26 octobre 2011 rappelle que l’article 1098 définit la transaction comme le contrat par lequel les parties terminent ou préviennent une contestation moyennant la renonciation de chacune à une partie de ses prétentions, ou la cession d’une valeur ou d’un droit.',
            'Article 73 defines the “reçu pour solde de tout compte” as the receipt given by the employee to the employer, when the contract ends, for whatever cause, in order to discharge every payment owed to the employee. The same article voids any release or settlement which, under article 1098 of the Code of Obligations and Contracts, waives every payment owed to the employee because of performance or ending of the contract. The note in the 26 October 2011 consolidation recalls that article 1098 defines a settlement as the contract by which the parties end or prevent a dispute by each giving up part of their claims, or by transferring a value or a right.',
            'تعرف المادة 73 « وصل تصفية كل حساب » بأنه الوصل الذي يسلمه الأجير للمشغل، عند انتهاء العقد، لأي سبب كان، للإبراء من كل أداء تجاهه. وتبطل المادة نفسها كل إبراء أو صلح يرتب، طبقاً للفصل 1098 من قانون الالتزامات والعقود، التنازل عن كل أداء مستحق للأجير بسبب تنفيذ العقد أو انتهائه. وتذكر حاشية الصيغة المحينة بتاريخ 26 أكتوبر 2011 أن الفصل 1098 يعرف الصلح بأنه العقد الذي يحسم به الطرفان نزاعاً قائماً أو يتوقيان به نزاعاً محتملاً، بتنازل كل منهما عن جزء من ادعاءاته، أو بنقل قيمة أو حق.'
          ),
          t(
            'L’article 74 pose la nullité si le reçu ne mentionne pas trois choses : la somme totale versée pour solde de tout compte, avec l’indication détaillée des paiements ; le délai de forclusion fixé à 60 jours, en caractères lisibles ; le fait que le reçu a été établi en deux exemplaires, dont l’un est remis au salarié. La signature du salarié doit être précédée de la mention « lu et approuvé ». Si le salarié est illettré, le reçu doit être contresigné par l’agent chargé de l’inspection de travail, dans le cadre de la conciliation prévue à l’article 532. Le texte lu ne décrit pas cette conciliation au-delà de ce renvoi.',
            'Article 74 makes the receipt void if it does not state three things: the total sum paid in final settlement, with a detailed statement of the payments; the foreclosure period fixed at 60 days, in readable characters; and the fact that the receipt was drawn up in two copies, one of which is given to the employee. The employee’s signature must be preceded by the words “lu et approuvé”. If the employee cannot read, the receipt must be countersigned by the official in charge of labour inspection, within the conciliation provided for in article 532. The text read does not describe that conciliation beyond this reference.',
            'ترتب المادة 74 البطلان إذا لم يذكر الوصل ثلاثة أمور: المبلغ الإجمالي المدفوع لتصفية كل حساب، مع بيان مفصل للأداءات؛ وأجل السقوط المحدد في 60 يوماً، بحروف مقروءة؛ وكون الوصل حُرر في نظيرين، يسلم أحدهما للأجير. ويجب أن تسبق توقيع الأجير عبارة « lu et approuvé ». وإذا كان الأجير أمياً، يجب أن يوقع الوصل بالعطف العون المكلف بتفتيش الشغل، في إطار الصلح المنصوص عليه في المادة 532. والنص المقروء لا يصف هذا الصلح أبعد من هذه الإحالة.'
          ),
          t(
            'L’article 75, dans sa première phrase, écrit « reçu solde de tout compte », sans le mot « pour » que portent les articles 73, 74 et 76. Il peut être dénoncé dans les soixante jours suivant la date de sa signature. La dénonciation se fait soit par lettre recommandée avec accusé de réception adressée à l’employeur, soit par assignation devant le tribunal. Elle n’est valable que si elle précise les divers droits dont le salarié entend se prévaloir. L’article 76 ajoute que le reçu régulièrement dénoncé, ou celui à l’égard duquel la forclusion ne peut jouer, n’a que la valeur d’un simple reçu des sommes qui y figurent. Le quitus ou la conciliation n’est, selon le même article, qu’un document qui constate les sommes qui y sont portées.',
            'Article 75, in its first sentence, writes “reçu solde de tout compte”, without the word “pour” used in articles 73, 74 and 76. It may be challenged within sixty days after the date of signature. The challenge is made either by registered letter with acknowledgement of receipt sent to the employer, or by a summons before the court. It is valid only if it specifies the various rights the employee means to claim. Article 76 adds that a receipt which is properly challenged, or one against which foreclosure cannot run, has only the value of a simple receipt for the sums set out in it. A release or a settlement is, under the same article, only a document recording the sums written in it.',
            'تكتب المادة 75، في جملتها الأولى، « reçu solde de tout compte »، دون كلمة « pour » التي تحملها المواد 73 و74 و76. ويمكن الطعن فيه خلال الستين يوماً التالية لتاريخ توقيعه. ويكون الطعن إما برسالة مضمونة مع إشعار بالتوصل موجهة إلى المشغل، وإما باستدعاء أمام المحكمة. ولا يصح إلا إذا بيّن الحقوق المختلفة التي ينوي الأجير المطالبة بها. وتضيف المادة 76 أن الوصل المطعون فيه بكيفية صحيحة، أو الذي لا يمكن أن يسري في حقه السقوط، ليست له إلا قيمة وصل بسيط بالمبالغ الواردة فيه. والإبراء أو الصلح، حسب المادة نفسها، مجرد وثيقة تثبت المبالغ المقيدة فيها.'
          ),
          t(
            'Le dernier alinéa de l’article 76, dans le texte lu, exempte de l’impôt général sur le revenu, des cotisations de la Caisse nationale de sécurité sociale et des droits d’enregistrement les indemnités versées au salarié pour licenciement par conciliation ou par décision judiciaire. Cette page ne dit pas si un texte fiscal postérieur a repris cette exemption sous un autre nom. Les articles lus ne font pas du certificat de travail un imprimé de la Caisse nationale de sécurité sociale.',
            'The last paragraph of article 76, in the text read, exempts from the general income tax, from National Social Security Fund contributions and from registration duties the indemnities paid to the employee for dismissal by settlement or by a court decision. This page does not say whether a later tax text restated that exemption under another name. The articles read do not make the work certificate a form of the National Social Security Fund.',
            'يعفي البند الأخير من المادة 76، في النص المقروء، من الضريبة العامة على الدخل، ومن اشتراكات الصندوق الوطني للضمان الاجتماعي، ومن واجبات التسجيل، التعويضات المدفوعة للأجير عن الفصل بواسطة صلح أو مقرر قضائي. ولا تقول هذه الصفحة إن نصاً جبائياً لاحقاً أعاد هذا الإعفاء تحت اسم آخر. والمواد المقروءة لا تجعل شهادة الشغل مطبوعاً للصندوق الوطني للضمان الاجتماعي.'
          )
        ]
      },
      {
        heading:t('Ce que le cabinet ne fait pas', 'What the firm does not do', 'ما لا يفعله المكتب'),
        paragraphs:[
          t(
            'Felexia Conseils peut aider à lire si un papier comporte les mentions des articles 72 et 74, et à distinguer le délai de huit jours du délai de soixante jours. Il ne remet pas le certificat à la place de l’employeur. Il ne fait pas signer le reçu. Il n’est pas l’agent chargé de l’inspection de travail. Il n’envoie pas la lettre recommandée et il n’assigne pas devant le tribunal. Aucun honoraire n’est indiqué ici. La page [contact](contact) sert à demander un échange. N’y déposez pas un reçu déjà signé ni une pièce d’identité : apportez la date de fin du contrat et la question précise.',
            'Felexia Conseils can help read whether a paper contains the statements of articles 72 and 74, and separate the eight-day period from the sixty-day period. It does not hand over the certificate in place of the employer. It does not have the receipt signed. It is not the official in charge of labour inspection. It does not send the registered letter and it does not issue a court summons. No fee is stated here. The [contact](contact) page is for requesting a conversation. Do not put an already signed receipt or an identity document in it: bring the contract end date and the precise question.',
            'يمكن لـ Felexia Conseils المساعدة على قراءة ما إذا كانت ورقة تتضمن بيانات المادتين 72 و74، وعلى التمييز بين أجل ثمانية أيام وأجل ستين يوماً. وهو لا يسلم الشهادة بدل المشغل. ولا يجعل الوصل يُوقَّع. وهو ليس العون المكلف بتفتيش الشغل. ولا يرسل الرسالة المضمونة ولا يوجه استدعاء إلى المحكمة. ولا تُذكر هنا أي أتعاب. وصفحة [الاتصال](contact) لطلب حوار. ولا تضعوا فيها وصلاً موقعاً ولا بطاقة تعريف: أحضروا تاريخ نهاية العقد والسؤال المحدد.'
          )
        ]
      }
    ],
    faqs:[
      {
        q:t('Quel est le délai du certificat de travail ?', 'What is the time limit for the work certificate?', 'ما أجل شهادة الشغل؟'),
        a:t('Huit jours au maximum après la cessation du contrat, selon l’article 72. Le même article prévoit des dommages-intérêts, sans en fixer le montant. L’article 78 ajoute une amende de 300 à 500 dirhams, dans la limite totale de 20.000 dirhams pour l’ensemble des amendes qu’il vise.', 'Eight days at most after the contract ends, under article 72. The same article provides for damages, without setting their amount. Article 78 adds a fine of 300 to 500 dirhams, within an overall limit of 20,000 dirhams for all the fines it covers.', 'ثمانية أيام على الأكثر بعد انتهاء العقد، حسب المادة 72. وتنص المادة نفسها على تعويض عن الضرر دون تحديد مبلغه. وتضيف المادة 78 غرامة من 300 إلى 500 درهم، في حدود مجموع 20.000 درهم لكل الغرامات التي تقصدها.')
      },
      {
        q:t('Le certificat doit-il indiquer le salaire ?', 'Must the certificate state the wage?', 'هل يجب أن تبين الشهادة الأجر؟'),
        a:t('Non dans la liste de l’article 72. Cette liste est exclusive : date d’entrée, date de sortie, postes occupés. D’autres mentions ne peuvent porter, et seulement par accord des deux parties, que sur les qualifications professionnelles et les services rendus.', 'Not on the list in article 72. That list is exclusive: entry date, leaving date, posts held. Other statements may cover, and only by agreement of both parties, professional qualifications and services rendered.', 'لا في قائمة المادة 72. وهذه القائمة حصرية: تاريخ الدخول، وتاريخ الخروج، والمناصب المشغولة. ولا يمكن أن تتعلق البيانات الأخرى، وباتفاق الطرفين فقط، إلا بالمؤهلات المهنية والخدمات المؤداة.')
      },
      {
        q:t('Le reçu libère-t-il l’employeur de tout paiement ?', 'Does the receipt release the employer from every payment?', 'هل يبرئ الوصل المشغل من كل أداء؟'),
        a:t('L’article 73 le définit ainsi, mais l’article 73 annule la renonciation à tout paiement dû. L’article 76 réduit le reçu régulièrement dénoncé, ou celui que la forclusion ne peut atteindre, à un simple reçu des sommes qui y figurent.', 'Article 73 defines it that way, but article 73 voids a waiver of every payment owed. Article 76 reduces a properly challenged receipt, or one that foreclosure cannot reach, to a simple receipt for the sums set out in it.', 'تعرفه المادة 73 كذلك، لكن المادة 73 تبطل التنازل عن كل أداء مستحق. وتختزل المادة 76 الوصل المطعون فيه بكيفية صحيحة، أو الذي لا يمكن أن يبلغه السقوط، إلى وصل بسيط بالمبالغ الواردة فيه.')
      },
      {
        q:t('Comment dénoncer le reçu ?', 'How is the receipt challenged?', 'كيف يُطعن في الوصل؟'),
        a:t('Dans les soixante jours suivant la signature, par lettre recommandée avec accusé de réception adressée à l’employeur, ou par assignation devant le tribunal. La dénonciation doit préciser les droits dont le salarié entend se prévaloir. Le reçu doit lui-même faire apparaître, en caractères lisibles, le délai de 60 jours.', 'Within sixty days after signature, by registered letter with acknowledgement of receipt sent to the employer, or by a summons before the court. The challenge must specify the rights the employee means to claim. The receipt must itself show, in readable characters, the 60-day period.', 'خلال الستين يوماً التالية للتوقيع، برسالة مضمونة مع إشعار بالتوصل موجهة إلى المشغل، أو باستدعاء أمام المحكمة. ويجب أن يبين الطعن الحقوق التي ينوي الأجير المطالبة بها. ويجب أن يظهر الوصل نفسه، بحروف مقروءة، أجل 60 يوماً.')
      },
      {
        q:t('Le cabinet délivre-t-il ces documents ?', 'Does the firm issue these documents?', 'هل يسلم المكتب هذه الوثائق؟'),
        a:t('Non. Felexia Conseils est un cabinet privé. Le certificat est délivré par l’employeur. Le reçu est délivré par le salarié à l’employeur. Le contreseing, lorsque le salarié est illettré, est celui de l’agent chargé de l’inspection de travail.', 'No. Felexia Conseils is a private firm. The certificate is issued by the employer. The receipt is given by the employee to the employer. The countersignature, when the employee cannot read, is that of the official in charge of labour inspection.', 'لا. فـ Felexia Conseils مكتب خاص. والشهادة يسلمها المشغل. والوصل يسلمه الأجير للمشغل. والتوقيع بالعطف، حين يكون الأجير أمياً، هو توقيع العون المكلف بتفتيش الشغل.')
      }
    ],
    links:[
      link('/fr/guides/contrat-de-travail-au-maroc/', 'Le contrat de travail', 'The employment contract', 'عقد الشغل'),
      link('/fr/guides/preavis-rupture-contrat-maroc/', 'Le préavis de rupture', 'Notice of termination', 'أجل إنهاء العقد'),
      link('/fr/guides/indemnite-de-licenciement-au-maroc/', 'L’indemnité de licenciement', 'The dismissal indemnity', 'تعويض الفصل'),
      link('guides/demission-salarie-cdi-maroc-2026', 'La démission du salarié', 'The employee’s resignation', 'استقالة الأجير'),
      link('contact', 'Demander un échange', 'Request a conversation', 'طلب حوار')
    ],
    sources
  }
];
