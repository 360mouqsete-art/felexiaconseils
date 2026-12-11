const t = (fr, en, ar) => ({fr, en, ar});
const link = (path, fr, en, ar) => ({path, label:t(fr, en, ar)});
const src = (fr, en, ar, href) => ({name:t(fr, en, ar), href});

const adalaFr = 'https://adala.justice.gov.ma/api/uploads/2024/04/30/code%20du%20travail-1714463246806.pdf';
const adalaAr = 'https://adala.justice.gov.ma/api/uploads/2026/09/18/%D8%B8%D9%87%D9%8A%D8%B1%20%D8%B4%D8%B1%D9%8A%D9%81%20%D8%B1%D9%82%D9%85%201.03.194%20%D8%A8%D8%AA%D9%86%D9%81%D9%8A%D8%B0%20%D8%A7%D9%84%D9%82%D8%A7%D9%86%D9%88%D9%86%20%D8%B1%D9%82%D9%85%2065.99%20%D8%A7%D9%84%D9%85%D8%AA%D8%B9%D9%84%D9%82%20%D8%A8%D9%85%D8%AF%D9%88%D9%86%D8%A9%20%D8%A7%D9%84%D8%B4%D8%BA%D9%84%28%20%D8%AA%D8%AD%D8%AF%D9%8A%D8%AB%201%29-1789723578772.pdf';

const sources = [
  src(
    'Ministère de la Justice, portail Adala, Code du travail, version consolidée au 26 octobre 2011, articles 33, 34, 39, 41 à 51, 63, 64 et 72 à 78',
    'Ministry of Justice, Adala portal, Labour Code, consolidation of 26 October 2011, articles 33, 34, 39, 41 to 51, 63, 64 and 72 to 78',
    'وزارة العدل، بوابة عدالة، مدونة الشغل، صيغة محينة بتاريخ 26 أكتوبر 2011، المواد 33 و34 و39 و41 إلى 51 و63 و64 و72 إلى 78',
    adalaFr
  ),
  src(
    'Ministère de la Justice, portail Adala, Code du travail en arabe, formule mise à jour au 16 juillet 2026, articles 34 et 72 à 78',
    'Ministry of Justice, Adala portal, Arabic Labour Code, text updated on 16 July 2026, articles 34 and 72 to 78',
    'وزارة العدل، بوابة عدالة، مدونة الشغل بالعربية، صيغة محينة بتاريخ 16 يوليوز 2026، المواد 34 و72 إلى 78',
    adalaAr
  ),
  src(
    'Dahir n° 1-03-194 du 14 rejeb 1424 (11 septembre 2003) portant promulgation de la loi n° 65-99, tel que rappelé en tête des consolidations Adala',
    'Dahir 1-03-194 of 14 Rajab 1424 (11 September 2003) promulgating Law 65-99, as stated at the head of the Adala consolidations',
    'الظهير الشريف رقم 1.03.194 بتاريخ 14 رجب 1424 (11 سبتمبر 2003) بتنفيذ القانون رقم 65.99، كما هو مذكور في صدر الصيغ المحينة لعدالة',
    adalaFr
  ),
  src(
    'Secrétariat général du gouvernement, pour le Bulletin officiel cité en note de l’article 43 de la consolidation française : décret n° 2-04-469, Bulletin officiel n° 5280 du 6 janvier 2005, page 23',
    'General Secretariat of the Government, for the Official Gazette cited in the note to article 43 of the French consolidation: Decree 2-04-469, Official Gazette No. 5280 of 6 January 2005, page 23',
    'الأمانة العامة للحكومة، من أجل الجريدة الرسمية المذكورة في حاشية المادة 43 من الصيغة الفرنسية: المرسوم رقم 2.04.469، الجريدة الرسمية عدد 5280 بتاريخ 6 يناير 2005، الصفحة 23',
    'https://www.sgg.gov.ma/'
  )
];

