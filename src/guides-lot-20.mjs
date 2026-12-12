const t = (fr, en, ar) => ({fr, en, ar});
const link = (path, fr, en, ar) => ({path, label:t(fr, en, ar)});
const src = (fr, en, ar, href) => ({name:t(fr, en, ar), href});

const adala = 'https://adala.justice.gov.ma/api/uploads/2024/12/02/%D8%B8%D9%87%D9%8A%D8%B1%20%D8%B4%D8%B1%D9%8A%D9%81%20%D8%A8%D9%85%D8%AB%D8%A7%D8%A8%D8%A9%20%D9%82%D8%A7%D9%86%D9%88%D9%86%20%D8%B1%D9%82%D9%85%201.72.184%20%D9%8A%D8%AA%D8%B9%D9%84%D9%82%20%D8%A8%D9%86%D8%B8%D8%A7%D9%85%20%D8%A7%D9%84%D8%B6%D9%85%D8%A7%D9%86%20%D8%A7%D9%84%D8%A7%D8%AC%D8%AA%D9%85%D8%A7%D8%B9%D9%8A-1733144768946.pdf';
const cnss = 'https://www.cnss.ma/ar/node/789';

const sources = [
  src(
    'Ministère de la Justice, portail Adala, dahir portant loi n° 1-72-184 du 27 juillet 1972 relatif au régime de sécurité sociale, consolidation datée du 24 janvier 2019, chapitre IV bis, articles 46 bis à 46 quinquies, et articles 1, 20, 62, 64, 66, 75 et 77',
    'Ministry of Justice, Adala portal, dahir-law 1-72-184 of 27 July 1972 on the social security scheme, consolidation dated 24 January 2019, chapter IV bis, articles 46 bis to 46 quinquies, and articles 1, 20, 62, 64, 66, 75 and 77',
    'وزارة العدل، بوابة عدالة، الظهير الشريف بمثابة قانون رقم 1.72.184 بتاريخ 27 يوليوز 1972 المتعلق بنظام الضمان الاجتماعي، صيغة محينة بتاريخ 24 يناير 2019، الباب الرابع المكرر، الفصول 46 المكرر إلى 46 المكرر أربع مرات، والفصول 1 و20 و62 و64 و66 و75 و77',
    adala
  ),
  src(
    'Même consolidation, note sur la loi n° 03-14 promulguée par le dahir n° 1-14-143 du 22 août 2014, Bulletin officiel n° 6290 du 11 septembre 2014, page 6810',
    'The same consolidation, note on Law 03-14 promulgated by dahir 1-14-143 of 22 August 2014, Official Gazette No. 6290 of 11 September 2014, page 6810',
    'الصيغة نفسها، حاشية بشأن القانون رقم 03.14 الصادر بتنفيذه الظهير الشريف رقم 1.14.143 بتاريخ 22 أغسطس 2014، الجريدة الرسمية عدد 6290 بتاريخ 11 شتنبر 2014، الصفحة 6810',
    adala
  ),
  src(
    'Caisse nationale de sécurité sociale, page « التعويض عن فقدان الشغل »',
    'National Social Security Fund, page on the job-loss indemnity',
    'الصندوق الوطني للضمان الاجتماعي، صفحة «التعويض عن فقدان الشغل»',
    cnss
  ),
  src(
    'Secrétariat général du gouvernement, pour le Bulletin officiel cité par la note Adala',
    'General Secretariat of the Government, for the Official Gazette cited in the Adala note',
    'الأمانة العامة للحكومة، من أجل الجريدة الرسمية المذكورة في حاشية عدالة',
    'https://www.sgg.gov.ma/'
  )
];

