const t = (fr, en, ar) => ({fr, en, ar});
const link = (path, fr, en, ar) => ({path, label:t(fr, en, ar)});
const src = (fr, en, ar, href) => ({name:t(fr, en, ar), href});

const bo = 'https://www.sgg.gov.ma/Portals/0/lois/Code_travail_fr.pdf';
const adala = 'https://adala.justice.gov.ma/api/uploads/2024/04/30/code%20du%20travail-1714463246806.pdf';

const sources = [
  src(
    'Bulletin officiel n° 5210 du 16 rabii I 1425 (6 mai 2004), traduction officielle de la loi n° 65-99, articles 41, 43, 51, 52, 53, 58, 66 à 71, 78 et 508',
    'Official Gazette No. 5210 of 16 Rabii I 1425 (6 May 2004), official translation of Law 65-99, articles 41, 43, 51, 52, 53, 58, 66 to 71, 78 and 508',
    'الجريدة الرسمية عدد 5210 بتاريخ 16 ربيع الأول 1425 (6 ماي 2004)، الترجمة الرسمية للقانون رقم 65.99، المواد 41 و43 و51 و52 و53 و58 و66 إلى 71 و78 و508',
    bo
  ),
  src(
    'Ministère de la Justice, portail Adala, Code du travail, version consolidée au 26 octobre 2011, mêmes articles',
    'Ministry of Justice, Adala portal, Labour Code, consolidation of 26 October 2011, the same articles',
    'وزارة العدل، بوابة عدالة، مدونة الشغل، صيغة محينة بتاريخ 26 أكتوبر 2011، المواد نفسها',
    adala
  ),
  src(
    'Dahir n° 1-03-194 du 14 rejeb 1424 (11 septembre 2003) portant promulgation de la loi n° 65-99, tel que rappelé en tête de la consolidation Adala',
    'Dahir 1-03-194 of 14 Rajab 1424 (11 September 2003) promulgating Law 65-99, as stated at the head of the Adala consolidation',
    'الظهير الشريف رقم 1.03.194 بتاريخ 14 رجب 1424 (11 سبتمبر 2003) بتنفيذ القانون رقم 65.99، كما هو مذكور في صدر الصيغة المحينة لعدالة',
    adala
  ),
  src(
    'Consolidation Adala, note sur le décret n° 2-04-514 du 29 décembre 2004, Bulletin officiel n° 5280 du 6 janvier 2005, page 25. Ce guide n’a pas lu le corps du décret et n’en reprend aucun chiffre',
    'Adala consolidation, note on Decree 2-04-514 of 29 December 2004, Official Gazette No. 5280 of 6 January 2005, page 25. This guide has not read the body of the decree and repeats none of its figures',
    'الصيغة المحينة لعدالة، حاشية بشأن المرسوم رقم 2.04.514 بتاريخ 29 ديسمبر 2004، الجريدة الرسمية عدد 5280 بتاريخ 6 يناير 2005، الصفحة 25. لم يُقرأ متن المرسوم ولا يُعاد أي رقم منه',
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
  )
];