export const lot18 = [
  {
    slug:'demission-salarie-cdi-maroc-2026',
    category:t('Droit du travail', 'Labour law', 'قانون الشغل'),
    modifiedOn:'2026-12-11',
    updated:t(
      'Dernière mise à jour : 11 décembre 2026. Les textes lus sont les consolidations Adala du 26 octobre 2011 et du 16 juillet 2026. Relisez-les avant de décider.',
      'Last updated: 11 December 2026. The texts read are the Adala consolidations of 26 October 2011 and 16 July 2026. Read them again before you decide.',
      'آخر تحيين: 11 ديسمبر 2026. النصان المقروءان هما الصيغتان المحينتان لعدالة بتاريخ 26 أكتوبر 2011 و16 يوليوز 2026. أعيدوا قراءتهما قبل القرار.'
    ),
    title:t(
      'Démission d’un salarié au Maroc 2026',
      'Resignation of an employee in Morocco in 2026',
      'استقالة أجير بالمغرب 2026'
    ),
    description:t(
      'Pour un CDI, l’article 34 du Code du travail exige une démission dont la signature est légalisée par l’autorité compétente, et le respect du préavis. Les articles 72 à 76 organisent le certificat de travail et le reçu pour solde de tout compte. L’abandon de poste n’est pas cette démission. Le cabinet ne légalise rien et ne délivre aucun de ces documents.',
      'For a permanent contract, article 34 of the Labour Code requires a resignation whose signature is legalised by the competent authority, and observance of notice. Articles 72 to 76 organise the work certificate and the final-settlement receipt. Leaving the post is not that resignation. The firm legalises nothing and issues none of these documents.',
      'بالنسبة إلى عقد غير محدد المدة، تشترط المادة 34 من مدونة الشغل استقالة مصادقاً على صحة إمضائها من الجهة المختصة، واحترام أجل الإخطار. وتنظم المواد 72 إلى 76 شهادة الشغل ووصل تصفية كل حساب. وترك المنصب ليس هذه الاستقالة. والمكتب لا يصادق على شيء ولا يسلم أياً من هذه الوثائق.'
    ),
    sections:[
      {
        heading:t('Le texte lu', 'The text read', 'النص المقروء'),
        paragraphs:[
          t(
            'Le texte français lu est la consolidation du Code du travail publiée par le ministère de la Justice sur Adala, datée du 26 octobre 2011. Elle reprend la loi n° 65-99 promulguée par le dahir n° 1-03-194 du 11 septembre 2003. Le texte arabe lu est la formule Adala mise à jour au 16 juillet 2026. Les articles 34 et 72 à 78 y disent la même chose que la consolidation française de 2011. Felexia Conseils est un cabinet privé de conseil, non affilié à l’administration. Il ne légalise pas la signature. Il ne délivre pas le certificat de travail. Il ne signe pas le reçu pour solde de tout compte. Il ne remplace pas l’agent chargé de l’inspection du travail.',
            'The French text read is the Labour Code consolidation published by the Ministry of Justice on Adala, dated 26 October 2011. It repeats Law 65-99 promulgated by dahir 1-03-194 of 11 September 2003. The Arabic text read is the Adala version updated on 16 July 2026. Articles 34 and 72 to 78 say the same thing there as in the 2011 French consolidation. Felexia Conseils is a private advisory firm, not affiliated with the administration. It does not legalise the signature. It does not issue the work certificate. It does not sign the final-settlement receipt. It does not replace the official in charge of labour inspection.',
            'النص الفرنسي المقروء هو الصيغة المحينة لمدونة الشغل المنشورة لدى وزارة العدل على عدالة، والمؤرخة في 26 أكتوبر 2011. وهي تعيد القانون رقم 65.99 الصادر بتنفيذه الظهير الشريف رقم 1.03.194 بتاريخ 11 سبتمبر 2003. والنص العربي المقروء هو صيغة عدالة المحينة في 16 يوليوز 2026. وتقول المادتان 34 والمواد 72 إلى 78 فيها ما تقوله الصيغة الفرنسية لسنة 2011. Felexia Conseils مكتب خاص للاستشارة، غير تابع للإدارة. وهو لا يصادق على الإمضاء. ولا يسلم شهادة الشغل. ولا يوقع وصل تصفية كل حساب. ولا يحل محل العون المكلف بتفتيش الشغل.'
          )
        ]
      },
      {
        heading:t('La démission du CDI', 'Resignation from a permanent contract', 'استقالة العقد غير المحدد'),
        paragraphs:[
          t(
            'L’article 34 vise le contrat à durée indéterminée. Il peut cesser par la volonté du salarié au moyen d’une démission portant la signature légalisée par l’autorité compétente. Le code ne nomme pas cette autorité. Le salarié n’est tenu, pour cette cessation, que par les dispositions de la section sur le délai de préavis. Une démission qui porte une signature légalisée est un écrit. Le code ne décrit pas, dans cet article, une démission seulement orale.',
            'Article 34 concerns the contract of indefinite duration. It may end by the employee’s will through a resignation bearing a signature legalised by the competent authority. The code does not name that authority. For this ending, the employee is bound only by the provisions on the notice period. A resignation that bears a legalised signature is a writing. In that article, the code does not describe a resignation that is only spoken.',
            'تهم المادة 34 عقد الشغل غير محدد المدة. ويمكن إنهاؤه بإرادة الأجير عن طريق استقالة تحمل إمضاءً مصادقاً على صحته من الجهة المختصة. ولا تسمي المدونة هذه الجهة. ولا يلزم الأجير، من أجل هذا الإنهاء، إلا بأحكام الفرع المتعلق بأجل الإخطار. والاستقالة التي تحمل إمضاءً مصادقاً عليه وثيقة مكتوبة. ولا تصف المدونة، في هذه المادة، استقالة شفوية فقط.'
          ),
          t(
            'L’article 33 est un autre cas. Le contrat à durée déterminée prend fin au terme fixé, ou à la fin du travail qui en était l’objet. Sa rupture avant terme, si elle n’est pas motivée par la faute grave de l’autre partie ou par la force majeure, donne des dommages-intérêts égaux aux salaires de la période qui reste jusqu’au terme. Ce n’est pas la démission de l’article 34.',
            'Article 33 is a different case. A fixed-term contract ends at the agreed term, or when the work that was its object ends. Ending it early, if that is not justified by the other party’s grave fault or by force majeure, gives damages equal to the wages for the period left until the term. That is not the resignation in article 34.',
            'المادة 33 حالة أخرى. ينتهي عقد الشغل محدد المدة بحلول الأجل المحدد، أو بانتهاء الشغل الذي كان محلاً له. وإنهاؤه قبل الأجل، إذا لم يبرره خطأ جسيم من الطرف الآخر أو قوة قاهرة، يرتب تعويضاً يعادل أجور المدة الباقية إلى الأجل. وهذه ليست استقالة المادة 34.'
          ),
          t(
            'L’article 64 prévoit qu’une copie de la lettre de démission est adressée à l’agent chargé de l’inspection du travail. Le même article vise aussi la décision de licenciement, qui doit contenir ses motifs. La copie de la démission n’est pas, dans ce texte, la décision de licenciement.',
            'Article 64 provides that a copy of the resignation letter is sent to the official in charge of labour inspection. The same article also covers the dismissal decision, which must state its grounds. In that text, the copy of the resignation is not the dismissal decision.',
            'تنص المادة 64 على توجيه نسخة من رسالة الاستقالة إلى العون المكلف بتفتيش الشغل. وتهم المادة نفسها أيضاً مقرر الفصل، الذي يجب أن يتضمن أسبابه. ونسخة الاستقالة ليست، في هذا النص، مقرر الفصل.'
          )
        ]
      },
      {
        heading:t('Le préavis', 'Notice', 'أجل الإخطار'),
        paragraphs:[
          t(
            'L’article 43 subordonne la rupture unilatérale du contrat à durée indéterminée, en l’absence de faute grave de l’autre partie, au respect du délai de préavis. Le délai et la durée sont réglementés par les textes législatifs et réglementaires, le contrat de travail, la convention collective, le règlement intérieur ou les usages. Est nulle toute clause qui fixe un délai inférieur à la durée des textes législatifs ou réglementaires. Est nulle, dans tous les cas, toute clause qui fixe le délai à moins de huit jours. La force majeure dispense l’employeur et le salarié du préavis.',
            'Article 43 makes unilateral ending of a contract of indefinite duration, unless the other party has committed a grave fault, subject to the notice period. The period and its length are set by statutes and regulations, the employment contract, the collective agreement, the internal rules or custom. Any clause that sets a period shorter than the statutory or regulatory length is void. In every case, any clause that sets the period at less than eight days is void. Force majeure releases the employer and the employee from notice.',
            'تربط المادة 43 الإنهاء الانفرادي لعقد الشغل غير محدد المدة، إذا لم يكن هناك خطأ جسيم من الطرف الآخر، باحترام أجل الإخطار. ويُحدد الأجل ومدته بالنصوص التشريعية والتنظيمية وعقد الشغل والاتفاقية الجماعية والنظام الداخلي أو العرف. ويبطل كل شرط يحدد أجلاً أقل من المدة الواردة في النصوص التشريعية أو التنظيمية. ويبطل، في كل الأحوال، كل شرط يحدد الأجل في أقل من ثمانية أيام. وتعفي القوة القاهرة المشغل والأجير من الإخطار.'
          ),
          t(
            'La note de l’article 43, dans la consolidation française, cite le décret n° 2-04-469 du 29 décembre 2004 et le Bulletin officiel n° 5280 du 6 janvier 2005, page 23. Cette page du Bulletin n’a pas été lue pour ce guide. Les durées du décret ne sont donc pas recopiées ici. Le contrat, la convention collective et le règlement intérieur se lisent avec ce décret. Le [guide du préavis](/fr/guides/preavis-rupture-contrat-maroc/) reste la page du préavis. Il ne remplace pas le décret.',
            'The note to article 43, in the French consolidation, cites Decree 2-04-469 of 29 December 2004 and Official Gazette No. 5280 of 6 January 2005, page 23. That page of the Gazette was not read for this guide. The decree’s lengths are therefore not copied here. The contract, the collective agreement and the internal rules are read together with that decree. The [notice guide](/fr/guides/preavis-rupture-contrat-maroc/) remains the page on notice. It does not replace the decree.',
            'تذكر حاشية المادة 43، في الصيغة الفرنسية، المرسوم رقم 2.04.469 بتاريخ 29 ديسمبر 2004 والجريدة الرسمية عدد 5280 بتاريخ 6 يناير 2005، الصفحة 23. ولم تُقرأ هذه الصفحة من الجريدة من أجل هذا الدليل. ولذلك لا تُنسخ هنا مدد المرسوم. ويُقرأ العقد والاتفاقية الجماعية والنظام الداخلي مع هذا المرسوم. ويبقى [دليل الإخطار](/fr/guides/preavis-rupture-contrat-maroc/) صفحة الإخطار. وهو لا يحل محل المرسوم.'
          ),
          t(
            'L’article 44 fait courir le délai le lendemain de la notification de la décision de mettre fin au contrat. L’article 45 le suspend pendant l’incapacité temporaire due à un accident du travail ou à une maladie professionnelle, et pendant la période qui précède et suit l’accouchement dans les conditions des articles 154 et 156. L’article 47 maintient, pendant le préavis, les obligations réciproques.',
            'Article 44 starts the period on the day after notification of the decision to end the contract. Article 45 suspends it during temporary incapacity caused by a work accident or an occupational disease, and during the period before and after childbirth under articles 154 and 156. Article 47 keeps the mutual obligations in force during notice.',
            'تجعل المادة 44 الأجل يسري في اليوم الموالي لتبليغ مقرر إنهاء العقد. وتوقفه المادة 45 أثناء العجز المؤقت الناتج عن حادثة شغل أو مرض مهني، وأثناء المدة السابقة للوضع واللاحقة له وفق المادتين 154 و156. وتبقي المادة 47 الالتزامات المتبادلة قائمة أثناء الإخطار.'
          ),
          t(
            'L’article 48 donne au salarié, pendant le préavis, des permissions d’absence pour chercher un autre emploi, rémunérées comme temps de travail effectif. L’article 49 les fixe à deux heures par jour, sans dépasser huit heures dans une même semaine ni trente heures dans une période de trente jours consécutifs. Si le lieu de travail est à plus de dix kilomètres d’une ville érigée en municipalité, le salarié peut s’absenter quatre heures consécutives deux fois par semaine, ou huit heures consécutives une fois par semaine, pendant les heures de travail. L’article 50 répartit ces absences d’un commun accord ou, à défaut, en alternance. Le droit cesse dès que le salarié trouve un emploi, ce dont il doit aviser l’employeur, sous peine d’interruption du préavis. Il cesse aussi si les absences ne servent plus à la recherche d’un emploi.',
            'Article 48 gives the employee, during notice, permission to be absent in order to look for another job, paid as actual working time. Article 49 sets that permission at two hours a day, without exceeding eight hours in one week or thirty hours in a period of thirty consecutive days. If the workplace is more than ten kilometres from a town established as a municipality, the employee may be absent for four consecutive hours twice a week, or eight consecutive hours once a week, during working hours. Article 50 allocates these absences by agreement or, failing that, by turns. The right ends as soon as the employee finds a job, which must be told to the employer, or the notice is interrupted. It also ends if the absences are no longer used to look for a job.',
            'تمنح المادة 48 الأجير، أثناء الإخطار، رخص تغيب للبحث عن شغل آخر، مؤدى عنها كوقت شغل فعلي. وتحددها المادة 49 في ساعتين في اليوم، دون أن تتجاوز ثماني ساعات في الأسبوع نفسه ولا ثلاثين ساعة في مدة ثلاثين يوماً متوالية. وإذا كان مكان الشغل يبعد بأكثر من عشرة كيلومترات عن مدينة مصنفة في عداد البلديات، أمكن للأجير التغيب أربع ساعات متتالية مرتين في الأسبوع، أو ثماني ساعات متتالية مرة في الأسبوع، خلال ساعات الشغل. وتوزع المادة 50 هذه التغيبات باتفاق أو، عند عدمه، بالتناوب. وينتهي الحق بمجرد العثور على شغل، ويجب إخبار المشغل بذلك، وإلا انقطع الإخطار. وينتهي أيضاً إذا لم تعد التغيبات مخصصة للبحث عن شغل.'
          ),
          t(
            'L’article 51 oblige la partie responsable, tant que la rupture n’est pas motivée par une faute grave, à verser une indemnité de préavis égale à la rémunération qu’aurait perçue le salarié s’il était demeuré à son poste. Cela vise la rupture sans préavis, ou sans que le délai ait été intégralement observé. L’article 78 punit le non-respect des articles 43 et 51, et le refus des permissions de l’article 48, d’une amende de 300 à 500 dirhams. L’amende est appliquée autant de fois qu’il y a de salariés concernés, sans que le total des amendes visées par cet article dépasse 20.000 dirhams.',
            'Article 51 requires the party at fault, so long as the ending is not justified by a grave fault, to pay a notice indemnity equal to the pay the employee would have received if he or she had stayed in the post. That covers an ending without notice, or without the period having been fully observed. Article 78 punishes breach of articles 43 and 51, and refusal of the permissions in article 48, with a fine of 300 to 500 dirhams. The fine applies once for each employee concerned, without the total of the fines covered by that article exceeding 20,000 dirhams.',
            'تلزم المادة 51 الطرف المسؤول، ما دام الإنهاء غير مبرر بخطأ جسيم، بأداء تعويض عن الإخطار يعادل الأجر الذي كان سيتقاضاه الأجير لو بقي في منصبه. ويشمل ذلك الإنهاء دون إخطار، أو دون مراعاة الأجل كاملاً. وتعاقب المادة 78 عدم احترام المادتين 43 و51، والامتناع عن رخص المادة 48، بغرامة من 300 إلى 500 درهم. وتطبق الغرامة بقدر عدد الأجراء المعنيين، دون أن يتجاوز مجموع الغرامات التي تقصدها هذه المادة 20.000 درهم.'
          )
        ]
      },
      {
        heading:t('Ce qui n’est pas une démission', 'What is not a resignation', 'ما ليس استقالة'),
        paragraphs:[
          t(
            'L’article 63 met à la charge de l’employeur la preuve, lorsqu’il le prétend, que le salarié a abandonné son poste. L’abandon de poste n’est pas, dans ce texte, la démission de l’article 34. L’article 39 compte parmi les fautes graves pouvant provoquer le licenciement l’absence non justifiée de plus de quatre jours, ou de huit demi-journées, pendant une période de douze mois. Cette absence peut fonder un licenciement. Elle ne tient pas lieu de démission légalisée.',
            'Article 63 places on the employer the burden of proving, when the employer so claims, that the employee abandoned the post. In that text, abandonment of the post is not the resignation in article 34. Article 39 includes, among the grave faults that can lead to dismissal, unjustified absence of more than four days, or of eight half-days, during a period of twelve months. That absence can support a dismissal. It does not stand in for a legalised resignation.',
            'تحمل المادة 63 المشغل إثبات أن الأجير ترك منصبه، حين يدعي ذلك. وترك المنصب ليس، في هذا النص، استقالة المادة 34. وتعد المادة 39 من الأخطاء الجسيمة التي يمكن أن تؤدي إلى الفصل الغياب غير المبرر لأكثر من أربعة أيام، أو لثماني أنصاف أيام، خلال مدة اثني عشر شهراً. ويمكن أن يؤسس هذا الغياب فصلاً. وهو لا يقوم مقام استقالة مصادق عليها.'
          ),
          t(
            'L’article 34 décrit la volonté du salarié seul. Un accord des deux parties pour cesser le contrat n’est pas cet article. L’article 43 vise la rupture unilatérale. Ce guide ne donne pas un autre article pour l’accord des deux parties, parce que les textes lus n’en isolent pas un sous ce nom.',
            'Article 34 describes the will of the employee alone. An agreement of both parties to end the contract is not that article. Article 43 concerns unilateral ending. This guide does not give another article for the agreement of both parties, because the texts read do not set one apart under that name.',
            'تصف المادة 34 إرادة الأجير وحده. واتفاق الطرفين على إنهاء العقد ليس هذه المادة. وتهم المادة 43 الإنهاء الانفرادي. ولا يعطي هذا الدليل مادة أخرى لاتفاق الطرفين، لأن النصوص المقروءة لا تفرد مادة بهذا الاسم.'
          ),
          t(
            'L’article 40 assimile à un licenciement abusif le départ du salarié causé par une faute grave de l’employeur, lorsqu’il est établi que l’employeur a commis cette faute. Ce départ n’est pas non plus la démission ordinaire de l’article 34.',
            'Article 40 treats as an abusive dismissal the employee’s leaving caused by a grave fault of the employer, when it is established that the employer committed that fault. That leaving is not the ordinary resignation in article 34 either.',
            'تعتبر المادة 40 بمثابة فصل تعسفي مغادرة الأجير بسبب خطأ جسيم من المشغل، إذا ثبت أن المشغل ارتكب هذا الخطأ. وهذه المغادرة ليست أيضاً الاستقالة العادية في المادة 34.'
          )
        ]
      },
      {
        heading:t('La démission abusive', 'Abusive resignation', 'الاستقالة التعسفية'),
        paragraphs:[
          t(
            'L’article 41 ouvre, en cas de rupture abusive par l’une des parties, un droit à dommages-intérêts pour la partie lésée. Les parties ne peuvent pas renoncer à l’avance à ce droit, que la rupture soit abusive ou non. Le barème d’un mois et demi de salaire par année de travail, dans la limite de 36 mois, est écrit dans le même article pour le licenciement abusif du salarié, pas pour la démission. Ce guide ne transporte pas ce barème sur la démission.',
            'Article 41 gives, where one party ends the contract abusively, a right to damages for the injured party. The parties cannot waive that right in advance, whether the ending is abusive or not. The scale of one and a half months’ wages per year of work, capped at 36 months, is written in the same article for abusive dismissal of the employee, not for resignation. This guide does not carry that scale over to resignation.',
            'تفتح المادة 41، عند الإنهاء التعسفي من أحد الطرفين، حقاً في التعويض عن الضرر للطرف المتضرر. ولا يمكن للطرفين التنازل مقدماً عن هذا الحق، سواء كان الإنهاء تعسفياً أم لا. وجدول أجر شهر ونصف عن كل سنة عمل، في حدود 36 شهراً، مكتوب في المادة نفسها بالنسبة إلى الفصل التعسفي للأجير، لا بالنسبة إلى الاستقالة. ولا ينقل هذا الدليل هذا الجدول إلى الاستقالة.'
          ),
          t(
            'L’article 42 rend le nouvel employeur solidairement responsable du dommage causé à l’employeur précédent lorsque le salarié a rompu abusivement son contrat, dans trois cas : s’il est établi que le nouvel employeur est intervenu dans le débauchage ; s’il a embauché un salarié qu’il savait déjà lié par un contrat de travail ; s’il a continué à l’occuper après avoir appris qu’il était encore lié à un autre employeur. Dans ce dernier cas, la responsabilité cesse si, au moment de l’avertissement, le contrat abusivement rompu était déjà expiré, par le terme d’un contrat à durée déterminée ou par l’expiration du préavis d’un contrat à durée indéterminée.',
            'Article 42 makes the new employer jointly liable for the harm caused to the previous employer when the employee has abusively ended the contract, in three cases: if it is established that the new employer took part in poaching; if the new employer hired an employee known to be already bound by an employment contract; if the new employer kept the employee after learning that the employee was still bound to another employer. In that last case, liability ends if, when the warning was given, the abusively ended contract had already expired, by the term of a fixed-term contract or by expiry of notice under a contract of indefinite duration.',
            'تجعل المادة 42 المشغل الجديد مسؤولاً بالتضامن عن الضرر اللاحق بالمشغل السابق حين ينهي الأجير عقده بكيفية تعسفية، في ثلاث حالات: إذا ثبت أن المشغل الجديد تدخل في اجتذاب الأجير؛ وإذا شغل أجيراً كان يعلم أنه مرتبط بعقد شغل؛ وإذا استمر في تشغيله بعد علمه أنه ما زال مرتبطاً بمشغل آخر. وفي هذه الحالة الأخيرة، تنتهي المسؤولية إذا كان العقد المنهى بكيفية تعسفية قد انقضى، عند الإعلام، بحلول أجل عقد محدد المدة أو بانتهاء أجل الإخطار في عقد غير محدد المدة.'
          )
        ]
      },
      {
        heading:t('Le certificat et le reçu', 'The certificate and the receipt', 'الشهادة والوصل'),
        paragraphs:[
          t(
            'À la cessation du contrat, l’article 72 oblige l’employeur à délivrer un certificat de travail dans un délai maximum de huit jours, sous peine de dommages-intérêts. Le certificat indique exclusivement la date d’entrée, la date de sortie et les postes occupés. Par accord des deux parties, il peut aussi mentionner les qualifications professionnelles et les services rendus. Il est exempté des droits d’enregistrement, y compris s’il porte la mention « libre de tout engagement » ou une autre formule de fin ordinaire du contrat. L’article 78 vise aussi le défaut de délivrance, le défaut d’une mention prescrite, ou le dépassement du délai, dans la même amende de 300 à 500 dirhams et le même plafond de 20.000 dirhams.',
            'When the contract ends, article 72 requires the employer to issue a work certificate within a maximum of eight days, on pain of damages. The certificate states only the entry date, the leaving date and the posts held. By agreement of both parties, it may also mention professional qualifications and services rendered. It is exempt from registration duties, including if it bears the words “free of any commitment” or another formula for an ordinary end of the contract. Article 78 also covers failure to issue it, failure to include a required statement, or exceeding the time limit, within the same fine of 300 to 500 dirhams and the same cap of 20,000 dirhams.',
            'عند انتهاء العقد، تلزم المادة 72 المشغل بتسليم شهادة شغل في أجل أقصاه ثمانية أيام، تحت طائلة التعويض. وتقتصر الشهادة على تاريخ الدخول وتاريخ الخروج والمناصب المشغولة. ويمكن، باتفاق الطرفين، أن تذكر أيضاً المؤهلات المهنية والخدمات المؤداة. وتعفى من رسوم التسجيل، ولو حملت عبارة «حر من كل التزام» أو صياغة أخرى لإنهاء عادي للعقد. وتشمل المادة 78 أيضاً عدم التسليم، أو عدم بيان مقرر، أو تجاوز الأجل، في الغرامة نفسها من 300 إلى 500 درهم والسقف نفسه البالغ 20.000 درهم.'
          ),
          t(
            'L’article 73 définit le reçu pour solde de tout compte comme le reçu délivré par le salarié à l’employeur, à la cessation du contrat, pour quelque cause que ce soit, pour s’acquitter de tout paiement envers lui. Le même article annule le quitus ou la conciliation, au sens de l’article 1098 du code des obligations et des contrats, par lequel le salarié renoncerait à tout paiement dû en raison de l’exécution ou de la cessation du contrat. L’article 74 exige, sous peine de nullité, le montant total avec le détail des paiements, le délai de forclusion de 60 jours en caractères lisibles, et la mention de deux exemplaires dont l’un est remis au salarié. La signature du salarié est précédée de « lu et approuvé ». Si le salarié est illettré, le reçu est contresigné par l’agent chargé de l’inspection du travail, dans le cadre de la conciliation de l’article 532.',
            'Article 73 defines the final-settlement receipt as the receipt given by the employee to the employer, when the contract ends, for whatever cause, in discharge of every payment owed to the employee. The same article voids a release or a settlement, within the meaning of article 1098 of the Code of Obligations and Contracts, by which the employee would waive every payment owed because of performance or ending of the contract. Article 74 requires, on pain of nullity, the total sum with a breakdown of the payments, the 60-day foreclosure period in readable characters, and a statement that there are two copies, one of which is given to the employee. The employee’s signature is preceded by “read and approved”. If the employee cannot read, the receipt is countersigned by the official in charge of labour inspection, within the conciliation of article 532.',
            'تعرف المادة 73 وصل تصفية كل حساب بأنه الوصل الذي يسلمه الأجير للمشغل عند انتهاء العقد، لأي سبب كان، لتصفية كل الأداءات تجاهه. وتبطل المادة نفسها الإبراء أو الصلح، بالمعنى الوارد في الفصل 1098 من قانون الالتزامات والعقود، الذي يتنازل به الأجير عن كل أداء مستحق بسبب تنفيذ العقد أو انتهائه. وتشترط المادة 74، تحت طائلة البطلان، المبلغ الإجمالي مع تفصيل الأداءات، وأجل سقوط الحق المحدد في 60 يوماً بحروف مقروءة، والإشارة إلى نظيرين يسلم أحدهما للأجير. ويسبق توقيع الأجير عبارة «قرأت ووافقت». وإذا كان الأجير أمياً، يوقع الوصل بالعطف العون المكلف بتفتيش الشغل، في إطار الصلح المنصوص عليه في المادة 532.'
          ),
          t(
            'L’article 75 permet de dénoncer le reçu dans les soixante jours suivant la signature, par lettre recommandée avec accusé de réception adressée à l’employeur, ou par assignation devant le tribunal. La dénonciation n’est valable que si elle précise les droits dont le salarié entend se prévaloir. L’article 76 réduit le reçu régulièrement dénoncé, ou celui que la forclusion ne peut atteindre, à un simple reçu des sommes qui y figurent. Le détail de ces deux documents est repris dans le [guide du certificat et du reçu](guides/certificat-travail-solde-tout-compte-maroc-2026).',
            'Article 75 allows the receipt to be challenged within sixty days after signature, by registered letter with acknowledgement of receipt sent to the employer, or by a summons before the court. The challenge is valid only if it specifies the rights the employee means to claim. Article 76 reduces a properly challenged receipt, or one that foreclosure cannot reach, to a simple receipt for the sums set out in it. The detail of these two documents is taken up in the [guide to the certificate and the receipt](guides/certificat-travail-solde-tout-compte-maroc-2026).',
            'تسمح المادة 75 بالطعن في الوصل خلال الستين يوماً التالية للتوقيع، برسالة مضمونة مع إشعار بالتوصل موجهة إلى المشغل، أو باستدعاء أمام المحكمة. ولا يصح الطعن إلا إذا حدد الحقوق التي ينوي الأجير المطالبة بها. وتختزل المادة 76 الوصل المطعون فيه بكيفية صحيحة، أو الذي لا يبلغه السقوط، إلى وصل بسيط بالمبالغ الواردة فيه. وتفصل [صفحة الشهادة والوصل](guides/certificat-travail-solde-tout-compte-maroc-2026) هاتين الوثيقتين.'
          ),
          t(
            'Si l’employeur a mis un logement à la disposition du salarié en raison du travail, l’article 77 oblige le salarié à le quitter et à le rendre dans un délai maximum de trois mois à compter de la cessation, quelle qu’en soit la cause. L’astreinte n’excède pas le quart du salaire journalier pour chaque jour de retard.',
            'If the employer provided housing to the employee because of the work, article 77 requires the employee to leave it and return it within a maximum of three months from the ending, whatever the cause. The penalty does not exceed one quarter of the daily wage for each day of delay.',
            'إذا وضع المشغل سكناً رهن إشارة الأجير بسبب الشغل، تلزم المادة 77 الأجير بإخلائه وإرجاعه في أجل أقصاه ثلاثة أشهر من الإنهاء، أياً كان سببه. ولا تتجاوز الغرامة التهديدية ربع الأجرة اليومية عن كل يوم تأخير.'
          )
        ]
      }
    ],
    faqs:[
      {
        q:t('La démission du CDI doit-elle être écrite ?', 'Must resignation from a permanent contract be in writing?', 'هل يجب أن تكون استقالة العقد غير المحدد مكتوبة؟'),
        a:t('L’article 34 parle d’une démission portant la signature légalisée par l’autorité compétente. Une signature légalisée suppose un écrit. Le code ne décrit pas, dans cet article, une démission seulement orale, et il ne nomme pas l’autorité qui légalise.', 'Article 34 speaks of a resignation bearing a signature legalised by the competent authority. A legalised signature supposes a writing. In that article, the code does not describe a resignation that is only spoken, and it does not name the authority that legalises.', 'تتكلم المادة 34 عن استقالة تحمل إمضاءً مصادقاً على صحته من الجهة المختصة. والإمضاء المصادق عليه يفترض كتابة. ولا تصف المدونة، في هذه المادة، استقالة شفوية فقط، ولا تسمي الجهة التي تصادق.')
      },
      {
        q:t('Quelle est la durée du préavis ?', 'How long is the notice?', 'ما مدة الإخطار؟'),
        a:t('L’article 43 renvoie aux textes, au contrat, à la convention collective, au règlement intérieur et aux usages. Une clause inférieure à la durée réglementaire est nulle. Une clause inférieure à huit jours est nulle dans tous les cas. Les durées du décret n° 2-04-469 ne sont pas recopiées ici, parce que la page 23 du Bulletin officiel n° 5280 n’a pas été lue pour ce guide.', 'Article 43 refers to the texts, the contract, the collective agreement, the internal rules and custom. A clause shorter than the regulatory length is void. A clause shorter than eight days is void in every case. The lengths in Decree 2-04-469 are not copied here, because page 23 of Official Gazette No. 5280 was not read for this guide.', 'تحيل المادة 43 على النصوص والعقد والاتفاقية الجماعية والنظام الداخلي والعرف. ويبطل الشرط الأقل من المدة التنظيمية. ويبطل الشرط الأقل من ثمانية أيام في كل الأحوال. ولا تُنسخ هنا مدد المرسوم رقم 2.04.469، لأن الصفحة 23 من الجريدة الرسمية عدد 5280 لم تُقرأ من أجل هذا الدليل.')
      },
      {
        q:t('L’abandon de poste est-il une démission ?', 'Is leaving the post a resignation?', 'هل ترك المنصب استقالة؟'),
        a:t('Non dans les textes lus. L’article 63 met la preuve de l’abandon à la charge de l’employeur qui le prétend. L’article 39 peut faire de l’absence non justifiée une faute grave. L’article 34 exige une démission à signature légalisée.', 'Not in the texts read. Article 63 places proof of abandonment on the employer who claims it. Article 39 can make unjustified absence a grave fault. Article 34 requires a resignation with a legalised signature.', 'لا في النصوص المقروءة. وتحمل المادة 63 إثبات الترك للمشغل الذي يدعيه. ويمكن أن تجعل المادة 39 الغياب غير المبرر خطأً جسيماً. وتشترط المادة 34 استقالة بإمضاء مصادق عليه.')
      },
      {
        q:t('Qui délivre le certificat de travail ?', 'Who issues the work certificate?', 'من يسلم شهادة الشغل؟'),
        a:t('L’employeur, dans les huit jours de la cessation, selon l’article 72. Felexia Conseils ne le délivre pas. Le reçu pour solde de tout compte est, selon l’article 73, délivré par le salarié à l’employeur.', 'The employer, within eight days of the ending, under article 72. Felexia Conseils does not issue it. The final-settlement receipt is, under article 73, given by the employee to the employer.', 'المشغل، خلال ثمانية أيام من الإنهاء، حسب المادة 72. وFelexia Conseils لا يسلمها. ووصل تصفية كل حساب يسلمه الأجير للمشغل، حسب المادة 73.')
      }
    ],
    links:[
      link('/fr/guides/preavis-rupture-contrat-maroc/', 'Le préavis de rupture', 'Notice of termination', 'أجل إنهاء العقد'),
      link('/fr/guides/contrat-de-travail-au-maroc/', 'Le contrat de travail', 'The employment contract', 'عقد الشغل'),
      link('guides/certificat-travail-solde-tout-compte-maroc-2026', 'Le certificat et le reçu', 'The certificate and the receipt', 'الشهادة والوصل'),
      link('contact', 'Demander un échange', 'Request a conversation', 'طلب حوار')
    ],
    sources
  }
];
