const t = (fr, en, ar) => ({fr, en, ar});
const link = (path, fr, en, ar) => ({path, label:t(fr, en, ar)});
const src = (fr, en, ar, href) => ({name:t(fr, en, ar), href});
const row = (fr, en, ar) => ({fr, en, ar});
const table = (caption, headers, rows) => ({caption:t(...caption), headers:t(...headers), rows});

const sources = [
  src(
    'Direction générale des collectivités territoriales, principales dispositions de la loi n° 14-25 du 6 juin 2025 modifiant la loi n° 47-06, Bulletin officiel n° 7412 du 12 juin 2025',
    'General Directorate of Territorial Collectivities, main provisions of Law 14-25 of 6 June 2025 amending Law 47-06, Official Gazette 7412 of 12 June 2025',
    'المديرية العامة للجماعات الترابية، أهم مقتضيات القانون رقم 14.25 بتاريخ 6 يونيو 2025 المغير للقانون رقم 47.06، الجريدة الرسمية عدد 7412 بتاريخ 12 يونيو 2025',
    'https://pnct.ltc.ma/fr/principales-dispositions-de-la-loi-ndeg14-25-en-date-du-6-juin-2025-modifiant-et-completant-la-loi'
  ),
  src(
    'Bulletin officiel, édition de traduction officielle n° 7418 du 3 juillet 2025, dahir n° 1-25-50 du 6 juin 2025 portant promulgation de la loi n° 14-25, article 45',
    'Official Gazette, official translation edition 7418 of 3 July 2025, Dahir 1-25-50 of 6 June 2025 promulgating Law 14-25, article 45',
    'الجريدة الرسمية، طبعة الترجمة الرسمية عدد 7418 بتاريخ 3 يوليو 2025، الظهير رقم 1.25.50 بتاريخ 6 يونيو 2025 بتنفيذ القانون رقم 14.25، المادة 45',
    'https://www.sgg.gov.ma/'
  ),
  src(
    'Direction générale des collectivités territoriales, principales dispositions de la loi n° 07-20 du 31 décembre 2020, Bulletin officiel n° 6948',
    'General Directorate of Territorial Collectivities, main provisions of Law 07-20 of 31 December 2020, Official Gazette 6948',
    'المديرية العامة للجماعات الترابية، أهم مقتضيات القانون رقم 07.20 بتاريخ 31 ديسمبر 2020، الجريدة الرسمية عدد 6948',
    'https://pnct.ltc.ma/fr/principales-dispositions-de-la-loi-ndeg0720-en-date-du-31-decembre-2020-modifiant-et-completant-la'
  ),
  src(
    'Loi n° 47-06 relative à la fiscalité des collectivités territoriales, promulguée par le dahir n° 1-07-195 du 30 novembre 2007, articles 2, 39 à 49, 134, 135, 147, 167 bis et 168, telle que modifiée par les lois n° 07-20 et n° 14-25',
    'Law 47-06 on the taxation of territorial collectivities, promulgated by Dahir 1-07-195 of 30 November 2007, articles 2, 39 to 49, 134, 135, 147, 167 bis and 168, as amended by Laws 07-20 and 14-25',
    'القانون رقم 47.06 المتعلق بجبايات الجماعات الترابية، الصادر بتنفيذه الظهير رقم 1.07.195 بتاريخ 30 نوفمبر 2007، المواد 2 ومن 39 إلى 49 و134 و135 و147 و167 مكرر و168، كما وقع تغييره بالقانونين رقم 07.20 و14.25',
    'https://pnct.ltc.ma/fr/lois-et-reglements'
  )
];