export const lot12 = [
  {
    slug:'licenciement-motif-economique-maroc-2026',
    category:t('Droit du travail', 'Labour law', 'قانون الشغل'),
    modifiedOn:'2026-12-05',
    updated:t(
      'Dernière mise à jour : 5 décembre 2026. Les textes lus sont le Bulletin officiel n° 5210 et la consolidation du ministère de la Justice au 26 octobre 2011. Relisez-les avant de décider.',
      'Last updated: 5 December 2026. The texts read are Official Gazette No. 5210 and the Ministry of Justice consolidation of 26 October 2011. Read them again before you decide.',
      'آخر تحيين: 5 ديسمبر 2026. النصان المقروءان هما الجريدة الرسمية عدد 5210 والصيغة المحينة لوزارة العدل بتاريخ 26 أكتوبر 2011. أعيدوا قراءتهما قبل القرار.'
    ),
    title:t(
      'Licenciement pour motif économique au Maroc 2026',
      'Dismissal for economic reasons in Morocco in 2026',
      'الفصل لأسباب اقتصادية بالمغرب 2026'
    ),
    description:t(
      'Les articles 66 à 71 visent les motifs technologiques, structurels, similaires ou économiques, et la fermeture. Ils prévoient l’information des représentants, l’autorisation du gouverneur et l’ordre des départs. Les indemnités renvoient aux articles 51, 52 et 41. Le cabinet n’autorise pas le licenciement.',
      'Articles 66 to 71 cover technological, structural, similar or economic reasons, and closure. They provide for informing representatives, the governor’s authorization and the order of departures. The indemnities refer to articles 51, 52 and 41. The firm does not authorize the dismissal.',
      'تهم المواد 66 إلى 71 الأسباب التكنولوجية والهيكلية والمماثلة أو الاقتصادية، والإغلاق. وهي تنص على إخبار الممثلين، وإذن العامل، وترتيب المغادرة. وتحيل التعويضات على المواد 51 و52 و41. والمكتب لا يأذن بالفصل.'
    ),
    sections:[
      {
        heading:t('Ce que cette page ne refait pas', 'What this page does not repeat', 'ما لا تعيده هذه الصفحة'),
        paragraphs:[
          t(
            'Les deux textes lus sont les mêmes sur les articles cités. La consolidation du 26 octobre 2011 signale des modifications postérieures sur la Cour de cassation et le service militaire, pas sur ces articles. Ce guide ne décrit pas un texte plus récent. Felexia Conseils est un cabinet privé de conseil, non affilié à l’administration. Il ne délivre pas l’autorisation du gouverneur et il ne siège pas à la commission provinciale.',
            'The two texts read are the same on the articles cited. The consolidation of 26 October 2011 notes later amendments on the Court of Cassation and on military service, not on these articles. This guide does not describe a more recent text. Felexia Conseils is a private advisory firm, not affiliated with the administration. It does not issue the governor’s authorization and it does not sit on the provincial commission.',
            'النصان المقروءان متطابقان في المواد المذكورة. وتشير الصيغة المحينة بتاريخ 26 أكتوبر 2011 إلى تعديلات لاحقة بشأن محكمة النقض والخدمة العسكرية، لا بشأن هذه المواد. ولا يصف هذا الدليل نصاً أحدث. Felexia Conseils مكتب خاص للاستشارة، غير تابع للإدارة. وهو لا يسلم إذن العامل ولا يجلس في اللجنة الإقليمية.'
          ),
          t(
            'Le [licenciement disciplinaire](/fr/guides/licenciement-disciplinaire-au-maroc/) et la [faute grave](/fr/guides/licenciement-pour-faute-grave/) sont d’autres procédures. Le [préavis](/fr/guides/preavis-rupture-contrat-maroc/) et l’[indemnité de licenciement](/fr/guides/indemnite-de-licenciement-au-maroc/) restent les pages du calcul. Le [certificat de travail](guides/certificat-travail-solde-tout-compte-maroc-2026) reste la page des documents de fin de contrat. Ici, il s’agit seulement des articles 66 à 71, et des renvois qu’ils font.',
            'The [disciplinary dismissal](/fr/guides/licenciement-disciplinaire-au-maroc/) and [serious misconduct](/fr/guides/licenciement-pour-faute-grave/) are other procedures. [Notice](/fr/guides/preavis-rupture-contrat-maroc/) and the [dismissal indemnity](/fr/guides/indemnite-de-licenciement-au-maroc/) remain the pages for the calculation. The [work certificate](guides/certificat-travail-solde-tout-compte-maroc-2026) remains the page for the end-of-contract documents. Here, the subject is only articles 66 to 71, and the references they make.',
            '[الفصل التأديبي](/fr/guides/licenciement-disciplinaire-au-maroc/) و[الخطأ الجسيم](/fr/guides/licenciement-pour-faute-grave/) مسطرتان أخريان. و[الأجل](/fr/guides/preavis-rupture-contrat-maroc/) و[تعويض الفصل](/fr/guides/indemnite-de-licenciement-au-maroc/) تبقيان صفحتي الحساب. و[شهادة الشغل](guides/certificat-travail-solde-tout-compte-maroc-2026) تبقى صفحة وثائق نهاية العقد. وهنا المقصود فقط المواد 66 إلى 71، والإحالات التي تتضمنها.'
          )
        ]
      },
      {
        heading:t('Qui est visé, et qui est informé', 'Who is covered, and who is informed', 'من هو معني، ومن يُخبَر'),
        paragraphs:[
          t(
            'L’article 66 vise l’employeur des entreprises commerciales ou industrielles, des exploitations agricoles ou forestières et de leurs dépendances, ou des entreprises d’artisanat, occupant habituellement dix salariés ou plus. Il envisage le licenciement de tout ou partie de ces salariés pour motifs technologiques, structurels, ou pour motifs similaires ou économiques. Les textes lus ne décrivent pas une autre procédure pour un effectif habituel inférieur à dix.',
            'Article 66 covers the employer of commercial or industrial businesses, agricultural or forestry holdings and their dependencies, or craft businesses, habitually employing ten employees or more. The employer contemplates dismissing all or part of those employees for technological or structural reasons, or for similar or economic reasons. The texts read do not describe another procedure for a habitual workforce below ten.',
            'تهم المادة 66 مشغل المقاولات التجارية أو الصناعية، والاستغلاليات الفلاحية أو الغابوية وتوابعها، أو مقاولات الصناعة التقليدية، التي تشغل اعتيادياً عشرة أجراء أو أكثر. وهو يعتزم فصل كل هؤلاء الأجراء أو بعضهم لأسباب تكنولوجية أو هيكلية، أو لأسباب مماثلة أو اقتصادية. والنصان المقروءان لا يصفان مسطرة أخرى لمستخدم اعتيادي يقل عن عشرة.'
          ),
          t(
            'Il doit porter sa décision à la connaissance des délégués des salariés et, le cas échéant, des représentants syndicaux à l’entreprise, au moins un mois avant de procéder au licenciement. En même temps, il leur fournit tous les renseignements nécessaires, y compris les motifs, le nombre et les catégories des salariés concernés, et la période dans laquelle il entend procéder. Il engage avec eux des concertations et des négociations pour examiner les mesures susceptibles d’empêcher le licenciement ou d’en atténuer les effets, y compris une réintégration dans d’autres postes. Dans les entreprises occupant plus de cinquante salariés, le comité d’entreprise agit à la place des délégués des salariés. L’administration dresse un procès-verbal des résultats, signé par les deux parties. Une copie va aux délégués des salariés, une autre au délégué provincial chargé du travail.',
            'The employer must bring the decision to the knowledge of the employees’ delegates and, where there are any, the union representatives in the business, at least one month before carrying out the dismissal. At the same time, the employer gives them all the necessary information, including the reasons, the number and categories of employees concerned, and the period in which the dismissal is intended. The employer opens consultations and negotiations with them to look at measures that could prevent the dismissal or lessen its effects, including reinstatement in other posts. In businesses employing more than fifty employees, the works council acts in place of the employees’ delegates. Management draws up minutes of the results, signed by both parties. One copy goes to the employees’ delegates, another to the provincial labour delegate.',
            'يجب أن يُطلع على قراره مندوبي الأجراء، وعند الاقتضاء الممثلين النقابيين في المقاولة، قبل شهر على الأقل من تنفيذ الفصل. وفي الوقت نفسه يمدهم بكل المعلومات اللازمة، بما فيها الأسباب، وعدد الأجراء المعنيين وفئاتهم، والفترة التي ينوي أن يجري فيها الفصل. ويفتح معهم مشاورات ومفاوضات لبحث التدابير التي يمكن أن تمنع الفصل أو تخفف آثاره، بما في ذلك إعادة الإدماج في مناصب أخرى. وفي المقاولات التي تشغل أكثر من خمسين أجيراً، تقوم لجنة المقاولة مقام مندوبي الأجراء. وتحرر الإدارة محضراً بالنتائج، يوقعه الطرفان. وتُوجه نسخة إلى مندوبي الأجراء، وأخرى إلى المندوب الإقليمي المكلف بالشغل.'
          )
        ]
      },
      {
        heading:t('L’autorisation du gouverneur', 'The governor’s authorization', 'إذن العامل'),
        paragraphs:[
          t(
            'L’article 67 subordonne ce licenciement à une autorisation du gouverneur de la préfecture ou de la province. Le délai maximum est de deux mois à compter de la date à laquelle l’employeur présente la demande au délégué provincial chargé du travail. La demande est assortie de tous les justificatifs nécessaires et du procès-verbal de l’article 66. Pour un licenciement pour motifs économiques, s’y ajoutent un rapport sur ces motifs, l’état de la situation économique et financière de l’entreprise, et un rapport établi par un commissaire aux comptes ou par l’autre professionnel que l’article 67 nomme sur la même ligne. Le titre exact de ce second professionnel est dans l’article. Il n’est pas reproduit sur cette page.',
            'Article 67 makes this dismissal subject to an authorization from the governor of the prefecture or the province. The maximum time is two months from the date the employer presents the request to the provincial labour delegate. The request is accompanied by all the necessary supporting documents and by the minutes of article 66. For a dismissal for economic reasons, there are added a report on those reasons, a statement of the business’s economic and financial position, and a report drawn up by a statutory auditor or by the other professional whom article 67 names on the same line. That second professional’s exact title is in the article. It is not repeated on this page.',
            'تعلق المادة 67 هذا الفصل على إذن عامل العمالة أو الإقليم. والأجل الأقصى شهران من تاريخ تقديم المشغل الطلب إلى المندوب الإقليمي المكلف بالشغل. ويُرفق الطلب بكل الإثباتات اللازمة وبمحضر المادة 66. وفي فصل لأسباب اقتصادية، يضاف تقرير عن هذه الأسباب، وبيان الوضعية الاقتصادية والمالية للمقاولة، وتقرير يعده مندوب الحسابات أو المهني الآخر الذي تسميه المادة 67 في السطر نفسه. واللقب الدقيق لهذا المهني الثاني موجود في المادة. وهو لا يُعاد في هذه الصفحة.'
          ),
          t(
            'Le délégué provincial fait les investigations qu’il juge nécessaires. Il adresse le dossier, dans un délai qui n’excède pas un mois à compter de la réception de la demande, aux membres d’une commission provinciale présidée par le gouverneur, pour qu’elle examine le dossier et statue dans le délai de deux mois déjà fixé. La décision du gouverneur doit être motivée et fondée sur les conclusions et les propositions de la commission. L’article 68 compose cette commission de représentants des autorités administratives concernées et de représentants des organisations professionnelles d’employeurs et des organisations syndicales les plus représentatives. Le nombre des membres, leur désignation et le fonctionnement sont renvoyés à un texte réglementaire. La note de la consolidation nomme le décret n° 2-04-514 du 29 décembre 2004, au Bulletin officiel n° 5280 du 6 janvier 2005, page 25. Le corps de ce décret n’a pas été lu ici : aucun nombre de membres n’est donc repris.',
            'The provincial delegate makes the inquiries considered necessary. The delegate sends the file, within a time not exceeding one month from receipt of the request, to the members of a provincial commission chaired by the governor, so that it examines the file and decides within the two-month period already set. The governor’s decision must be reasoned and based on the commission’s conclusions and proposals. Article 68 composes that commission of representatives of the administrative authorities concerned and of representatives of the employers’ professional organizations and of the most representative employees’ unions. The number of members, their appointment and the working rules are left to a regulation. The consolidation’s note names Decree 2-04-514 of 29 December 2004, in Official Gazette No. 5280 of 6 January 2005, page 25. The body of that decree was not read here: no number of members is therefore repeated.',
            'يجري المندوب الإقليمي الأبحاث التي يراها لازمة. ويوجه الملف، في أجل لا يتجاوز شهراً من تسلم الطلب، إلى أعضاء لجنة إقليمية يرأسها العامل، لتدرسه وتبت في أجل الشهرين المحدد سلفاً. ويجب أن يكون قرار العامل معللاً ومبنياً على استنتاجات اللجنة ومقترحاتها. وتؤلف المادة 68 هذه اللجنة من ممثلين عن السلطات الإدارية المعنية وممثلين عن المنظمات المهنية للمشغلين والمنظمات النقابية للأجراء الأكثر تمثيلاً. ويُحال عدد الأعضاء وطريقة تعيينهم وسير اللجنة على نص تنظيمي. وتسمي حاشية الصيغة المحينة المرسوم رقم 2.04.514 بتاريخ 29 ديسمبر 2004، في الجريدة الرسمية عدد 5280 بتاريخ 6 يناير 2005، الصفحة 25. ولم يُقرأ متن هذا المرسوم هنا: ولذلك لا يُعاد أي عدد للأعضاء.'
          )
        ]
      },
      {
        heading:t('La fermeture, l’ordre des départs et les suites', 'Closure, the order of departures and what follows', 'الإغلاق، وترتيب المغادرة، وما يلي'),
        paragraphs:[
          t(
            'L’article 69 n’autorise pas la fermeture, partielle ou totale, des entreprises ou exploitations de l’article 66, lorsqu’elle entraînerait le licenciement des salariés, si elle est dictée par d’autres motifs que ceux de l’article 66. L’exception écrite est le cas où il devient impossible de poursuivre l’activité. L’autorisation est encore celle du gouverneur, selon la procédure des articles 66 et 67.',
            'Article 69 does not authorize the partial or total closure of the businesses or holdings of article 66, when it would lead to the dismissal of employees, if it is driven by reasons other than those of article 66. The exception written in the article is the case where it becomes impossible to continue the activity. The authorization is still the governor’s, under the procedure of articles 66 and 67.',
            'لا تأذن المادة 69 بالإغلاق الجزئي أو الكلي لمقاولات أو استغلاليات المادة 66، حين يؤدي إلى فصل الأجراء، إذا أملته أسباب غير أسباب المادة 66. والاستثناء المكتوب هو الحالة التي يصبح فيها من المستحيل مواصلة النشاط. والإذن يبقى إذن العامل، وفق مسطرة المادتين 66 و67.'
          ),
          t(
            'L’article 70 dit que les salariés bénéficient des indemnités de préavis et de licenciement des articles 51 et 52, que l’employeur ait ou non obtenu l’autorisation. L’article 51 fixe l’indemnité de préavis à la rémunération que le salarié aurait perçue s’il était resté à son poste, lorsque la rupture du contrat à durée indéterminée n’est pas motivée par une faute grave. L’article 43 ajoute qu’une clause ne peut pas fixer le préavis à moins de huit jours. La durée selon les catégories est dans le guide du préavis, pas ici. L’article 52 ouvre l’indemnité de licenciement au salarié en contrat à durée indéterminée, après six mois de travail dans la même entreprise. L’article 53 en fixe le montant par ancienneté. Ce calcul n’est pas refait ici. L’article 58 majore de 100 % l’indemnité due au délégué des salariés et, le cas échéant, au représentant syndical, licenciés au cours de leur mandat.',
            'Article 70 says employees receive the notice and dismissal indemnities of articles 51 and 52, whether or not the employer obtained the authorization. Article 51 sets the notice indemnity at the pay the employee would have received by staying in post, when the ending of an open-ended contract is not based on serious misconduct. Article 43 adds that a clause cannot set notice at less than eight days. The length by category is in the notice guide, not here. Article 52 opens the dismissal indemnity to an employee on an open-ended contract, after six months of work in the same business. Article 53 sets its amount by length of service. That calculation is not repeated here. Article 58 increases by 100% the indemnity due to an employees’ delegate and, where applicable, a union representative, dismissed during their term.',
            'تقول المادة 70 إن الأجراء يستفيدون من تعويضات الأجل والفصل في المادتين 51 و52، سواء حصل المشغل على الإذن أم لا. وتحدد المادة 51 تعويض الأجل في الأجر الذي كان سيتقاضاه الأجير لو بقي في منصبه، حين لا يكون إنهاء العقد غير محدد المدة مبنياً على خطأ جسيم. وتضيف المادة 43 أن شرطاً لا يمكن أن يحدد الأجل في أقل من ثمانية أيام. والمدة حسب الفئات موجودة في دليل الأجل، لا هنا. وتفتح المادة 52 تعويض الفصل للأجير بعقد غير محدد المدة، بعد ستة أشهر من العمل في المقاولة نفسها. وتحدد المادة 53 مبلغه حسب الأقدمية. وهذا الحساب لا يُعاد هنا. وترفع المادة 58 بنسبة 100 % التعويض المستحق لمندوب الأجراء، وعند الاقتضاء للممثل النقابي، إذا فُصل خلال مدة انتدابه.'
          ),
          t(
            'Le même article 53 ajoute un droit à l’indemnité de perte d’emploi pour des raisons économiques, technologiques ou structurelles, conformément à la législation et à la réglementation en vigueur. Les articles lus n’en fixent ni le montant, ni le délai, ni l’organisme qui la verse. Si le licenciement des articles 66, 67 et 69 a lieu sans l’autorisation, l’article 70 ne donne les dommages-intérêts de l’article 41 que sur décision judiciaire, et seulement si les salariés ne sont pas réintégrés dans leurs postes tout en conservant leurs droits. L’article 41 fixe ces dommages-intérêts, pour un licenciement abusif, à un mois et demi de salaire par année ou fraction d’année de travail, sans dépasser 36 mois. L’employeur et les salariés peuvent saisir la conciliation préliminaire de l’article 41 ou le tribunal.',
            'The same article 53 adds a right to the job-loss indemnity for economic, technological or structural reasons, under the legislation and regulations in force. The articles read set neither its amount, nor its time limit, nor the body that pays it. If the dismissal of articles 66, 67 and 69 takes place without the authorization, article 70 grants the damages of article 41 only by a court decision, and only if the employees are not reinstated in their posts while keeping their rights. Article 41 sets those damages, for an abusive dismissal, at a month and a half of wages per year or fraction of a year of work, without exceeding 36 months. The employer and the employees may use the preliminary conciliation of article 41 or the court.',
            'وتضيف المادة 53 نفسها حقاً في تعويض عن فقدان الشغل لأسباب اقتصادية أو تكنولوجية أو هيكلية، طبقاً للتشريع والتنظيم الجاري بهما العمل. والمواد المقروءة لا تحدد مبلغه، ولا أجله، ولا الجهاز الذي يصرفه. وإذا وقع فصل المواد 66 و67 و69 دون الإذن، لا تمنح المادة 70 تعويضات المادة 41 إلا بمقرر قضائي، وفقط إذا لم يُرجع الأجراء إلى مناصبهم مع الاحتفاظ بحقوقهم. وتحدد المادة 41 هذه التعويضات، في فصل تعسفي، في شهر ونصف من الأجر عن كل سنة أو جزء سنة من العمل، دون تجاوز 36 شهراً. ويمكن للمشغل والأجراء اللجوء إلى الصلح التمهيدي في المادة 41 أو إلى المحكمة.'
          ),
          t(
            'L’article 71 fait intervenir les licenciements autorisés, dans chaque catégorie professionnelle et dans chaque établissement, en tenant compte de l’ancienneté, de la valeur professionnelle et des charges familiales. Les salariés licenciés ont une priorité de réembauchage dans les conditions de l’article 508. Cet article demande à l’employeur de recruter en priorité, dans une spécialité, les anciens salariés permanents ou, à défaut, les salariés temporaires, licenciés depuis moins d’un an à la suite d’une réduction des emplois de cette spécialité ou d’une cessation temporaire de tout ou partie de l’activité, ainsi que les salariés remplacés pour maladie. Ils rejoignent leur poste à la date fixée par l’employeur. L’article 78 punit de 10.000 à 20.000 dirhams l’inobservation des articles 66, 67 et 69, et de 2.000 à 5.000 dirhams le non-respect de la priorité de réembauchage du dernier alinéa de l’article 71.',
            'Article 71 has the authorized dismissals take place, in each occupational category and in each establishment, taking account of length of service, professional value and family responsibilities. Dismissed employees have a priority for rehiring on the conditions of article 508. That article asks the employer to recruit by priority, in a given specialty, the former permanent employees or, failing that, the temporary employees, dismissed less than a year earlier because of a reduction of jobs in that specialty or a temporary stop of all or part of the activity, and also the employees who were replaced because of illness. They return to their post on the date set by the employer. Article 78 punishes with 10,000 to 20,000 dirhams the failure to observe articles 66, 67 and 69, and with 2,000 to 5,000 dirhams the failure to respect the rehiring priority in the last paragraph of article 71.',
            'تجري المادة 71 حالات الفصل المأذون بها، في كل فئة مهنية وفي كل مؤسسة، مع مراعاة الأقدمية والقيمة المهنية والأعباء العائلية. وللأجراء المفصولين أولوية في إعادة التشغيل وفق المادة 508. وتطلب هذه المادة من المشغل أن يشغّل بالأولوية، في تخصص معين، الأجراء الدائمين السابقين أو، عند عدمهم، الأجراء المؤقتين، المفصولين منذ أقل من سنة بسبب تقليص مناصب هذا التخصص أو توقف مؤقت لكل النشاط أو جزء منه، وكذا الأجراء الذين عُوّضوا بسبب مرض. ويلتحقون بمنصبهم في التاريخ الذي يحدده المشغل. وتعاقب المادة 78 بغرامة من 10.000 إلى 20.000 درهم على عدم مراعاة المواد 66 و67 و69، وبغرامة من 2.000 إلى 5.000 درهم على عدم احترام أولوية إعادة التشغيل في الفقرة الأخيرة من المادة 71.'
          )
        ]
      },
      {
        heading:t('Ce que le cabinet ne fait pas', 'What the firm does not do', 'ما لا يفعله المكتب'),
        paragraphs:[
          t(
            'Felexia Conseils peut aider à lire si l’effectif et le motif entrent dans l’article 66, et à distinguer cette procédure du licenciement disciplinaire. Il ne rédige pas le procès-verbal à la place des parties. Il ne dépose pas la demande chez le délégué provincial. Il ne motive pas la décision du gouverneur. Aucun honoraire n’est indiqué ici. La page [contact](contact) sert à demander un échange. N’y déposez pas le dossier de la commission : apportez l’effectif, le motif envisagé et la question précise.',
            'Felexia Conseils can help read whether the workforce and the reason fall under article 66, and separate this procedure from disciplinary dismissal. It does not draw up the minutes in place of the parties. It does not file the request with the provincial delegate. It does not reason the governor’s decision. No fee is stated here. The [contact](contact) page is for requesting a conversation. Do not put the commission file in it: bring the workforce, the reason contemplated and the precise question.',
            'يمكن لـ Felexia Conseils المساعدة على قراءة ما إذا كان العدد والسبب يدخلان في المادة 66، وعلى تمييز هذه المسطرة عن الفصل التأديبي. وهو لا يحرر المحضر بدل الطرفين. ولا يودع الطلب لدى المندوب الإقليمي. ولا يعلل قرار العامل. ولا تُذكر هنا أي أتعاب. وصفحة [الاتصال](contact) لطلب حوار. ولا تضعوا فيها ملف اللجنة: أحضروا العدد، والسبب المعتزم، والسؤال المحدد.'
          )
        ]
      }
    ],
    faqs:[
      {
        q:t('Faut-il l’autorisation du gouverneur ?', 'Is the governor’s authorization required?', 'هل يلزم إذن العامل؟'),
        a:t('Oui pour le licenciement visé par l’article 67, dans les entreprises de l’article 66. Le délai maximum écrit est de deux mois à compter de la présentation de la demande au délégué provincial chargé du travail. La décision doit être motivée.', 'Yes for the dismissal covered by article 67, in the businesses of article 66. The maximum time written is two months from presentation of the request to the provincial labour delegate. The decision must be reasoned.', 'نعم بالنسبة إلى الفصل الذي تقصده المادة 67، في مقاولات المادة 66. والأجل الأقصى المكتوب شهران من تقديم الطلب إلى المندوب الإقليمي المكلف بالشغل. ويجب أن يكون القرار معللاً.')
      },
      {
        q:t('Quel délai pour informer les représentants ?', 'What time applies for informing the representatives?', 'ما أجل إخبار الممثلين؟'),
        a:t('Au moins un mois avant de procéder au licenciement, selon l’article 66. Au-dessus de cinquante salariés, le comité d’entreprise remplace les délégués des salariés.', 'At least one month before carrying out the dismissal, under article 66. Above fifty employees, the works council replaces the employees’ delegates.', 'شهر على الأقل قبل تنفيذ الفصل، حسب المادة 66. وفوق خمسين أجيراً، تحل لجنة المقاولة محل مندوبي الأجراء.')
      },
      {
        q:t('Les indemnités sont-elles dues sans autorisation ?', 'Are the indemnities due without authorization?', 'هل تستحق التعويضات دون إذن؟'),
        a:t('L’article 70 dit que les indemnités des articles 51 et 52 sont dues que l’autorisation ait été obtenue ou non. Les dommages-intérêts de l’article 41, un mois et demi de salaire par année sans dépasser 36 mois, ne sont dus, faute d’autorisation et faute de réintégration, que sur décision judiciaire.', 'Article 70 says the indemnities of articles 51 and 52 are due whether or not the authorization was obtained. The damages of article 41, a month and a half of wages per year without exceeding 36 months, are due, if there is no authorization and no reinstatement, only by a court decision.', 'تقول المادة 70 إن تعويضات المادتين 51 و52 تستحق سواء حصل الإذن أم لا. وتعويضات المادة 41، شهر ونصف من الأجر عن كل سنة دون تجاوز 36 شهراً، لا تستحق، عند انعدام الإذن وانعدام الإرجاع، إلا بمقرر قضائي.')
      },
      {
        q:t('Comment sont choisis les salariés ?', 'How are the employees chosen?', 'كيف يُختار الأجراء؟'),
        a:t('L’article 71 retient, dans chaque catégorie et chaque établissement, l’ancienneté, la valeur professionnelle et les charges familiales. La priorité de retour est celle de l’article 508, pour un licenciement depuis moins d’un an dans les cas qu’il écrit.', 'Article 71 uses, in each category and each establishment, length of service, professional value and family responsibilities. The priority of return is that of article 508, for a dismissal less than a year earlier in the cases it writes.', 'تعتمد المادة 71، في كل فئة وكل مؤسسة، الأقدمية والقيمة المهنية والأعباء العائلية. وأولوية العودة هي أولوية المادة 508، لفصل منذ أقل من سنة في الحالات التي تكتبها.')
      },
      {
        q:t('Le cabinet obtient-il l’autorisation ?', 'Does the firm obtain the authorization?', 'هل يحصل المكتب على الإذن؟'),
        a:t('Non. Felexia Conseils est un cabinet privé. L’autorisation est celle du gouverneur de la préfecture ou de la province. La demande est présentée par l’employeur au délégué provincial chargé du travail.', 'No. Felexia Conseils is a private firm. The authorization is that of the governor of the prefecture or the province. The request is presented by the employer to the provincial labour delegate.', 'لا. فـ Felexia Conseils مكتب خاص. والإذن هو إذن عامل العمالة أو الإقليم. والطلب يقدمه المشغل إلى المندوب الإقليمي المكلف بالشغل.')
      }
    ],
    links:[
      link('/fr/guides/licenciement-disciplinaire-au-maroc/', 'Le licenciement disciplinaire', 'Disciplinary dismissal', 'الفصل التأديبي'),
      link('/fr/guides/licenciement-pour-faute-grave/', 'La faute grave', 'Serious misconduct', 'الخطأ الجسيم'),
      link('/fr/guides/preavis-rupture-contrat-maroc/', 'Le préavis', 'Notice', 'الأجل'),
      link('/fr/guides/indemnite-de-licenciement-au-maroc/', 'L’indemnité de licenciement', 'The dismissal indemnity', 'تعويض الفصل'),
      link('guides/certificat-travail-solde-tout-compte-maroc-2026', 'Le certificat et le reçu', 'The certificate and the receipt', 'الشهادة والوصل'),
      link('contact', 'Demander un échange', 'Request a conversation', 'طلب حوار')
    ],
    sources
  }
];