export const lot20 = [
  {
    slug:'indemnite-perte-emploi-ipe-cnss-maroc-2026',
    category:t('Droit du travail', 'Labour law', 'قانون الشغل'),
    modifiedOn:'2026-12-12',
    seoTitle:t(
      'Indemnité pour perte d’emploi CNSS 2026',
      'CNSS job-loss indemnity in Morocco 2026',
      'التعويض عن فقدان الشغل 2026'
    ),
    updated:t(
      'Dernière mise à jour : 12 décembre 2026. Le texte lu est la consolidation Adala du 24 janvier 2019. Une consolidation postérieure n’a pas été lue. La page de la CNSS peut changer. Relisez-les avant de déposer.',
      'Last updated: 12 December 2026. The text read is the Adala consolidation of 24 January 2019. A later consolidation was not read. The CNSS page can change. Read them again before you file.',
      'آخر تحيين: 12 ديسمبر 2026. النص المقروء هو الصيغة المحينة لعدالة بتاريخ 24 يناير 2019. ولم تُقرأ صيغة لاحقة. ويمكن أن تتغير صفحة الصندوق. أعيدوا قراءتهما قبل الإيداع.'
    ),
    title:t(
      'Indemnité pour perte d’emploi (IPE) CNSS au Maroc 2026',
      'CNSS job-loss indemnity (IPE) in Morocco in 2026',
      'التعويض عن فقدان الشغل لدى الصندوق الوطني للضمان الاجتماعي 2026'
    ),
    description:t(
      'La loi n° 03-14 a ajouté au dahir n° 1-72-184 une indemnité pour perte d’emploi. Dans la consolidation Adala du 24 janvier 2019, elle suppose une perte involontaire, 780 jours d’assurance dont 260 sur douze mois, l’inscription comme demandeur d’emploi et l’aptitude au travail. Elle vaut 70 % du salaire mensuel moyen déclaré sur 36 mois, sans dépasser le salaire minimum légal, pendant six mois. Le cabinet ne la verse pas.',
      'Law 03-14 added a job-loss indemnity to dahir 1-72-184. In the Adala consolidation of 24 January 2019, it requires an involuntary loss, 780 days of insurance of which 260 fall in twelve months, registration as a jobseeker and fitness for work. It equals 70% of the average monthly wage declared over 36 months, without exceeding the legal minimum wage, for six months. The firm does not pay it.',
      'أضاف القانون رقم 03.14 إلى الظهير رقم 1.72.184 تعويضاً عن فقدان الشغل. وفي الصيغة المحينة لعدالة بتاريخ 24 يناير 2019، يشترط فقداناً غير إرادي و780 يوماً من التأمين منها 260 خلال اثني عشر شهراً، والتسجيل كطالب للشغل والقدرة على العمل. ويساوي 70% من الأجر الشهري المتوسط المصرح به خلال 36 شهراً، دون تجاوز الحد الأدنى القانوني للأجر، لمدة ستة أشهر. والمكتب لا يصرفه.'
    ),
    sections:[
      {
        heading:t('Le texte lu', 'The text read', 'النص المقروء'),
        paragraphs:[
          t(
            'Le texte lu est la consolidation publiée par le ministère de la Justice sur Adala, datée du 24 janvier 2019, du dahir portant loi n° 1-72-184 du 27 juillet 1972 relatif au régime de sécurité sociale. Sa note dit que la loi n° 03-14, promulguée par le dahir n° 1-14-143 du 22 août 2014, a été publiée au Bulletin officiel n° 6290 du 11 septembre 2014, page 6810. Cette loi a ajouté le chapitre sur l’indemnité pour perte d’emploi. Une consolidation postérieure au 24 janvier 2019 n’a pas été lue pour ce guide. Le corps du Bulletin officiel n’a pas été relu page par page. Les chiffres ci-dessous sont ceux du texte lu.',
            'The text read is the consolidation published by the Ministry of Justice on Adala, dated 24 January 2019, of dahir-law 1-72-184 of 27 July 1972 on the social security scheme. Its note says that Law 03-14, promulgated by dahir 1-14-143 of 22 August 2014, was published in Official Gazette No. 6290 of 11 September 2014, page 6810. That law added the chapter on the job-loss indemnity. A consolidation later than 24 January 2019 was not read for this guide. The body of the Official Gazette was not read again page by page. The figures below are those of the text read.',
            'النص المقروء هو الصيغة التي نشرتها وزارة العدل على عدالة، المؤرخة في 24 يناير 2019، للظهير الشريف بمثابة قانون رقم 1.72.184 بتاريخ 27 يوليوز 1972 المتعلق بنظام الضمان الاجتماعي. وتقول حاشيتها إن القانون رقم 03.14، الصادر بتنفيذه الظهير الشريف رقم 1.14.143 بتاريخ 22 أغسطس 2014، نُشر في الجريدة الرسمية عدد 6290 بتاريخ 11 شتنبر 2014، الصفحة 6810. وقد أضاف هذا القانون الباب المتعلق بالتعويض عن فقدان الشغل. ولم تُقرأ من أجل هذا الدليل صيغة لاحقة لتاريخ 24 يناير 2019. ولم يُعد متن الجريدة الرسمية صفحة صفحة. والأرقام أدناه هي أرقام النص المقروء.'
          ),
          t(
            'Felexia Conseils est un cabinet privé de conseil, non affilié à l’administration. Il ne verse pas l’indemnité. Il n’inscrit pas le demandeur d’emploi. Il ne remplace pas la Caisse nationale de sécurité sociale ni l’Agence nationale pour la promotion de l’emploi et des compétences. Il ne délivre aucun des documents que la page de la Caisse énumère.',
            'Felexia Conseils is a private advisory firm, not affiliated with the administration. It does not pay the indemnity. It does not register the jobseeker. It does not replace the National Social Security Fund or the National Agency for the Promotion of Employment and Skills. It issues none of the documents listed on the Fund’s page.',
            'Felexia Conseils مكتب خاص للاستشارة، غير تابع للإدارة. وهو لا يصرف التعويض. ولا يسجل طالب الشغل. ولا يحل محل الصندوق الوطني للضمان الاجتماعي ولا الوكالة الوطنية لإنعاش التشغيل والكفاءات. ولا يسلم أياً من الوثائق التي تسردها صفحة الصندوق.'
          )
        ]
      },
      {
        heading:t('Qui peut la demander', 'Who can claim it', 'من يمكنه طلبه'),
        paragraphs:[
          t(
            'L’article 1 range l’indemnité pour perte d’emploi des salariés parmi les prestations à court terme que la Caisse sert. L’article 46 bis l’accorde à l’assuré qui remplit quatre conditions ensemble. Il a perdu son emploi de façon involontaire. Il justifie d’une période d’assurance d’au moins 780 jours pendant les trois années qui précèdent la date de la perte, dont 260 jours pendant les douze mois qui précèdent cette date. Il est inscrit comme demandeur d’emploi auprès de l’Agence nationale pour la promotion de l’emploi et des compétences. Il est apte au travail.',
            'Article 1 places the job-loss indemnity for employees among the short-term benefits the Fund pays. Article 46 bis grants it to the insured person who meets four conditions together. The person has lost the job involuntarily. The person proves an insurance period of at least 780 days during the three years before the date of the loss, of which 260 days fall in the twelve months before that date. The person is registered as a jobseeker with the National Agency for the Promotion of Employment and Skills. The person is fit for work.',
            'يرتب الفصل الأول التعويض عن فقدان الشغل للعمال الأجراء ضمن التعويضات القصيرة الأمد التي يؤديها الصندوق. ويخوّله الفصل 46 المكرر للمؤمن له الذي يستوفي أربعة شروط معاً. فقد شغله بكيفية لا إرادية. ويثبت فترة تأمين لا تقل عن 780 يوماً خلال السنوات الثلاث السابقة لتاريخ الفقدان، منها 260 يوماً خلال الاثني عشر شهراً السابقة لهذا التاريخ. وهو مسجل كطالب للشغل لدى الوكالة الوطنية لإنعاش التشغيل والكفاءات. وهو قادر على العمل.'
          ),
          t(
            'Les jours validés au titre de l’assurance volontaire de l’article 5 ne comptent pas dans ces 780 jours ni dans ces 260 jours. Le texte lu ne définit pas le mot « involontaire » et ne nomme pas la démission. La [démission du salarié](guides/demission-salarie-cdi-maroc-2026) est un autre acte. Ce guide ne décide pas, à la place de la Caisse, si une démission est une perte involontaire.',
            'Days validated under the voluntary insurance of article 5 do not count toward those 780 days or those 260 days. The text read does not define the word “involuntary” and does not name resignation. An [employee’s resignation](guides/demission-salarie-cdi-maroc-2026) is a different act. This guide does not decide, in place of the Fund, whether a resignation is an involuntary loss.',
            'والأيام المسجلة برسم التأمين الاختياري المنصوص عليه في الفصل 5 لا تُحتسب في هذه الأيام الـ780 ولا في هذه الأيام الـ260. والنص المقروء لا يعرف كلمة «لا إرادية» ولا يسمي الاستقالة. و[استقالة الأجير](guides/demission-salarie-cdi-maroc-2026) عمل آخر. ولا يقرر هذا الدليل، بدل الصندوق، هل الاستقالة فقدان غير إرادي.'
          ),
          t(
            'L’article 64 refuse l’indemnité, et les indemnités journalières, au titulaire d’une pension d’invalidité ou de vieillesse. L’article 20 dit que le taux de cotisation est fixé par décret. Ce guide n’a pas lu ce décret et n’en recopie aucun taux. Le même article 20 exclut l’indemnité pour perte d’emploi des cotisations assises, pour les marins pêcheurs à la part, sur les recettes brutes du bateau, et, pour les conducteurs professionnels non salariés du transport routier, sur le revenu déclaré. Il ne dit pas autre chose sur ces deux cas.',
            'Article 64 refuses the indemnity, and the daily benefits, to a person who holds an invalidity or old-age pension. Article 20 says that the contribution rate is set by decree. This guide has not read that decree and copies none of its rates. The same article 20 excludes the job-loss indemnity from the contributions based, for share fishermen, on the boat’s gross receipts, and, for non-salaried professional drivers in road transport, on the declared income. It says nothing else about those two cases.',
            'ويرفض الفصل 64 التعويض، والتعويضات اليومية، لصاحب راتب زمانة أو شيخوخة. ويقول الفصل 20 إن مقدار واجب الاشتراك يحدد بمرسوم. ولم يُقرأ هذا المرسوم ولا يُنسخ أي سعر منه. ويستثني الفصل 20 نفسه التعويض عن فقدان الشغل من واجب الاشتراك المقتطع، بالنسبة إلى البحارة الصيادين بالمحاصة، من المداخيل الإجمالية للباخرة، وبالنسبة إلى السائقين المهنيين غير الأجراء في النقل الطرقي، من الدخل المصرح به. وهو لا يقول غير ذلك عن هاتين الحالتين.'
          )
        ]
      },
      {
        heading:t('Le montant et la durée', 'The amount and the length', 'المقدار والمدة'),
        paragraphs:[
          t(
            'L’article 46 ter accorde l’indemnité pendant six mois à compter du jour qui suit la date de la perte d’emploi. Elle est égale à 70 % du salaire mensuel moyen déclaré pour le salarié pendant les trente-six mois qui précèdent la date de la perte. Elle ne peut pas dépasser le salaire minimum légal. Le texte lu ne donne pas ce minimum en dirhams. Ce guide ne le convertit pas. La page de la Caisse montre des exemples en dirhams. Ces exemples ne sont pas recopiés ici, parce que les articles lus ne fixent pas le minimum par un chiffre.',
            'Article 46 ter grants the indemnity for six months from the day after the date of the loss of employment. It equals 70% of the average monthly wage declared for the employee during the thirty-six months before the date of the loss. It cannot exceed the legal minimum wage. The text read does not give that minimum in dirhams. This guide does not convert it. The Fund’s page shows examples in dirhams. Those examples are not copied here, because the articles read do not set the minimum as a figure.',
            'ويمنح الفصل 46 المكرر مرتين التعويض لمدة ستة أشهر تبتدئ من اليوم الموالي لتاريخ فقدان الشغل. ويساوي 70% من الأجر الشهري المتوسط المصرح به لفائدة الأجير خلال الستة والثلاثين شهراً السابقة لتاريخ الفقدان. ولا يمكن أن يتجاوز الحد الأدنى القانوني للأجر. والنص المقروء لا يعطي هذا الحد بالدراهم. وهذا الدليل لا يحوّله. وتعرض صفحة الصندوق أمثلة بالدراهم. ولا تُنسخ هذه الأمثلة هنا، لأن الفصول المقروءة لا تحدد الحد الأدنى برقم.'
          ),
          t(
            'Le même article permet d’en bénéficier de nouveau si les conditions de l’article 46 bis sont à nouveau remplies. Si l’assuré qui la reçoit meurt, le montant qui lui est dû et qui ne lui a pas encore été versé à la date du décès est payé à ses ayants droit dans les conditions de l’article 45. Cet article 45 n’est pas recopié ici.',
            'The same article allows the person to receive it again if the conditions of article 46 bis are met again. If the insured person who receives it dies, the amount owed and not yet paid on the date of death is paid to the heirs on the conditions of article 45. That article 45 is not copied here.',
            'ويسمح الفصل نفسه بالاستفادة من جديد إذا استُوفيت من جديد شروط الفصل 46 المكرر. وإذا توفي المؤمن له الذي يتقاضاه، يُصرف المبلغ المستحق له وغير المدفوع في تاريخ الوفاة لذوي حقوقه وفق شروط الفصل 45. ولا يُنسخ هذا الفصل 45 هنا.'
          ),
          t(
            'Cette indemnité n’est pas l’[indemnité de licenciement](/fr/guides/indemnite-de-licenciement-au-maroc/) que l’employeur peut devoir, ni les dommages-intérêts du [licenciement pour motif économique](guides/licenciement-motif-economique-maroc-2026). L’article 53 du Code du travail renvoie, pour une perte d’emploi économique, technologique ou structurelle, à la législation en vigueur. Il n’en fixe pas le montant. Le montant lu ici est celui de l’article 46 ter du dahir de 1972.',
            'This indemnity is not the [dismissal indemnity](/fr/guides/indemnite-de-licenciement-au-maroc/) the employer may owe, nor the damages for [dismissal for economic reasons](guides/licenciement-motif-economique-maroc-2026). Article 53 of the Labour Code refers, for a loss of employment that is economic, technological or structural, to the legislation in force. It does not set the amount. The amount read here is that of article 46 ter of the 1972 dahir.',
            'وهذا التعويض ليس [تعويض الفصل](/fr/guides/indemnite-de-licenciement-au-maroc/) الذي قد يتحمله المشغل، ولا التعويض عن [الفصل لسبب اقتصادي](guides/licenciement-motif-economique-maroc-2026). وتحيل المادة 53 من مدونة الشغل، بالنسبة إلى فقدان الشغل لأسباب اقتصادية أو تكنولوجية أو هيكلية، على التشريع الجاري. وهي لا تحدد المقدار. والمقدار المقروء هنا هو مقدار الفصل 46 المكرر مرتين من ظهير 1972.'
          )
        ]
      },
      {
        heading:t('Le délai et la reprise du travail', 'The time limit and returning to work', 'الأجل واستئناف العمل'),
        paragraphs:[
          t(
            'L’article 46 quater exige, sous peine de déchéance, que la demande soit déposée à la Caisse nationale de sécurité sociale dans le délai de soixante jours du premier jour de la perte d’emploi. La force majeure est l’exception que le texte nomme. Il ne liste pas les cas de force majeure.',
            'Article 46 quater requires, on pain of forfeiture, that the claim be filed with the National Social Security Fund within sixty days of the first day of the loss of employment. Force majeure is the exception the text names. It does not list the cases of force majeure.',
            'يشترط الفصل 46 المكرر ثلاث مرات، تحت طائلة سقوط الحق، إيداع الطلب لدى الصندوق الوطني للضمان الاجتماعي داخل أجل الستين يوماً من اليوم الأول لفقدان الشغل. والقوة القاهرة هي الاستثناء الذي يسميه النص. وهو لا يسرد حالاتها.'
          ),
          t(
            'L’article 46 quinquies oblige l’assuré qui trouve un emploi pendant les six mois à en informer la Caisse par écrit, dans un délai qui ne dépasse pas huit jours à compter de la date où il obtient cet emploi. L’article 75 applique à celui qui méconnaît cette obligation la peine de son premier alinéa : une amende de 500 à 1 000 dirhams, qui peut être portée au double en cas de récidive, et la restitution du double de la somme payée à tort. Le même article vise d’abord le travailleur qui fait sciemment de fausses déclarations pour recevoir des prestations auxquelles il n’a pas droit. L’emprisonnement écrit dans l’alinéa suivant vise l’employeur qui retient indûment la cotisation précomptée. Il n’est pas, dans le texte lu, la peine de l’assuré qui omet l’information de l’article 46 quinquies.',
            'Article 46 quinquies requires the insured person who finds a job during the six months to tell the Fund in writing, within a period that does not exceed eight days from the date the job is obtained. Article 75 applies to a person who breaches that duty the penalty of its first paragraph: a fine of 500 to 1,000 dirhams, which can be doubled in case of a repeat offence, and repayment of double the sum wrongly paid. The same article first covers the worker who knowingly makes false statements in order to receive benefits to which the worker has no right. The imprisonment written in the next paragraph covers the employer who wrongfully keeps the withheld contribution. In the text read, it is not the penalty of the insured person who omits the notice in article 46 quinquies.',
            'يلزم الفصل 46 المكرر أربع مرات المؤمن له الذي يحصل على عمل خلال الأشهر الستة بإخبار الصندوق كتابة، في أجل لا يتجاوز ثمانية أيام من تاريخ حصوله على هذا العمل. ويطبق الفصل 75 على من يخالف هذا الالتزام عقوبة فقرته الأولى: غرامة من 500 إلى 1 000 درهم، يمكن رفعها إلى الضعف في حالة العود، وإرجاع ضعف المبلغ المؤدى بصفة غير قانونية. ويتناول الفصل نفسه أولاً الشغال الذي يدلي عمداً بتصريحات غير صحيحة لقبض تعويضات لا حق له فيها. والحبس المكتوب في الفقرة الموالية يخص المشغل الذي يحتفظ بغير حق بواجب الاشتراك المقتطع. وهو ليس، في النص المقروء، عقوبة المؤمن له الذي يغفل إخبار الفصل 46 المكرر أربع مرات.'
          ),
          t(
            'La page de la Caisse dit que le versement s’arrête si un travail salarié reprend. L’article 77 prescrit par cinq ans l’action de l’assuré en paiement de l’indemnité. Le délai part du premier jour du mois civil qui suit le mois auquel les prestations se rapportent. L’article 66 renvoie les modalités de versement au règlement intérieur. Ce règlement n’a pas été lu. Aucun calendrier de paiement n’est donc recopié.',
            'The Fund’s page says that payment stops if salaried work resumes. Article 77 sets a five-year prescription for the insured person’s action to obtain payment of the indemnity. The period starts on the first day of the civil month after the month to which the benefits relate. Article 66 refers the methods of payment to the internal rules. Those rules were not read. No payment calendar is therefore copied.',
            'وتقول صفحة الصندوق إن الصرف يتوقف إذا استُؤنف عمل مأجور. ويقرر الفصل 77 تقادم دعوى المؤمن له لأداء التعويض بمضي خمس سنوات. ويبتدئ الأجل من اليوم الأول من الشهر المدني الموالي للشهر الذي تتعلق به التعويضات. ويحيل الفصل 66 كيفيات الأداء إلى النظام الداخلي. ولم يُقرأ هذا النظام. ولذلك لا يُنسخ أي جدول أداء.'
          )
        ]
      },
      {
        heading:t('Ce que la page de la Caisse ajoute', 'What the Fund’s page adds', 'ما تضيفه صفحة الصندوق'),
        paragraphs:[
          t(
            'La page de la Caisse sur l’indemnité reprend les conditions, les 70 %, les six mois et le délai de soixante jours. Elle ajoute des points que les articles lus ne détaillent pas. Elle présente l’indemnité comme un accompagnement de l’assuré qui a perdu son travail de façon involontaire et qui cherche sérieusement un nouvel emploi. Elle dit que, pendant la période, l’assuré doit suivre un programme de réadaptation si cela est nécessaire pour revenir au marché du travail. Les articles 46 bis à 46 quinquies, tels que lus, ne décrivent pas ce programme.',
            'The Fund’s page on the indemnity repeats the conditions, the 70%, the six months and the sixty-day period. It adds points that the articles read do not set out. It presents the indemnity as support for the insured person who has lost work involuntarily and is seriously looking for new work. It says that, during the period, the insured person must follow a rehabilitation programme if that is needed in order to return to the labour market. Articles 46 bis to 46 quinquies, as read, do not describe that programme.',
            'وتعيد صفحة الصندوق عن التعويض الشروط ونسبة 70% والأشهر الستة وأجل الستين يوماً. وتضيف نقاطاً لا تفصلها الفصول المقروءة. وتعرض التعويض كمواكبة للمؤمن له الذي فقد عمله بكيفية لا إرادية ويبحث بجد عن عمل جديد. وتقول إنه، خلال المدة، يجب أن يخضع لبرنامج إعادة تأهيل إذا اقتضى الأمر ذلك للعودة إلى سوق الشغل. والفصول 46 المكرر إلى 46 المكرر أربع مرات، كما قُرئت، لا تصف هذا البرنامج.'
          ),
          t(
            'La même page dit que la période d’indemnisation est une période d’assurance. Elle ouvre droit aux indemnités de maladie et aux allocations familiales, et elle est prise en compte pour le droit à la pension de retraite. L’article 62, dans le texte lu, vise les périodes pendant lesquelles l’assuré a reçu des indemnités journalières. Il leur affecte un salaire fictif, dans la limite du salaire soumis à cotisation. Il ne recopie pas la phrase de la page sur la pension. Les deux textes se lisent chacun pour ce qu’il dit.',
            'The same page says that the indemnity period is an insurance period. It opens a right to sickness benefits and family allowances, and it is taken into account for the right to the retirement pension. Article 62, in the text read, covers periods during which the insured person received daily benefits. It assigns them a fictitious wage, within the wage subject to contribution. It does not copy the page’s sentence on the pension. The two texts are each read for what they say.',
            'وتقول الصفحة نفسها إن فترة التعويض فترة تأمين. وهي تفتح الحق في تعويضات المرض والتعويضات العائلية، وتُؤخذ في الحسبان لحق راتب التقاعد. ويتناول الفصل 62، في النص المقروء، المدد التي تلقى فيها المؤمن له تعويضات يومية. ويخصص لها أجراً صورياً في حدود الأجرة المفروض عليها واجب الاشتراك. وهو لا ينسخ جملة الصفحة عن الراتب. ويُقرأ كل نص لما يقوله.'
          ),
          t(
            'La page demande le dépôt dans une agence, et elle liste des pièces : la demande, une copie de la carte d’identité nationale, ou un titre de séjour ou un passeport si la Caisse ne l’a pas déjà, un procès-verbal de l’agent chargé de l’inspection du travail qui indique clairement le motif et la date de la perte, une copie du contrat si la perte tient au contrat, une copie du jugement définitif s’il n’y a pas eu d’accord par cet agent, ou du jugement de première instance avec une attestation de non-opposition, et un relevé bancaire si la Caisse ne l’a pas déjà. Elle donne des références d’imprimés, dont la demande, la déclaration de reprise du travail et la demande des ayants droit. Cette liste est celle de la page. Elle n’est pas un article du dahir lu. Elle peut changer. Le cabinet ne délivre aucune de ces pièces.',
            'The page asks for filing at an agency, and it lists papers: the claim, a copy of the national identity card, or a residence permit or a passport if the Fund does not already have it, a report by the official in charge of labour inspection that clearly states the reason and the date of the loss, a copy of the contract if the loss relates to the contract, a copy of the final judgment if there was no agreement through that official, or of the first-instance judgment with a certificate that there was no opposition, and a bank statement if the Fund does not already have it. It gives form references, including the claim, the notice that work has resumed and the heirs’ claim. That list is the page’s list. It is not an article of the dahir read. It can change. The firm issues none of these papers.',
            'وتطلب الصفحة الإيداع في وكالة، وتسرد وثائق: الطلب، ونسخة من البطاقة الوطنية للتعريف، أو سند إقامة أو جواز سفر إذا لم يكن الصندوق يتوفر عليه سلفاً، ومحضراً للعون المكلف بتفتيش الشغل يبين بوضوح سبب الفقدان وتاريخه، ونسخة من العقد إذا كان الفقدان متعلقاً بالعقد، ونسخة من الحكم النهائي إذا لم يحصل اتفاق بواسطة هذا العون، أو من الحكم الابتدائي مع شهادة عدم التعرض، وشهادة بنكية إذا لم يكن الصندوق يتوفر عليها سلفاً. وتعطي مراجع مطبوعات، منها الطلب والتصريح باستئناف العمل وطلب ذوي الحقوق. وهذه القائمة قائمة الصفحة. وهي ليست فصلاً من الظهير المقروء. ويمكن أن تتغير. والمكتب لا يسلم أياً من هذه الوثائق.'
          )
        ]
      },
      {
        heading:t('Ce que le cabinet ne fait pas', 'What the firm does not do', 'ما لا يفعله المكتب'),
        paragraphs:[
          t(
            'Préparer le dossier ne remplace pas le dépôt à la Caisse ni l’inscription comme demandeur d’emploi. Le [certificat de travail](guides/certificat-travail-solde-tout-compte-maroc-2026) est un document de l’employeur. La [déclaration à la Caisse](/fr/guides/declaration-cnss-maroc/) et [Damancom](/fr/guides/guide-damancom-cnss-maroc/) sont d’autres obligations. Les [cotisations](/fr/guides/cotisations-cnss-maroc-2026/) ont leur page. Aucune de ces pages ne calcule l’indemnité de l’article 46 ter.',
            'Preparing the file does not replace filing with the Fund or registering as a jobseeker. The [work certificate](guides/certificat-travail-solde-tout-compte-maroc-2026) is an employer’s document. The [filing with the Fund](/fr/guides/declaration-cnss-maroc/) and [Damancom](/fr/guides/guide-damancom-cnss-maroc/) are other duties. [Contributions](/fr/guides/cotisations-cnss-maroc-2026/) have their own page. None of those pages calculates the indemnity in article 46 ter.',
            'وتحضير الملف لا يحل محل الإيداع لدى الصندوق ولا التسجيل كطالب للشغل. و[شهادة الشغل](guides/certificat-travail-solde-tout-compte-maroc-2026) وثيقة المشغل. و[التصريح لدى الصندوق](/fr/guides/declaration-cnss-maroc/) و[ضمانكم](/fr/guides/guide-damancom-cnss-maroc/) التزامان آخران. و[واجبات الاشتراك](/fr/guides/cotisations-cnss-maroc-2026/) لها صفحتها. ولا تحتسب أي من هذه الصفحات تعويض الفصل 46 المكرر مرتين.'
          ),
          t(
            'Ce guide ne lit pas le traitement fiscal de l’indemnité. Aucun article du Code général des impôts n’a été ouvert pour cette page. Un chiffre d’impôt n’y est donc pas écrit. Les coordonnées du cabinet sont le mobile et le WhatsApp 06 61 40 03 52, le fixe 05 25 41 05 83, l’adresse contact@felexiaconseils.com et le site www.felexiaconseils.com. Un échange se demande au [contact](contact) ou par [WhatsApp](https://wa.me/212661400352).',
            'This guide does not read the tax treatment of the indemnity. No article of the General Tax Code was opened for this page. A tax figure is therefore not written here. The firm’s details are the mobile and WhatsApp 06 61 40 03 52, the landline 05 25 41 05 83, the address contact@felexiaconseils.com and the site www.felexiaconseils.com. A conversation is requested through [contact](contact) or by [WhatsApp](https://wa.me/212661400352).',
            'وهذا الدليل لا يقرأ المعاملة الجبائية للتعويض. ولم تُفتح أي مادة من المدونة العامة للضرائب من أجل هذه الصفحة. ولذلك لا يُكتب فيها رقم ضريبي. وعناوين المكتب هي الهاتف المحمول وواتساب 06 61 40 03 52، والهاتف الثابت 05 25 41 05 83، والعنوان contact@felexiaconseils.com والموقع www.felexiaconseils.com. ويُطلب حوار عبر [الاتصال](contact) أو عبر [واتساب](https://wa.me/212661400352).'
          )
        ]
      }
    ],
    faqs:[
      {
        q:t('L’indemnité est-elle versée par l’employeur ?', 'Does the employer pay the indemnity?', 'هل يصرف المشغل التعويض؟'),
        a:t('Non dans le texte lu. L’article 46 quater dépose la demande à la Caisse nationale de sécurité sociale. L’indemnité de licenciement due par l’employeur est une autre somme. Felexia Conseils ne verse ni l’une ni l’autre.', 'Not in the text read. Article 46 quater files the claim with the National Social Security Fund. The dismissal indemnity owed by the employer is a different sum. Felexia Conseils pays neither.', 'لا في النص المقروء. والفصل 46 المكرر ثلاث مرات يودع الطلب لدى الصندوق الوطني للضمان الاجتماعي. وتعويض الفصل الذي يتحمله المشغل مبلغ آخر. وFelexia Conseils لا يصرف أياً منهما.')
      },
      {
        q:t('Quelles sont les quatre conditions de l’article 46 bis ?', 'What are the four conditions in article 46 bis?', 'ما الشروط الأربعة في الفصل 46 المكرر؟'),
        a:t('Une perte involontaire, au moins 780 jours d’assurance dans les trois années dont 260 dans les douze mois, l’inscription comme demandeur d’emploi, et l’aptitude au travail. Les jours de l’assurance volontaire ne comptent pas.', 'An involuntary loss, at least 780 days of insurance in the three years of which 260 fall in the twelve months, registration as a jobseeker, and fitness for work. Voluntary-insurance days do not count.', 'فقدان غير إرادي، و780 يوماً على الأقل من التأمين خلال السنوات الثلاث منها 260 خلال الاثني عشر شهراً، والتسجيل كطالب للشغل، والقدرة على العمل. وأيام التأمين الاختياري لا تُحتسب.')
      },
      {
        q:t('Quel montant le texte lu fixe-t-il ?', 'What amount does the text read set?', 'أي مقدار يحدده النص المقروء؟'),
        a:t('70 % du salaire mensuel moyen déclaré sur les trente-six mois, sans dépasser le salaire minimum légal, pendant six mois. Le texte lu ne donne pas ce minimum en dirhams.', '70% of the average monthly wage declared over the thirty-six months, without exceeding the legal minimum wage, for six months. The text read does not give that minimum in dirhams.', '70% من الأجر الشهري المتوسط المصرح به خلال الستة والثلاثين شهراً، دون تجاوز الحد الأدنى القانوني للأجر، لمدة ستة أشهر. والنص المقروء لا يعطي هذا الحد بالدراهم.')
      },
      {
        q:t('Quel est le délai de dépôt ?', 'What is the filing period?', 'ما أجل الإيداع؟'),
        a:t('Soixante jours du premier jour de la perte d’emploi, sous peine de déchéance, sauf force majeure. Le texte lu ne liste pas les cas de force majeure.', 'Sixty days from the first day of the loss of employment, on pain of forfeiture, except for force majeure. The text read does not list the cases of force majeure.', 'ستون يوماً من اليوم الأول لفقدان الشغل، تحت طائلة سقوط الحق، ما عدا القوة القاهرة. والنص المقروء لا يسرد حالاتها.')
      },
      {
        q:t('Que faire si un emploi est retrouvé ?', 'What if a job is found?', 'ماذا إذا وُجد عمل؟'),
        a:t('L’article 46 quinquies impose un écrit à la Caisse dans les huit jours. La page de la Caisse dit que le versement s’arrête si le travail salarié reprend. L’article 75 vise une amende de 500 à 1 000 dirhams si l’information n’est pas faite.', 'Article 46 quinquies requires a writing to the Fund within eight days. The Fund’s page says that payment stops if salaried work resumes. Article 75 provides a fine of 500 to 1,000 dirhams if the notice is not given.', 'يفرض الفصل 46 المكرر أربع مرات كتابة إلى الصندوق خلال ثمانية أيام. وتقول صفحة الصندوق إن الصرف يتوقف إذا استُؤنف العمل المأجور. ويتناول الفصل 75 غرامة من 500 إلى 1 000 درهم إذا لم يتم الإخبار.')
      },
      {
        q:t('Le cabinet calcule-t-il ou verse-t-il l’indemnité ?', 'Does the firm calculate or pay the indemnity?', 'هل يحتسب المكتب التعويض أو يصرفه؟'),
        a:t('Non. Il est un cabinet privé. Il ne décide pas du droit, ne verse pas la somme et ne délivre pas les pièces demandées par la Caisse.', 'No. It is a private firm. It does not decide the right, does not pay the sum and does not issue the papers the Fund asks for.', 'لا. فهو مكتب خاص. ولا يقرر الحق، ولا يصرف المبلغ، ولا يسلم الوثائق التي يطلبها الصندوق.')
      }
    ],
    links:[
      link('guides/demission-salarie-cdi-maroc-2026', 'La démission du salarié', 'The employee’s resignation', 'استقالة الأجير'),
      link('/fr/guides/indemnite-de-licenciement-au-maroc/', 'L’indemnité de licenciement', 'The dismissal indemnity', 'تعويض الفصل'),
      link('guides/licenciement-motif-economique-maroc-2026', 'Le motif économique', 'Economic reasons', 'السبب الاقتصادي'),
      link('/fr/guides/cotisations-cnss-maroc-2026/', 'Les cotisations', 'Contributions', 'واجبات الاشتراك'),
      link('/fr/guides/declaration-cnss-maroc/', 'La déclaration à la Caisse', 'The filing with the Fund', 'التصريح لدى الصندوق'),
      link('guides/certificat-travail-solde-tout-compte-maroc-2026', 'Le certificat de travail', 'The work certificate', 'شهادة الشغل'),
      link('contact', 'Écrire au cabinet', 'Write to the firm', 'اكتبوا إلى المكتب')
    ],
    sources
  }
];