export const lot17 = [
  {
    slug:'taxe-terrains-urbains-non-batis-maroc-2026',
    category:t('Fiscalité', 'Tax', 'الضريبة'),
    modifiedOn:'2026-12-10',
    updated:t(
      'Dernière mise à jour : 10 décembre 2026. Le tarif lu est celui de l’article 45 tel que la loi n° 14-25 l’a remplacé. Le reste du chapitre est celui de la loi n° 47-06 après la loi n° 07-20.',
      'Last updated: 10 December 2026. The rate read is that of article 45 as replaced by Law 14-25. The rest of the chapter is Law 47-06 after Law 07-20.',
      'آخر تحيين: 10 ديسمبر 2026. السعر المقروء هو سعر المادة 45 كما استبدله القانون رقم 14.25. وباقي الباب هو القانون رقم 47.06 بعد القانون رقم 07.20.'
    ),
    title:t(
      'Taxe sur les terrains urbains non bâtis (TNB) au Maroc 2026',
      'The tax on urban undeveloped land in Morocco in 2026',
      'الرسم على الأراضي الحضرية غير المبنية بالمغرب 2026'
    ),
    description:t(
      'La taxe communale sur les terrains urbains non bâtis est prévue par la loi n° 47-06. Depuis la loi n° 14-25, publiée au Bulletin officiel n° 7412 du 12 juin 2025, le tarif de l’article 45 est une fourchette au mètre carré selon le niveau d’équipement de la zone. Felexia Conseils ne liquide pas cette taxe.',
      'The communal tax on urban undeveloped land is provided for by Law 47-06. Since Law 14-25, published in Official Gazette 7412 of 12 June 2025, the rate in article 45 is a range per square metre according to how equipped the zone is. Felexia Conseils does not assess this tax.',
      'الرسم الجماعي على الأراضي الحضرية غير المبنية منصوص عليه في القانون رقم 47.06. ومنذ القانون رقم 14.25، المنشور في الجريدة الرسمية عدد 7412 بتاريخ 12 يونيو 2025، أصبح سعر المادة 45 نطاقاً للمتر المربع حسب مستوى تجهيز المنطقة. وFelexia Conseils لا يصفي هذا الرسم.'
    ),
    sections:[
      {
        heading:t('Le texte applicable en 2026', 'The text that applies in 2026', 'النص الساري في 2026'),
        paragraphs:[
          t(
            'L’article 2 de la loi n° 47-06, promulguée par le dahir n° 1-07-195 du 30 novembre 2007, institue au profit des communes la taxe sur les terrains urbains non bâtis, à côté de la [taxe d’habitation](/fr/guides/taxe-habitation-maroc/), de la [taxe de services communaux](/fr/guides/taxe-de-services-communaux-tsc/) et de la [taxe professionnelle](/fr/guides/taxe-professionnelle-au-maroc/). La loi n° 07-20, publiée au Bulletin officiel n° 6948 du 31 décembre 2020, a élargi le champ de cette taxe et relevé de 100 à 200 dirhams le seuil en deçà duquel elle n’est ni émise ni payée. La loi n° 14-25, promulguée par le dahir n° 1-25-50 du 6 juin 2025, a ensuite abrogé et remplacé l’article 45, qui fixe le tarif. La page du ministère de l’Intérieur date cette publication du Bulletin officiel n° 7412 du 12 juin 2025. L’édition de traduction officielle est le Bulletin officiel n° 7418 du 3 juillet 2025. Felexia Conseils est un cabinet privé de conseil juridique, social et fiscal à Marrakech. Il n’émet pas le rôle et il ne délivre pas l’imprimé de la commune.',
            'Article 2 of Law 47-06, promulgated by Dahir 1-07-195 of 30 November 2007, creates for the communes the tax on urban undeveloped land, alongside the [housing tax](/fr/guides/taxe-habitation-maroc/), the [communal services tax](/fr/guides/taxe-de-services-communaux-tsc/) and the [professional tax](/fr/guides/taxe-professionnelle-au-maroc/). Law 07-20, published in Official Gazette 6948 of 31 December 2020, widened the scope of this tax and raised from 100 to 200 dirhams the threshold below which it is neither issued nor paid. Law 14-25, promulgated by Dahir 1-25-50 of 6 June 2025, then repealed and replaced article 45, which sets the rate. The Interior Ministry page dates that publication as Official Gazette 7412 of 12 June 2025. The official translation edition is Official Gazette 7418 of 3 July 2025. Felexia Conseils is a private legal, social and tax advisory firm in Marrakech. It does not issue the roll and it does not issue the commune’s form.',
            'تحدث المادة 2 من القانون رقم 47.06، الصادر بتنفيذه الظهير رقم 1.07.195 بتاريخ 30 نوفمبر 2007، لفائدة الجماعات الرسم على الأراضي الحضرية غير المبنية، إلى جانب [رسم السكن](/fr/guides/taxe-habitation-maroc/) و[رسم الخدمات الجماعية](/fr/guides/taxe-de-services-communaux-tsc/) و[الرسم المهني](/fr/guides/taxe-professionnelle-au-maroc/). وقد وسع القانون رقم 07.20، المنشور في الجريدة الرسمية عدد 6948 بتاريخ 31 ديسمبر 2020، مجال هذا الرسم ورفع من 100 إلى 200 درهم العتبة التي لا يصدر الرسم دونها ولا يؤدى. ثم نسخ القانون رقم 14.25، الصادر بتنفيذه الظهير رقم 1.25.50 بتاريخ 6 يونيو 2025، المادة 45 التي تحدد السعر وعوضها. وتؤرخ صفحة وزارة الداخلية هذا النشر بالجريدة الرسمية عدد 7412 بتاريخ 12 يونيو 2025. وطبعة الترجمة الرسمية هي الجريدة الرسمية عدد 7418 بتاريخ 3 يوليو 2025. وFelexia Conseils مكتب خاص للاستشارة القانونية والاجتماعية والجبائية بمراكش. وهو لا يصدر الجدول ولا يسلم مطبوع الجماعة.'
          )
        ]
      },
      {
        heading:t('Quels terrains, et qui est redevable', 'Which land, and who owes the tax', 'أي أراض، ومن هو الملزم'),
        paragraphs:[
          t(
            'L’article 39 vise les terrains urbains non bâtis situés à l’intérieur des périmètres urbains fixés selon la loi n° 131-12, des centres délimités désignés par voie réglementaire, des stations estivales, hivernales et thermales dont le périmètre de taxation est délimité par voie réglementaire, et des zones qui ne sont pas dans cette liste mais qui sont couvertes par un plan d’aménagement. Ce dernier point est l’élargissement écrit par la loi n° 07-20. Sont aussi soumis les terrains dépendant des constructions prévues à l’article 19 de la même loi, lorsque leur superficie dépasse cinq fois la superficie couverte de l’ensemble des constructions.',
            'Article 39 covers urban undeveloped land inside urban perimeters set under Law 131-12, delimited centres designated by regulation, summer, winter and spa resorts whose tax perimeter is set by regulation, and zones that are not on that list but are covered by a development plan. That last point is the widening written by Law 07-20. Land attached to the buildings provided for in article 19 of the same law is also covered, when its area exceeds five times the covered area of all the buildings.',
            'تهم المادة 39 الأراضي الحضرية غير المبنية الواقعة داخل المدارات الحضرية المحددة وفق القانون رقم 131.12، والمراكز المحددة المعينة بنص تنظيمي، والمحطات الصيفية والشتوية والحموية التي يحدَّد مدار فرضها بنص تنظيمي، والمناطق غير الواردة في هذه القائمة لكنها مشمولة بتصميم تهيئة. وهذه النقطة الأخيرة هي التوسيع الذي كتبه القانون رقم 07.20. وتخضع أيضاً الأراضي التابعة للبنايات المنصوص عليها في المادة 19 من القانون نفسه، حين تتجاوز مساحتها خمس مرات المساحة المغطاة لمجموع البنايات.'
          ),
          t(
            'L’article 40 dit que la taxe est due par le propriétaire et, à défaut de propriétaire connu, par le possesseur. En indivision, elle est établie dans l’indivision, sauf si chaque co-indivisaire demande qu’elle soit établie séparément sur sa quote-part. Dans ce cas, les co-indivisaires restent solidairement tenus du paiement de la totalité. L’article 43 assied la taxe sur la superficie en mètres carrés. Chaque fraction de mètre carré est retenue pour un mètre carré entier. L’article 44 la rend due pour l’année entière, d’après les faits existant au 1er janvier de l’année d’imposition.',
            'Article 40 says the tax is owed by the owner and, if no owner is known, by the possessor. In joint ownership it is assessed on the joint holding, unless each co-owner asks for it to be assessed separately on that co-owner’s share. In that case the co-owners remain jointly liable for payment of the whole. Article 43 bases the tax on the area in square metres. Each fraction of a square metre counts as a whole square metre. Article 44 makes it due for the whole year, according to the facts existing on 1 January of the tax year.',
            'تقول المادة 40 إن الرسم مستحق على المالك، وعند عدم معرفة المالك على الحائز. وفي الشياع يفرض على الشياع، إلا إذا طلب كل شريك أن يفرض على حصته على حدة. وفي هذه الحالة يبقى الشركاء متضامنين في أداء المبلغ كله. وتؤسس المادة 43 الرسم على المساحة بالمتر المربع. وكل جزء من المتر المربع يُحتسب متراً مربعاً كاملاً. وتجعلها المادة 44 مستحقة عن السنة كاملة، حسب الوقائع القائمة في 1 يناير من سنة الفرض.'
          )
        ]
      },
      {
        heading:t('Les exonérations permanentes', 'The permanent exemptions', 'الإعفاءات الدائمة'),
        paragraphs:[
          t(
            'L’article 41 exonère les terrains qui appartiennent à l’État, aux collectivités territoriales, aux Habous publics, ainsi que les terres Guiche et les terres collectives. Il exonère aussi ceux de l’Agence de logement et d’équipement militaires, des titulaires d’un permis de recherche ou d’une concession d’hydrocarbures régis par la loi n° 21-90, et d’une liste d’organismes que l’article nomme : la Ligue nationale de lutte contre les maladies cardio-vasculaires, la Fondation Hassan II pour la lutte contre le cancer, la Fondation Mohammed V pour la solidarité, la Fondation Cheikh Zaid Ibn Soltan, la Fondation Mohammed VI de promotion des œuvres sociales de l’éducation-formation, l’Office national des œuvres universitaires sociales et culturelles, l’Université Al Akhawayne d’Ifrane, la Banque islamique de développement, la Banque africaine de développement, la Société financière internationale, l’Agence Bayt Mal Al Qods Acharif, la Sonadac pour les logements sociaux des projets Annassim à Dar Bouazza et Lissasfa destinés au recasement des habitants de l’ancienne médina de Casablanca, la société Sala Al Jadida, la société d’aménagement Zenata, les agences de promotion du Nord, du Sud et de l’Oriental, l’Agence pour l’aménagement de la vallée du Bouregreg et l’agence d’urbanisation et de développement d’Anfa.',
            'Article 41 exempts land belonging to the State, the territorial collectivities and the public Habous, and Guiche land and collective land. It also exempts land of the Military Housing and Equipment Agency, of holders of a hydrocarbon exploration permit or concession governed by Law 21-90, and of a list of bodies the article names: the National League against Cardiovascular Diseases, the Hassan II Foundation for the Fight against Cancer, the Mohammed V Foundation for Solidarity, the Cheikh Zaid Ibn Soltan Foundation, the Mohammed VI Foundation for the social works of education and training, the National Office of University Social and Cultural Works, Al Akhawayn University in Ifrane, the Islamic Development Bank, the African Development Bank, the International Finance Corporation, the Bayt Mal Al Qods Acharif Agency, Sonadac for the social housing of the Annassim projects in Dar Bouazza and Lissasfa intended to rehouse the inhabitants of the old medina of Casablanca, the company Sala Al Jadida, the Zenata development company, the promotion agencies of the North, the South and the Oriental region, the Bouregreg Valley Development Agency and the Anfa urbanisation and development agency.',
            'تعفي المادة 41 الأراضي التي تملكها الدولة والجماعات الترابية والأحباس العامة، وكذا أراضي الكيش والأراضي الجماعية. وتعفي أيضاً أراضي وكالة السكن والتجهيزات العسكرية، وأصحاب رخص البحث أو امتياز المحروقات الخاضعين للقانون رقم 21.90، ولائحة هيئات تسميها المادة: العصبة الوطنية لمحاربة أمراض القلب والشرايين، ومؤسسة الحسن الثاني لمحاربة داء السرطان، ومؤسسة محمد الخامس للتضامن، ومؤسسة الشيخ زايد بن سلطان، ومؤسسة محمد السادس للنهوض بالأعمال الاجتماعية للتربية والتكوين، والمكتب الوطني للأعمال الجامعية الاجتماعية والثقافية، وجامعة الأخوين بإفران، والبنك الإسلامي للتنمية، والبنك الإفريقي للتنمية، والشركة المالية الدولية، ووكالة بيت مال القدس الشريف، وصوناداك عن السكن الاجتماعي لمشاريع النسيم بدار بوعزة وليساسفة المخصص لإعادة إيواء سكان المدينة العتيقة بالدار البيضاء، وشركة سلا الجديدة، وشركة تهيئة زناتة، ووكالات إنعاش الشمال والجنوب والجهة الشرقية، ووكالة تهيئة واد أبي رقراق ووكالة التعمير والتنمية لأنفا.'
          ),
          t(
            'Le même article exonère, pendant trois ans au plus à compter de la date de l’autorisation de construire, les promoteurs qui réalisent des cités, résidences et campus universitaires d’au moins cinquante chambres, avec au plus deux lits par chambre, dans le cadre d’une convention avec l’État assortie d’un cahier des charges. Il renvoie cette exonération aux dispositions de l’article 7-II du Code général des impôts. Il exonère enfin les terrains des États étrangers et des organismes internationaux qui ont le statut diplomatique, lorsqu’ils sont destinés aux constructions des missions diplomatiques et consulaires, sous réserve de réciprocité. Sont aussi nommées la Fondation Hassan II pour les œuvres sociales des agents d’autorité et la Fondation pour les œuvres sociales du personnel des collectivités territoriales, de leurs groupements et de leurs organismes.',
            'The same article exempts, for at most three years from the date of the building permit, developers who build university cities, residences and campuses of at least fifty rooms, with at most two beds per room, under an agreement with the State accompanied by specifications. It ties that exemption to article 7-II of the General Tax Code. It finally exempts land of foreign States and of international organisations that have diplomatic status, when the land is intended for the buildings of diplomatic and consular missions, subject to reciprocity. Also named are the Hassan II Foundation for the social works of authority officers and the Foundation for the social works of the staff of the territorial collectivities, their groupings and their bodies.',
            'وتعفي المادة نفسها، لمدة ثلاث سنوات على الأكثر من تاريخ رخصة البناء، المنعشين الذين ينجزون مدناً وإقامات وأحواشاً جامعية من خمسين غرفة على الأقل، بسريرين على الأكثر في الغرفة، في إطار اتفاقية مع الدولة مصحوبة بدفتر تحملات. وتربط هذا الإعفاء بأحكام المادة 7-II من المدونة العامة للضرائب. وتعفي أخيراً أراضي الدول الأجنبية والهيئات الدولية التي لها وضع دبلوماسي، حين تكون معدة لبنايات البعثات الدبلوماسية والقنصلية، بشرط المعاملة بالمثل. وتُذكر أيضاً مؤسسة الحسن الثاني للأعمال الاجتماعية لرجال السلطة ومؤسسة الأعمال الاجتماعية لموظفي الجماعات الترابية ومجموعاتها وهيئاتها.'
          )
        ]
      },
      {
        heading:t('Les exonérations temporaires de l’article 42', 'The temporary exemptions of article 42', 'الإعفاءات المؤقتة في المادة 42'),
        paragraphs:[
          t(
            'L’article 42, remplacé par la loi n° 07-20, exonère temporairement les terrains non bâtis affectés à une exploitation professionnelle ou agricole, quelle qu’en soit la nature, dans la limite de cinq fois la superficie exploitée. Cette exploitation se justifie par une attestation administrative, délivrée pour l’année de taxation par les services compétents de l’activité ou par l’autorité locale, qui indique la nature de l’exploitation et la superficie exploitée. Elle peut aussi se justifier par un procès-verbal d’une commission réunissant la commune, l’autorité locale et, selon l’activité, les services extérieurs de l’agriculture ou l’administration régionale des impôts.',
            'Article 42, replaced by Law 07-20, temporarily exempts undeveloped land used for a professional or agricultural activity, whatever its nature, up to five times the area in use. That use is shown by an administrative certificate, issued for the tax year by the services competent for the activity or by the local authority, stating the nature of the use and the area in use. It can also be shown by a report of a commission bringing together the commune, the local authority and, depending on the activity, the external agricultural services or the regional tax administration.',
            'تعفي المادة 42، التي عوضها القانون رقم 07.20، مؤقتاً الأراضي غير المبنية المخصصة لاستغلال مهني أو فلاحي، أياً كانت طبيعته، في حدود خمس مرات المساحة المستغلة. ويثبت هذا الاستغلال بشهادة إدارية، تسلم عن سنة الفرض من المصالح المختصة بالنشاط أو من السلطة المحلية، وتبين طبيعة الاستغلال والمساحة المستغلة. ويمكن أن يثبت أيضاً بمحضر لجنة تضم الجماعة والسلطة المحلية، وحسب النشاط، المصالح الخارجية للفلاحة أو الإدارة الجهوية للضرائب.'
          ),
          t(
            'Sont aussi exonérés les terrains dont le raccordement à l’un des réseaux d’eau ou d’électricité est difficile, au vu d’un procès-verbal d’une commission réunissant la commune, l’agence urbaine et l’organisme chargé des réseaux, sous la présidence du gouverneur ou de son représentant. Le sont également les terrains situés dans des zones frappées d’interdiction de construire, ou affectés à l’un des usages prévus aux paragraphes 2 à 8 de l’article 19 de la loi n° 12-90 relative à l’urbanisme. Un permis de construire ouvre une exonération de trois ans à compter du 1er janvier de l’année qui suit celle de son obtention.',
            'Also exempt is land whose connection to either the water or the electricity network is difficult, on the report of a commission bringing together the commune, the urban agency and the body in charge of the networks, chaired by the governor or the governor’s representative. So is land in zones where building is prohibited, or assigned to one of the uses in paragraphs 2 to 8 of article 19 of Law 12-90 on town planning. A building permit opens an exemption of three years from 1 January of the year after the year it was obtained.',
            'وتعفى أيضاً الأراضي التي يصعب ربطها بإحدى شبكتي الماء أو الكهرباء، بناءً على محضر لجنة تضم الجماعة والوكالة الحضرية والهيئة المكلفة بالشبكات، برئاسة العامل أو من يمثله. وكذلك الأراضي الواقعة في مناطق يمنع فيها البناء، أو المخصصة لأحد الاستعمالات المنصوص عليها في الفقرات 2 إلى 8 من المادة 19 من القانون رقم 12.90 المتعلق بالتعمير. وتفتح رخصة البناء إعفاءً من ثلاث سنوات ابتداءً من 1 يناير من السنة التي تلي سنة الحصول عليها.'
          ),
          t(
            'Une autorisation de lotir ouvre des durées qui partent aussi du 1er janvier de l’année suivante : trois ans si la superficie ne dépasse pas 20 hectares ; cinq ans au-dessus de 20 et jusqu’à 100 hectares ; sept ans au-dessus de 100 et jusqu’à 250 ; dix ans au-dessus de 250 et jusqu’à 400 ; quinze ans au-dessus de 400 hectares. Si, à l’expiration, les travaux de construction ne sont pas achevés ou si plus de 50 % des travaux de lotissement ne sont pas réalisés, le redevable verse la taxe de la période d’exonération, sans préjudice des pénalités et majorations des articles 134 et 147. Ensuite, au 1er janvier de chaque année qui suit cette expiration, la taxe s’applique d’après les faits existants. L’achèvement et le taux de réalisation sont constatés, avant l’établissement de la taxe, par un procès-verbal d’une commission composée de l’agence urbaine, de la préfecture ou de la province, de la commune et des organismes de distribution d’eau et d’électricité.',
            'A subdivision permit opens periods that also start on 1 January of the following year: three years if the area does not exceed 20 hectares; five years above 20 and up to 100 hectares; seven years above 100 and up to 250; ten years above 250 and up to 400; fifteen years above 400 hectares. If, at the end, the building works are not finished or more than 50% of the subdivision works are not carried out, the taxpayer pays the tax for the exemption period, without prejudice to the penalties and surcharges of articles 134 and 147. Then, on 1 January of each year after that end, the tax applies according to the facts that exist. Completion and the rate of progress are recorded, before the tax is assessed, by a report of a commission made up of the urban agency, the prefecture or the province, the commune and the water and electricity distribution bodies.',
            'وتفتح رخصة التجزئة مددًا تنطلق أيضاً من 1 يناير من السنة الموالية: ثلاث سنوات إذا لم تتجاوز المساحة 20 هكتاراً؛ وخمس سنوات فوق 20 وإلى غاية 100 هكتار؛ وسبع سنوات فوق 100 وإلى غاية 250؛ وعشر سنوات فوق 250 وإلى غاية 400؛ وخمس عشرة سنة فوق 400 هكتار. وإذا لم تُنجز أشغال البناء عند الانتهاء، أو لم يُنجز أكثر من 50% من أشغال التجزئة، يؤدي الملزم رسم فترة الإعفاء، دون الإخلال بالذعائر والزيادات في المادتين 134 و147. ثم، في 1 يناير من كل سنة تلي هذا الانتهاء، يطبق الرسم حسب الوقائع القائمة. ويُعاين الإنجاز ونسبة الإنجاز، قبل فرض الرسم، بمحضر لجنة تتكون من الوكالة الحضرية والعمالة أو الإقليم والجماعة وهيئات توزيع الماء والكهرباء.'
          )
        ]
      },
      {
        heading:t('Le tarif au mètre carré, depuis la loi n° 14-25', 'The rate per square metre, since Law 14-25', 'السعر للمتر المربع، منذ القانون رقم 14.25'),
        paragraphs:[
          t(
            'L’article 45, dans la rédaction de la loi n° 14-25, ne fixe pas un tarif unique. Il ouvre trois fourchettes, selon le niveau d’équipement. Les zones sont délimitées par décision du président du conseil communal. Cette décision ne devient exécutoire qu’après le visa du gouverneur de la préfecture ou de la province. L’article 168 dit que, lorsque la loi ne fixe pas un tarif fixe, le tarif est arrêté par l’ordonnateur après approbation du conseil de la collectivité. La taxe dont le montant est inférieur à 200 dirhams ne fait l’objet ni d’émission ni de paiement. Cette page ne choisit pas le chiffre à l’intérieur de chaque fourchette : c’est la décision communale visée qui le fait, dans les bornes de l’article 45.',
            'Article 45, in the wording of Law 14-25, does not set one rate. It opens three ranges, according to the level of equipment. The zones are delimited by a decision of the president of the communal council. That decision becomes enforceable only after the visa of the governor of the prefecture or the province. Article 168 says that, when the law does not set a fixed rate, the rate is set by the authorising officer after approval by the council of the collectivity. A tax of less than 200 dirhams is neither issued nor paid. This page does not pick the figure inside each range: the communal decision referred to does that, within the bounds of article 45.',
            'المادة 45، في صياغة القانون رقم 14.25، لا تحدد سعراً واحداً. وهي تفتح ثلاثة نطاقات، حسب مستوى التجهيز. وتحدَّد المناطق بقرار لرئيس المجلس الجماعي. ولا يصبح هذا القرار قابلاً للتنفيذ إلا بعد تأشيرة عامل العمالة أو الإقليم. وتقول المادة 168 إنه، حين لا يحدد القانون سعراً ثابتاً، يحدَّد السعر من الآمر بالصرف بعد موافقة مجلس الجماعة. والرسم الذي يقل مبلغه عن 200 درهم لا يصدر ولا يؤدى. وهذه الصفحة لا تختار الرقم داخل كل نطاق: القرار الجماعي المقصود هو الذي يفعل ذلك، داخل حدود المادة 45.'
          )
        ],
        table:table(
          ['Fourchettes de l’article 45', 'The ranges in article 45', 'نطاقات المادة 45'],
          [['Zone', 'Tarif au mètre carré'], ['Zone', 'Rate per square metre'], ['المنطقة', 'السعر للمتر المربع']],
          [
            row(['Équipée : totalité ou majorité des services, notamment santé, enseignement, voirie, électricité, eau, assainissement, éclairage public, transport urbain et collecte des déchets', '15 à 30 DH'], ['Equipped: all or most services, including health, education, roads, electricity, water, sanitation, public lighting, urban transport and waste collection', '15 to 30 DH'], ['مجهزة: كل الخدمات أو أغلبها، ومنها الصحة والتعليم والطرق والكهرباء والماء والتطهير والإنارة العمومية والنقل الحضري وجمع النفايات', 'من 15 إلى 30 درهماً']),
            row(['Équipement intermédiaire : au moins la voirie et les réseaux d’électricité et d’eau', '5 à 15 DH'], ['Intermediate equipment: at least roads and the electricity and water networks', '5 to 15 DH'], ['تجهيز متوسط: على الأقل الطرق وشبكات الكهرباء والماء', 'من 5 إلى 15 درهماً']),
            row(['Équipement faible : absence totale ou quasi totale de ces services et réseaux', '0,5 à 2 DH'], ['Low equipment: total or almost total absence of those services and networks', '0.5 to 2 DH'], ['تجهيز ضعيف: غياب كلي أو شبه كلي لهذه الخدمات والشبكات', 'من 0,5 إلى 2 درهم'])
          ]
        )
      },
      {
        heading:t('Déclaration et paiement', 'Return and payment', 'التصريح والأداء'),
        paragraphs:[
          t(
            'L’article 47 oblige les propriétaires ou les possesseurs des terrains soumis à la taxe, ou exonérés, à déposer avant le 1er mars de chaque année une déclaration de ces terrains au service d’assiette communal. Elle est établie sur ou d’après un imprimé-modèle de l’administration et fait ressortir tous les éléments de liquidation. L’article 48, en cas de changement de propriétaire, d’affectation ou de cession, demande une déclaration au même service dans les quarante-cinq jours qui suivent la date du changement, avec les indications nécessaires à la liquidation.',
            'Article 47 requires the owners or possessors of land that is taxed, or exempt, to file before 1 March each year a return of that land with the communal assessment service. It is drawn up on or according to an administration form and sets out every element needed to assess the tax. Article 48, where the owner, the use or the transfer changes, asks for a return to the same service within forty-five days after the date of the change, with the particulars needed for the assessment.',
            'تلزم المادة 47 الملاك أو الحائزين للأراضي الخاضعة للرسم، أو المعفاة، بأن يودعوا قبل 1 مارس من كل سنة تصريحاً بهذه الأراضي لدى مصلحة الوعاء الجماعية. ويُعد على مطبوع نموذجي للإدارة أو وفقه ويبرز كل عناصر التصفية. وتطلب المادة 48، عند تغيير المالك أو التخصيص أو التفويت، تصريحاً لدى المصلحة نفسها خلال الخمسة والأربعين يوماً التي تلي تاريخ التغيير، مع البيانات اللازمة للتصفية.'
          ),
          t(
            'L’article 46 fait payer la taxe à la caisse du régisseur des recettes de la commune, ou auprès de la personne chargée du recouvrement, avant le 1er mars de chaque année. La loi n° 14-25 ajoute l’article 167 bis : pour les taxes autres que la taxe professionnelle, la taxe d’habitation et la taxe de services communaux, cette personne est le percepteur communal, désigné par arrêté conjoint des autorités chargées de l’Intérieur et des finances. La taxe sur les terrains urbains non bâtis est de ce second groupe. Le recensement annuel des propriétés soumises à la taxe est fait, selon l’article 49, par le service d’assiette communal sous l’autorité du président du conseil communal.',
            'Article 46 has the tax paid at the cashier of the commune’s revenue officer, or to the person in charge of collection, before 1 March each year. Law 14-25 adds article 167 bis: for taxes other than the professional tax, the housing tax and the communal services tax, that person is the communal collector, appointed by a joint order of the authorities in charge of the Interior and of finance. The tax on urban undeveloped land is in that second group. The annual census of the properties subject to the tax is carried out, under article 49, by the communal assessment service under the authority of the president of the communal council.',
            'تجعل المادة 46 الرسم مؤدى في صندوق وكيل مداخيل الجماعة، أو لدى الشخص المكلف بالتحصيل، قبل 1 مارس من كل سنة. ويضيف القانون رقم 14.25 المادة 167 مكرر: بالنسبة إلى الرسوم غير الرسم المهني ورسم السكن ورسم الخدمات الجماعية، هذا الشخص هو القابض الجماعي، المعين بقرار مشترك للسلطتين المكلفتين بالداخلية والمالية. والرسم على الأراضي الحضرية غير المبنية من هذه المجموعة الثانية. والجرد السنوي للأملاك الخاضعة للرسم يقوم به، حسب المادة 49، مرفق الوعاء الجماعي تحت سلطة رئيس المجلس الجماعي.'
          )
        ],
        table:table(
          ['Deux dates écrites dans la loi', 'Two dates written in the statute', 'تاريخان مكتوبان في القانون'],
          [['Acte', 'Délai'], ['Act', 'Deadline'], ['الإجراء', 'الأجل']],
          [
            row(['Déclaration annuelle, même pour un terrain exonéré', 'Avant le 1er mars'], ['Annual return, including for exempt land', 'Before 1 March'], ['التصريح السنوي، حتى للأرض المعفاة', 'قبل 1 مارس']),
            row(['Paiement', 'Avant le 1er mars'], ['Payment', 'Before 1 March'], ['الأداء', 'قبل 1 مارس']),
            row(['Changement de propriétaire, d’affectation ou cession', '45 jours après le changement'], ['Change of owner, of use or a transfer', '45 days after the change'], ['تغيير المالك أو التخصيص أو التفويت', '45 يوماً بعد التغيير'])
          ]
        )
      },
      {
        heading:t('Les majorations lues dans les articles 134, 135 et 147', 'The surcharges read in articles 134, 135 and 147', 'الزيادات المقروءة في المواد 134 و135 و147'),
        paragraphs:[
          t(
            'L’article 134 majore de 15 % le montant de la taxe exigible en cas de défaut de déclaration ou de déclaration hors délai. Une déclaration incomplète ou comportant des éléments discordants est aussi assortie de 15 %, sauf si les éléments manquants ou discordants sont sans incidence sur la base ou sur le recouvrement. Chacune de ces majorations ne peut être inférieure à 500 dirhams. En cas de rectification de la base résultant de la déclaration, une majoration de 15 % porte sur le montant des droits correspondant à cette rectification. Le taux de 15 % peut être porté jusqu’à 100 % quand la mauvaise foi du redevable est établie. Cette majoration de 100 % s’applique avec un minimum de 100 dirhams, sans préjudice de la pénalité et de la majoration de l’article 147. Le complément et les sanctions sont émis par voie de rôle.',
            'Article 134 increases the amount of tax due by 15% where there is no return or the return is late. An incomplete return, or one with inconsistent particulars, also carries 15%, unless the missing or inconsistent particulars do not affect the base or collection. Each of those surcharges cannot be less than 500 dirhams. Where the base resulting from the return is corrected, a 15% surcharge applies to the amount of the duties corresponding to that correction. The 15% rate can be raised up to 100% when the taxpayer’s bad faith is established. That 100% surcharge applies with a minimum of 100 dirhams, without prejudice to the penalty and the surcharge of article 147. The balance and the sanctions are issued by roll.',
            'تزيد المادة 134 مبلغ الرسم المستحق بنسبة 15% عند عدم التصريح أو التصريح خارج الأجل. والتصريح الناقص أو المتضمن لعناصر متنافرة يحمل أيضاً 15%، إلا إذا لم يكن للعناصر الناقصة أو المتنافرة أثر على الأساس أو على التحصيل. ولا يمكن أن تقل كل واحدة من هذه الزيادات عن 500 درهم. وعند تصحيح الأساس الناتج عن التصريح، تطبق زيادة 15% على مبلغ الواجبات المقابلة لهذا التصحيح. ويمكن رفع نسبة 15% إلى 100% حين تثبت سوء نية الملزم. وتطبق زيادة 100% بحد أدنى من 100 درهم، دون الإخلال بالذعيرة والزيادة في المادة 147. ويصدر الباقي والجزاءات عن طريق الجدول.'
          ),
          t(
            'L’article 135 vise le défaut de production, dans le délai, de la déclaration de l’article 48 : la majoration est de 15 % de la taxe due, ou qui aurait été due en l’absence de toute exonération ou réduction. L’article 147 applique, au montant des versements spontanés faits en dehors du délai, une pénalité de 10 % et une majoration de 5 % pour le premier mois de retard, puis 0,50 % par mois ou fraction de mois supplémentaire, pour la période entre la date d’exigibilité et celle du paiement. La même pénalité et les mêmes majorations s’appliquent aux impositions émises par rôle ou ordre de recettes après une rectification de la base, entre la date d’exigibilité et celle de l’émission. L’exception qui écarte ces majorations lorsque la cote ne dépasse pas 1 000 dirhams est écrite seulement pour la taxe d’habitation et la taxe de services communaux. Elle ne vise pas la taxe de cette page. Pour le recouvrement du rôle, une majoration de 0,50 % par mois ou fraction de mois court du 1er du mois qui suit celui de l’émission jusqu’au paiement.',
            'Article 135 covers failure to file, on time, the return of article 48: the surcharge is 15% of the tax due, or that would have been due if there had been no exemption or reduction. Article 147 applies, to the amount of spontaneous payments made outside the deadline, a penalty of 10% and a surcharge of 5% for the first month of delay, then 0.50% per additional month or fraction of a month, for the period between the due date and the date of payment. The same penalty and surcharges apply to assessments issued by roll or revenue order after a correction of the base, between the due date and the date of issue. The exception that sets those surcharges aside when the assessment does not exceed 1,000 dirhams is written only for the housing tax and the communal services tax. It does not cover the tax on this page. For collection of the roll, a surcharge of 0.50% per month or fraction of a month runs from the first day of the month after the month of issue until payment.',
            'تهم المادة 135 عدم تقديم تصريح المادة 48 في الأجل: الزيادة 15% من الرسم المستحق، أو الذي كان سيكون مستحقاً لو لم يوجد أي إعفاء أو تخفيض. وتطبق المادة 147، على مبلغ الدفعات التلقائية المنجزة خارج الأجل، ذعيرة 10% وزيادة 5% عن الشهر الأول من التأخير، ثم 0,50% عن كل شهر أو جزء شهر إضافي، عن المدة بين تاريخ الاستحقاق وتاريخ الأداء. وتسري الذعيرة والزيادات نفسها على الضرائب الصادرة بجدول أو أمر مداخيل بعد تصحيح الأساس، بين تاريخ الاستحقاق وتاريخ الإصدار. والاستثناء الذي يستبعد هذه الزيادات حين لا تتجاوز القسط 1 000 درهم مكتوب فقط لرسم السكن ورسم الخدمات الجماعية. وهو لا يهم رسم هذه الصفحة. ولتحصيل الجدول، تسري زيادة 0,50% عن كل شهر أو جزء شهر من اليوم الأول من الشهر الذي يلي شهر الإصدار إلى الأداء.'
          )
        ]
      },
      {
        heading:t('Ce que le cabinet ne fait pas', 'What the firm does not do', 'ما لا يفعله المكتب'),
        paragraphs:[
          t(
            'Felexia Conseils peut aider à lire si un terrain entre dans l’article 39 et quelle fourchette de l’article 45 la zone peut viser. Il ne délimite pas la zone, il ne vise pas la décision du président du conseil, et il ne reçoit pas la déclaration du 1er mars. Le [contact](contact) sert à demander un échange. Le WhatsApp du cabinet est le [06 61 40 03 52](https://wa.me/212661400352). N’y déposez pas le titre foncier : indiquez la commune et la question précise.',
            'Felexia Conseils can help read whether a plot falls within article 39 and which range of article 45 the zone may fall under. It does not delimit the zone, it does not visa the decision of the president of the council, and it does not receive the 1 March return. [Contact](contact) is for requesting a conversation. The firm’s WhatsApp is [06 61 40 03 52](https://wa.me/212661400352). Do not put the land title in it: state the commune and the precise question.',
            'يمكن لـ Felexia Conseils المساعدة على قراءة ما إذا كانت قطعة تدخل في المادة 39 وأي نطاق من المادة 45 يمكن أن تقصده المنطقة. وهو لا يحد المنطقة، ولا يؤشر على قرار الرئيس، ولا يتلقى تصريح 1 مارس. و[الاتصال](contact) لطلب حوار. وواتساب المكتب هو [06 61 40 03 52](https://wa.me/212661400352). ولا تضعوا فيه الرسم العقاري: اذكروا الجماعة والسؤال المحدد.'
          )
        ]
      }
    ],
    faqs:[
      {
        q:t('Quel est le tarif en 2026 ?', 'What is the rate in 2026?', 'ما السعر في 2026؟'),
        a:t('Celui de l’article 45 tel que la loi n° 14-25 l’a remplacé : 15 à 30, 5 à 15, ou 0,5 à 2 dirhams par mètre carré, selon le niveau d’équipement de la zone. Le chiffre précis dans la fourchette est fixé par la collectivité, pas par cette page.', 'The rate of article 45 as replaced by Law 14-25: 15 to 30, 5 to 15, or 0.5 to 2 dirhams per square metre, according to how equipped the zone is. The precise figure inside the range is set by the collectivity, not by this page.', 'سعر المادة 45 كما عوضه القانون رقم 14.25: من 15 إلى 30، أو من 5 إلى 15، أو من 0,5 إلى 2 درهم للمتر المربع، حسب مستوى تجهيز المنطقة. والرقم الدقيق داخل النطاق تحدده الجماعة، لا هذه الصفحة.')
      },
      {
        q:t('Quand déposer la déclaration et payer ?', 'When is the return filed and the tax paid?', 'متى يودع التصريح ويؤدى الرسم؟'),
        a:t('Avant le 1er mars, pour la déclaration annuelle et pour le paiement. Un changement de propriétaire, d’affectation ou une cession se déclare dans les 45 jours.', 'Before 1 March, for the annual return and for payment. A change of owner, of use or a transfer is declared within 45 days.', 'قبل 1 مارس، للتصريح السنوي وللأداء. وتغيير المالك أو التخصيص أو التفويت يصرح به خلال 45 يوماً.')
      },
      {
        q:t('Une taxe inférieure à 200 dirhams est-elle émise ?', 'Is a tax below 200 dirhams issued?', 'هل يصدر رسم يقل عن 200 درهم؟'),
        a:t('Non. L’article 45 dit qu’elle ne fait l’objet ni d’émission ni de paiement. La loi n° 07-20 avait déjà relevé ce seuil de 100 à 200 dirhams.', 'No. Article 45 says it is neither issued nor paid. Law 07-20 had already raised that threshold from 100 to 200 dirhams.', 'لا. تقول المادة 45 إنه لا يصدر ولا يؤدى. وكان القانون رقم 07.20 قد رفع هذه العتبة من 100 إلى 200 درهم.')
      },
      {
        q:t('Le cabinet reçoit-il la déclaration ?', 'Does the firm receive the return?', 'هل يتلقى المكتب التصريح؟'),
        a:t('Non. La déclaration va au service d’assiette communal. Le paiement va à la caisse du régisseur des recettes de la commune ou au percepteur communal. Felexia Conseils est un cabinet privé.', 'No. The return goes to the communal assessment service. Payment goes to the cashier of the commune’s revenue officer or to the communal collector. Felexia Conseils is a private firm.', 'لا. التصريح يذهب إلى مصلحة الوعاء الجماعية. والأداء يذهب إلى صندوق وكيل مداخيل الجماعة أو إلى القابض الجماعي. وFelexia Conseils مكتب خاص.')
      }
    ],
    links:[
      link('/fr/guides/taxe-habitation-maroc/', 'La taxe d’habitation', 'The housing tax', 'رسم السكن'),
      link('/fr/guides/taxe-de-services-communaux-tsc/', 'La taxe de services communaux', 'The communal services tax', 'رسم الخدمات الجماعية'),
      link('/fr/guides/taxe-professionnelle-au-maroc/', 'La taxe professionnelle', 'The professional tax', 'الرسم المهني'),
      link('contact', 'Écrire au cabinet', 'Write to the firm', 'راسلوا المكتب')
    ],
    sources
  }
];
