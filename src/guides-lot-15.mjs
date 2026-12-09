const t = (fr, en, ar) => ({fr, en, ar});
const link = (path, fr, en, ar) => ({path, label:t(fr, en, ar)});
const src = (fr, en, ar, href) => ({name:t(fr, en, ar), href});

const cgi = 'https://www.tax.gov.ma/wps/wcm/connect/08712531-1e81-4e28-a38b-2bd9edf8e09e/CGI+2026+FR.pdf?MOD=AJPERES';

const sources = [
  src(
    'Direction générale des impôts, Code général des impôts, édition 2026, articles 10, 11, 15 bis, 19-IV, 20, 73-II, 82, 85, 150, 151, 157, 174-V, 194, 228, 230 bis et 247-XXXXVI',
    'General Tax Directorate, General Tax Code, 2026 edition, articles 10, 11, 15 bis, 19-IV, 20, 73-II, 82, 85, 150, 151, 157, 174-V, 194, 228, 230 bis and 247-XXXXVI',
    'المديرية العامة للضرائب، المدونة العامة للضرائب، طبعة 2026، المواد 10 و11 و15 مكرر و19-IV و20 و73-II و82 و85 و150 و151 و157 و174-V و194 و228 و230 مكرر و247-XXXXVI',
    cgi
  ),
  src(
    'Direction générale des impôts, page des éditions du Code général des impôts, édition 2026 indiquée au 30 décembre 2025',
    'General Tax Directorate, page of the General Tax Code editions, 2026 edition listed on 30 December 2025',
    'المديرية العامة للضرائب، صفحة طبعات المدونة العامة للضرائب، طبعة 2026 المؤشرة في 30 ديسمبر 2025',
    'https://www.tax.gov.ma/wps/portal/DGI/Documentation-fiscale/Arretes'
  ),
  src(
    'Direction générale des impôts, aide en ligne du téléservice SIMPL-IR, rubrique des déclarations, dont la déclaration des rémunérations versées à des tiers',
    'General Tax Directorate, SIMPL-IR online help, list of returns, including the return of remunerations paid to third parties',
    'المديرية العامة للضرائب، المساعدة الإلكترونية لخدمة SIMPL-IR، قائمة التصاريح، ومنها تصريح المكافآت المدفوعة للغير',
    'https://irpart.tax.gov.ma/simplir_part/jsp/common/encours.jsp'
  ),
  src(
    'Direction générale des impôts, page Impôt sur les sociétés, dépôt électronique de la déclaration du résultat fiscal',
    'General Tax Directorate, corporate tax page, electronic filing of the tax-result return',
    'المديرية العامة للضرائب، صفحة الضريبة على الشركات، الإيداع الإلكتروني لتصريح النتيجة الجبائية',
    'https://www.tax.gov.ma/wps/portal/DGI/Vos-impots-procedures/Impots-sur-les-societes'
  ),
  src(
    'Direction générale des impôts, communiqués de presse, rappel de dépôt avant le 1er mai 2026 pour les titulaires de revenus professionnels au régime du résultat net réel ou du résultat net simplifié',
    'General Tax Directorate, press notices, filing reminder before 1 May 2026 for holders of professional income under the actual net result or the simplified net result',
    'المديرية العامة للضرائب، بلاغات صحفية، تذكير بالإيداع قبل 1 ماي 2026 لأصحاب الدخول المهنية في نظام النتيجة الصافية الحقيقية أو النتيجة الصافية المبسطة',
    'https://www.tax.gov.ma/wps/portal/DGI/Presse/Communiques-de-presse'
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

export const lot15 = [
  {
    slug:'declaration-honoraires-remunerations-tiers-article-151-maroc-2026',
    category:t('Fiscalité', 'Tax', 'الضريبة'),
    fiscal:true,
    modifiedOn:'2026-12-09',
    updated:t(
      'Dernière mise à jour : 9 décembre 2026. Le texte lu est l’édition 2026 du Code général des impôts. Relisez-le avant de décider.',
      'Last updated: 9 December 2026. The text read is the 2026 edition of the General Tax Code. Read it again before you decide.',
      'آخر تحيين: 9 ديسمبر 2026. النص المقروء هو طبعة 2026 من المدونة العامة للضرائب. أعيدوا قراءته قبل القرار.'
    ),
    title:t(
      'Déclaration des honoraires, commissions et rémunérations versées aux tiers (article 151 du CGI) 2026',
      'Return of fees, commissions and payments to third parties (article 151 of the General Tax Code) in 2026',
      'تصريح الأتعاب والعمولات والمكافآت المدفوعة للغير (المادة 151 من المدونة العامة للضرائب) 2026'
    ),
    description:t(
      'L’article 151 de l’édition 2026 du Code général des impôts dit qui déclare les honoraires, commissions, courtages, rémunérations de même nature et rabais accordés après facturation, avec quelles mentions, et dans le délai de la déclaration qu’il accompagne. L’article 194 fixe les majorations. Le cabinet ne dépose pas cette déclaration et n’en délivre pas le récépissé.',
      'Article 151 of the 2026 edition of the General Tax Code says who declares fees, commissions, brokerage, similar payments and rebates granted after invoicing, with which particulars, and within the deadline of the return it accompanies. Article 194 sets the surcharges. The firm does not file this return and does not issue its receipt.',
      'تبين المادة 151 من طبعة 2026 للمدونة العامة للضرائب من يصرح بالأتعاب والعمولات والسمسرة والمكافآت المماثلة والتخفيضات الممنوحة بعد الفوترة، وبأي بيانات، وفي أجل التصريح الذي يرافقه. وتحدد المادة 194 الزيادات. والمكتب لا يودع هذا التصريح ولا يسلم وصل إيداعه.'
    ),
    sections:[
      {
        heading:t('Le texte lu', 'The text read', 'النص المقروء'),
        paragraphs:[
          t(
            'Le texte lu est l’édition 2026 du Code général des impôts, publiée en PDF par la Direction générale des impôts. La page des éditions indique la date du 30 décembre 2025 à côté de ce fichier. Une note de cette édition rattache l’article 151 aux articles 6 et 7 des lois de finances n° 50-22 et n° 50-25, pour 2023 et 2026. Felexia Conseils est un cabinet privé de conseil, non affilié à l’administration. Il ne dépose pas la déclaration, il n’en délivre pas le récépissé, et il ne liquide pas l’impôt.',
            'The text read is the 2026 edition of the General Tax Code, published as a PDF by the General Tax Directorate. The editions page shows the date 30 December 2025 next to that file. A note in that edition links article 151 to articles 6 and 7 of Finance Laws 50-22 and 50-25, for 2023 and 2026. Felexia Conseils is a private advisory firm, not affiliated with the administration. It does not file the return, it does not issue the receipt, and it does not assess the tax.',
            'النص المقروء هو طبعة 2026 من المدونة العامة للضرائب، المنشورة في PDF لدى المديرية العامة للضرائب. وتظهر صفحة الطبعات تاريخ 30 ديسمبر 2025 إلى جانب هذا الملف. وتربط حاشية هذه الطبعة المادة 151 بالمادتين 6 و7 من قانوني المالية رقم 50.22 و50.25، لسنتي 2023 و2026. Felexia Conseils مكتب خاص للاستشارة، غير تابع للإدارة. وهو لا يودع التصريح، ولا يسلم وصل إيداعه، ولا يصفي الضريبة.'
          )
        ]
      },
      {
        heading:t('Qui déclare, et quelles sommes', 'Who files, and which sums', 'من يصرح، وبأي مبالغ'),
        paragraphs:[
          t(
            'L’article 151-I vise toute entreprise qui exerce une activité au Maroc, y compris les sociétés non résidentes qui ont opté pour l’imposition forfaitaire. L’obligation naît lorsqu’elle alloue à des contribuables inscrits à la taxe professionnelle, à l’impôt sur les sociétés ou à l’impôt sur le revenu des honoraires, des commissions, des courtages et d’autres rémunérations de même nature, ou des rabais, remises et ristournes accordés après facturation. La déclaration porte sur les sommes que l’article vise au titre de l’exercice précédent. Le verbe que l’article emploie pour ces sommes, et le mot qu’il place à côté d’« exercice », ne sont pas repris ici.',
            'Article 151-I covers every enterprise that carries on an activity in Morocco, including non-resident companies that have opted for flat-rate taxation. The duty arises when it allocates to taxpayers registered for the professional tax, corporate tax or income tax any fees, commissions, brokerage and other payments of the same kind, or rebates, discounts and allowances granted after invoicing. The return covers the sums the article refers to for the previous exercise. The verb the article uses for those sums, and the word it places next to “exercise”, are not repeated here.',
            'تهم المادة 151-I كل مقاولة تزاول نشاطاً بالمغرب، بما فيها الشركات غير المقيمة التي اختارت الفرض الجزافي. وينشأ الواجب حين تمنح لملزمين مسجلين في الرسم المهني أو الضريبة على الشركات أو الضريبة على الدخل أتعاباً أو عمولات أو سمسرة أو مكافآت أخرى من الطبيعة نفسها، أو حسومات وتخفيضات ممنوحة بعد الفوترة. ويتعلق التصريح بالمبالغ التي تقصدها المادة عن السنة السابقة. والفعل الذي تستعمله المادة لهذه المبالغ، والكلمة التي تضعها إلى جانب « السنة »، لا يُعادان هنا.'
          ),
          t(
            'Le paragraphe II et le paragraphe III de l’article 151 sont abrogés. Le paragraphe IV ajoute un état détaillé, selon un modèle de l’administration, joint à la déclaration du paragraphe I, pour les entreprises qui versent des rémunérations à des personnes physiques dont le revenu professionnel est déterminé selon le régime de la contribution professionnelle unique ou celui de l’auto-entrepreneur, en contrepartie de prestations de service. Le paragraphe V ajoute un état des produits de location, selon un modèle de l’administration, joint à la même déclaration, pour les personnes chargées d’opérer la retenue prévue à l’article 157-I. Une note de dates d’effet de l’édition 2026 applique les dispositions qu’elle énumère, dont l’article 151-V, aux produits de location alloués à compter du 1er juillet 2026.',
            'Paragraphs II and III of article 151 are repealed. Paragraph IV adds a detailed statement, on an administration form, attached to the return of paragraph I, for enterprises that pay remunerations to natural persons whose professional income is determined under the single professional contribution or the auto-entrepreneur regime, in return for services. Paragraph V adds a statement of rental proceeds, on an administration form, attached to the same return, for the persons required to make the withholding provided for in article 157-I. A date-of-effect note in the 2026 edition applies the provisions it lists, including article 151-V, to rental proceeds allocated from 1 July 2026.',
            'الفقرتان II وIII من المادة 151 منسوختان. وتضيف الفقرة IV كشفاً مفصلاً، وفق نموذج للإدارة، يُرفق بتصريح الفقرة I، للمقاولات التي تدفع مكافآت لأشخاص ذاتيين يُحدد دخلهم المهني وفق نظام المساهمة المهنية الموحدة أو نظام المقاول الذاتي، مقابل خدمات. وتضيف الفقرة V كشفاً لعائدات الكراء، وفق نموذج للإدارة، يُرفق بالتصريح نفسه، للأشخاص المكلفين بإجراء الحجز المنصوص عليه في المادة 157-I. وتطبق حاشية تواريخ السريان في طبعة 2026 الأحكام التي تسردها، ومنها المادة 151-V، على عائدات الكراء الممنوحة ابتداءً من 1 يوليو 2026.'
          )
        ]
      },
      {
        heading:t('Les mentions du formulaire', 'The particulars on the form', 'بيانات المطبوع'),
        paragraphs:[
          t(
            'L’article 151-I dit qu’il est délivré un récépissé et que la déclaration est établie sur ou d’après un imprimé-modèle de l’administration. Pour chacun des bénéficiaires, elle contient : les nom et prénoms ou la raison sociale ; la profession ou la nature de l’activité et l’adresse ; le numéro d’identification à la taxe professionnelle ou l’identification à l’impôt sur les sociétés ou à l’impôt sur le revenu ; le numéro d’inscription à la Caisse nationale de sécurité sociale ; le montant, par catégorie, des sommes allouées au titre des honoraires, des commissions, courtages et autres rémunérations similaires, et des rabais, remises et ristournes accordés après facturation ; le montant, par catégorie, des rémunérations versées, mises à la disposition ou inscrites en compte, soumises à la retenue à la source, ainsi que le montant de l’impôt retenu.',
            'Article 151-I says a receipt is issued and that the return is drawn up on or according to an administration form. For each beneficiary it contains: the surname and given names or the business name; the profession or the nature of the activity and the address; the professional-tax identification number or the corporate-tax or income-tax identification; the registration number with the National Social Security Fund; the amount, by category, of the sums allocated for fees, for commissions, brokerage and other similar payments, and for rebates, discounts and allowances granted after invoicing; the amount, by category, of the remunerations paid, made available or entered in an account, that are subject to withholding, and the amount of tax withheld.',
            'تقول المادة 151-I إن وصلاً يُسلم وإن التصريح يُعد على مطبوع نموذجي للإدارة أو وفقه. ويتضمن بالنسبة إلى كل مستفيد: الاسم والنسب أو الاسم التجاري؛ والمهنة أو طبيعة النشاط والعنوان؛ ورقم التعريف في الرسم المهني أو التعريف في الضريبة على الشركات أو الضريبة على الدخل؛ ورقم التسجيل في الصندوق الوطني للضمان الاجتماعي؛ والمبلغ، حسب الصنف، للمبالغ الممنوحة بعنوان الأتعاب، والعمولات والسمسرة والمكافآت المماثلة، والحسومات والتخفيضات الممنوحة بعد الفوترة؛ والمبلغ، حسب الصنف، للمكافآت المدفوعة أو الموضوعة رهن الإشارة أو المقيدة في حساب، الخاضعة للحجز في المنبع، ومبلغ الضريبة المحجوزة.'
          )
        ]
      },
      {
        heading:t('Le délai est celui de la déclaration accompagnée', 'The deadline is that of the return it accompanies', 'الأجل هو أجل التصريح المرافَق'),
        paragraphs:[
          t(
            'L’article 151-I demande de produire cette déclaration en même temps que les déclarations des articles 20, 82, 85 et 150, et dans les délais que ces articles fixent. Il n’écrit pas une date unique pour toutes les entreprises. L’article 20-I donne aux sociétés, imposables ou exonérées, à l’exception des sociétés non résidentes visées à ses paragraphes II et III, un délai de trois mois après la date de clôture de chaque exercice. Le mot que cet article place à côté d’« exercice » n’est pas repris ici. L’article 20-II donne aux sociétés non résidentes imposées forfaitairement une déclaration de chiffre d’affaires avant le 1er avril de chaque année.',
            'Article 151-I asks for this return to be filed at the same time as the returns of articles 20, 82, 85 and 150, and within the deadlines those articles set. It does not write one date for every enterprise. Article 20-I gives companies, whether taxable or exempt, except the non-resident companies covered by its paragraphs II and III, a period of three months after the closing date of each exercise. The word that article places next to “exercise” is not repeated here. Article 20-II gives non-resident companies taxed on a flat-rate basis a turnover return before 1 April each year.',
            'تطلب المادة 151-I تقديم هذا التصريح في الوقت نفسه مع تصاريح المواد 20 و82 و85 و150، وفي الآجال التي تحددها هذه المواد. وهي لا تكتب تاريخاً واحداً لكل المقاولات. وتعطي المادة 20-I للشركات، الخاضعة أو المعفاة، باستثناء الشركات غير المقيمة المذكورة في فقرتَيها II وIII، أجلاً من ثلاثة أشهر بعد تاريخ اختتام كل سنة. والكلمة التي تضعها هذه المادة إلى جانب « السنة » لا تُعاد هنا. وتعطي المادة 20-II للشركات غير المقيمة المفروضة جزافياً تصريح رقم معاملات قبل 1 أبريل من كل سنة.'
          ),
          t(
            'L’article 82-I, sous réserve de l’article 86, fixe la déclaration du revenu global de l’année précédente avant le 1er mars pour les titulaires de revenus autres que les revenus professionnels, et avant le 1er mai pour les titulaires de revenus professionnels déterminés selon le régime du résultat net réel ou celui du résultat net simplifié. La page des communiqués de la Direction générale des impôts rappelle, pour ces derniers, un dépôt de la déclaration des rémunérations allouées à des tiers avant le 1er mai 2026. L’article 85-I demande la déclaration au plus tard trente jours avant le départ du Maroc. L’article 85-II donne aux ayants droit trois mois après le décès, avec la faculté de demander que la déclaration de la dernière période soit déposée dans le délai de l’article 82. L’article 150-I donne quarante-cinq jours à compter de la cessation, de la cession, de la fusion, de la scission, de la transformation ou de l’apport qu’il énumère.',
            'Article 82-I, subject to article 86, sets the return of the previous year’s total income before 1 March for holders of income other than professional income, and before 1 May for holders of professional income determined under the actual net result or the simplified net result. The press page of the General Tax Directorate reminds the latter of a filing of the return of remunerations allocated to third parties before 1 May 2026. Article 85-I asks for the return no later than thirty days before leaving Morocco. Article 85-II gives the heirs three months after the death, with the option to ask that the return for the last period be filed within the deadline of article 82. Article 150-I gives forty-five days from the cessation, transfer, merger, split, transformation or contribution that it lists.',
            'تحدد المادة 82-I، مع مراعاة المادة 86، تصريح الدخل الإجمالي للسنة السابقة قبل 1 مارس لأصحاب المداخيل غير المهنية، وقبل 1 ماي لأصحاب المداخيل المهنية المحددة وفق نظام النتيجة الصافية الحقيقية أو النتيجة الصافية المبسطة. وتذكر صفحة بلاغات المديرية العامة للضرائب، بالنسبة إلى هؤلاء، إيداع تصريح المكافآت الممنوحة للغير قبل 1 ماي 2026. وتطلب المادة 85-I التصريح في أجل أقصاه ثلاثون يوماً قبل مغادرة المغرب. وتعطي المادة 85-II لذوي الحقوق ثلاثة أشهر بعد الوفاة، مع إمكان طلب إيداع تصريح الفترة الأخيرة في أجل المادة 82. وتعطي المادة 150-I خمسة وأربعين يوماً من التوقف أو التفويت أو الاندماج أو الانقسام أو التحويل أو التقديم الذي تسرده.'
          )
        ]
      },
      {
        heading:t('Le dépôt : imprimé, et le téléservice qui le nomme', 'Filing: the form, and the online service that names it', 'الإيداع: المطبوع، والخدمة التي تسميه'),
        paragraphs:[
          t(
            'L’article 151 lui-même parle d’un imprimé-modèle et d’un récépissé. Il ne nomme pas une plateforme. L’aide en ligne du téléservice SIMPL-IR de la Direction générale des impôts range, dans la rubrique des télédéclarations, « Déclaration des rémunérations versées à des tiers ». La page de l’impôt sur les sociétés du même portail dit que les sociétés souscrivent par voie électronique, dans les trois mois qui suivent la clôture de chaque exercice, la déclaration de leur résultat fiscal. Cette page ne recopie pas ici le mot que le portail place à côté d’« exercice ». Elle ne décrit pas un écran distinct pour les sociétés : la page lue sur l’impôt sur les sociétés ne liste pas ce formulaire parmi des menus.',
            'Article 151 itself speaks of an administration form and a receipt. It does not name a platform. The online help of the General Tax Directorate’s SIMPL-IR service places, among the online returns, “Return of remunerations paid to third parties”. The corporate-tax page of the same portal says that companies file electronically, within three months after the closing of each exercise, the return of their tax result. This page does not repeat here the word the portal places next to “exercise”. It does not describe a separate screen for companies: the corporate-tax page that was read does not list this form among menus.',
            'تتكلم المادة 151 نفسها عن مطبوع نموذجي ووصل. وهي لا تسمي منصة. وتضع المساعدة الإلكترونية لخدمة SIMPL-IR لدى المديرية العامة للضرائب، ضمن التصاريح عن بعد، «تصريح المكافآت المدفوعة للغير». وتقول صفحة الضريبة على الشركات في البوابة نفسها إن الشركات تودع إلكترونياً، خلال ثلاثة أشهر بعد اختتام كل سنة، تصريح نتيجتها الجبائية. وهذه الصفحة لا تعيد هنا الكلمة التي تضعها البوابة إلى جانب « السنة ». وهي لا تصف شاشة مستقلة للشركات: الصفحة المقروءة عن الضريبة على الشركات لا تسرد هذا المطبوع ضمن قوائم.'
          ),
          t(
            'Le versement de la retenue n’est pas la déclaration annuelle. L’article 174-V dit que le montant de la retenue prévue à l’article 157 est versé à l’administration fiscale, par les personnes visées à cet article, avant l’expiration du mois suivant celui au cours duquel la retenue a été opérée, par bordereau-avis selon un modèle de l’administration. La page des échéances du portail rattache ce versement, pour le mois qu’elle affiche, aux articles 171-I et 174-V. Cette page ne transforme pas ce versement mensuel en une seule date annuelle.',
            'Paying the withholding is not the annual return. Article 174-V says the amount of the withholding provided for in article 157 is paid to the tax administration, by the persons referred to in that article, before the end of the month following the month in which the withholding was made, on a payment slip according to an administration form. The deadlines page of the portal links that payment, for the month it displays, to articles 171-I and 174-V. This page does not turn that monthly payment into a single annual date.',
            'وأداء الحجز ليس التصريح السنوي. تقول المادة 174-V إن مبلغ الحجز المنصوص عليه في المادة 157 يُدفع إلى الإدارة الضريبية، من لدن الأشخاص المذكورين في تلك المادة، قبل انصرام الشهر الموالي للشهر الذي أُجري فيه الحجز، بورقة إشعار وفق نموذج للإدارة. وتربط صفحة الآجال في البوابة هذا الدفع، عن الشهر الذي تعرضه، بالمادتين 171-I و174-V. وهذه الصفحة لا تحول هذا الدفع الشهري إلى تاريخ سنوي واحد.'
          )
        ]
      },
      {
        heading:t('Les majorations de l’article 194', 'The surcharges of article 194', 'زيادات المادة 194'),
        paragraphs:[
          t(
            'L’article 194 est intitulé sur les infractions en matière de déclaration des rémunérations allouées à des tiers et des produits de location. Le contribuable encourt une majoration de 5 % si la déclaration de l’article 151 est déposée avec un retard qui ne dépasse pas trente jours, et aussi en cas de déclaration rectificative hors délai qui donne lieu au paiement de droits complémentaires. La majoration est de 15 % si la déclaration est déposée après ce délai de trente jours. Elle est de 20 % en cas de défaut de déclaration, de déclaration incomplète ou de déclaration insuffisante. Les paragraphes II, III et IV de l’article 194 sont abrogés.',
            'Article 194 is headed on breaches concerning the return of remunerations allocated to third parties and of rental proceeds. The taxpayer incurs a surcharge of 5% if the return of article 151 is filed with a delay that does not exceed thirty days, and also where a late corrective return gives rise to payment of additional duties. The surcharge is 15% if the return is filed after that period of thirty days. It is 20% where there is no return, an incomplete return or an insufficient return. Paragraphs II, III and IV of article 194 are repealed.',
            'عنوان المادة 194 هو المخالفات في تصريح المكافآت الممنوحة للغير وعائدات الكراء. ويتحمل الملزم زيادة بنسبة 5% إذا أُودع تصريح المادة 151 بتأخير لا يتجاوز ثلاثين يوماً، وأيضاً عند تصريح تصحيحي خارج الأجل يؤدي إلى دفع واجبات تكميلية. والزيادة 15% إذا أُودع التصريح بعد أجل الثلاثين يوماً. وهي 20% عند عدم التصريح أو تصريح ناقص أو تصريح غير كاف. والفقرات II وIII وIV من المادة 194 منسوخة.'
          ),
          t(
            'Cette majoration est calculée sur le montant de l’impôt retenu à la source sur les rémunérations des articles 15 bis et 45 bis et sur les produits de location de l’article 15 ter, ou sur le montant de l’impôt qui aurait dû être retenu pour les rémunérations ou les produits non passibles de la retenue prévue à l’article 157. Si les renseignements sont incomplets ou si les montants déclarés ou versés sont insuffisants, les majorations sont calculées sur l’impôt retenu, ou sur l’impôt qui aurait dû être retenu, relatif à ces renseignements ou à ces montants. Le montant des majorations ne peut être inférieur à cinq cents dirhams. L’article 200, dans le texte lu, sanctionne les déclarations des articles 79 et 81, sur les traitements, salaires, pensions et rentes. Il n’est pas la sanction de l’article 151.',
            'This surcharge is calculated on the amount of tax withheld on the remunerations of articles 15 bis and 45 bis and on the rental proceeds of article 15 ter, or on the amount of tax that should have been withheld for the remunerations or proceeds that are not subject to the withholding of article 157. If the information is incomplete or the amounts declared or paid are insufficient, the surcharges are calculated on the tax withheld, or on the tax that should have been withheld, relating to that information or those amounts. The amount of the surcharges cannot be less than five hundred dirhams. Article 200, in the text read, sanctions the returns of articles 79 and 81, on wages, salaries, pensions and annuities. It is not the sanction of article 151.',
            'تُحتسب هذه الزيادة على مبلغ الضريبة المحجوزة في المنبع عن مكافآت المادتين 15 مكرر و45 مكرر وعن عائدات كراء المادة 15 مكرر ثالثاً، أو على مبلغ الضريبة التي كان يجب حجزها عن المكافآت أو العائدات غير الخاضعة للحجز المنصوص عليه في المادة 157. وإذا كانت البيانات ناقصة أو كانت المبالغ المصرح بها أو المدفوعة غير كافية، تُحتسب الزيادات على الضريبة المحجوزة، أو على الضريبة التي كان يجب حجزها، المتعلقة بهذه البيانات أو بهذه المبالغ. ولا يمكن أن يقل مبلغ الزيادات عن خمسمائة درهم. والمادة 200، في النص المقروء، تعاقب تصاريح المادتين 79 و81، عن الأجور والمرتبات والمعاشات والإيرادات. وهي ليست جزاء المادة 151.'
          ),
          t(
            'L’article 228-I range le défaut de production, dans les délais, de la déclaration de l’article 151 parmi les cas où le contribuable est invité, par lettre notifiée dans les formes de l’article 219, à déposer ou à compléter sa déclaration dans les trente jours suivant la réception. Le même article vise aussi une déclaration incomplète à laquelle manquent les renseignements nécessaires à l’assiette, au recouvrement ou à la liquidation, et le défaut de versement des retenues de l’article 157. Si ce délai de trente jours passe sans dépôt, sans complément ou sans versement, l’administration informe des bases qu’elle a évaluées, et un second délai de trente jours court à compter de la réception de cette lettre. L’article 230 bis vise les déclarations des articles qu’il énumère, dont l’article 151, lorsqu’il manque des indications prévues par ces articles et que ce manque n’a pas d’incidence sur la base imposable ni sur le montant de l’impôt : une lettre invite à compléter dans les quinze jours de la réception. À défaut, l’administration informe de l’application des sanctions des articles qu’elle cite, parmi lesquels l’article 194. Ces sanctions sont émises par voie de rôle.',
            'Article 228-I places the failure to file, on time, the return of article 151 among the cases where the taxpayer is invited, by a letter notified in the forms of article 219, to file or complete the return within thirty days after receipt. The same article also covers an incomplete return that lacks the information needed for assessment, collection or calculation, and the failure to pay the withholdings of article 157. If that period of thirty days passes without filing, completion or payment, the administration states the bases it has estimated, and a second period of thirty days runs from receipt of that letter. Article 230 bis covers the returns of the articles it lists, including article 151, where particulars required by those articles are missing and the gap does not affect the taxable base or the amount of tax: a letter invites completion within fifteen days of receipt. If that is not done, the administration states that the sanctions of the articles it cites will apply, among them article 194. Those sanctions are issued by roll.',
            'تضع المادة 228-I عدم تقديم تصريح المادة 151 في الآجال ضمن الحالات التي يُدعى فيها الملزم، برسالة مبلغة في أشكال المادة 219، إلى إيداع تصريحه أو إتمامه خلال ثلاثين يوماً بعد التوصل. وتهم المادة نفسها أيضاً تصريحاً ناقصاً تنقصه البيانات اللازمة للوعاء أو التحصيل أو التصفية، وعدم دفع حجوزات المادة 157. وإذا انقضى أجل الثلاثين يوماً دون إيداع أو إتمام أو دفع، تخبر الإدارة بالأسس التي قدرتها، ويسري أجل ثان من ثلاثين يوماً من توصل هذه الرسالة. وتهم المادة 230 مكرر التصاريح التي تسردها، ومنها المادة 151، حين تنقص بيانات تنص عليها هذه المواد ولا يكون للنقص أثر على الأساس المفروض ولا على مبلغ الضريبة: تدعو رسالة إلى الإتمام خلال خمسة عشر يوماً من التوصل. وعند عدم ذلك، تخبر الإدارة بتطبيق الجزاءات التي تذكرها، ومنها المادة 194. وتصدر هذه الجزاءات عن طريق الجدول.'
          )
        ]
      },
      {
        heading:t('Le lien avec la déduction, tel que le texte le écrit', 'The link with deduction, as the text writes it', 'الصلة بالخصم، كما يكتبها النص'),
        paragraphs:[
          t(
            'L’édition 2026 lue n’écrit pas que l’absence de la déclaration de l’article 151, à elle seule, retire la déduction des honoraires. L’article 10 énumère les charges déductibles, dont les autres charges externes engagées ou supportées pour les besoins de l’exploitation et les autres charges d’exploitation. L’article 11-I dit que ne sont pas déductibles du résultat fiscal les amendes, pénalités et majorations de toute nature mises à la charge des entreprises pour des infractions aux textes, notamment en matière d’assiette et de paiement tardif. Les majorations de l’article 194 entrent dans cette phrase. Une exception vise les indemnités de retard de la loi n° 32-10 ; elle ne vise pas l’article 194.',
            'The 2026 edition that was read does not write that the absence of the return of article 151, by itself, removes the deduction of the fees. Article 10 lists the deductible charges, including other external charges incurred or borne for the needs of the business and other operating charges. Article 11-I says that fines, penalties and surcharges of every kind charged to enterprises for breaches of the texts, including those on assessment and late payment, are not deductible from the tax result. The surcharges of article 194 fall within that sentence. An exception covers late-payment indemnities under Law 32-10; it does not cover article 194.',
            'طبعة 2026 المقروءة لا تكتب أن غياب تصريح المادة 151، وحده، يسقط خصم الأتعاب. وتسرد المادة 10 التكاليف القابلة للخصم، ومنها التكاليف الخارجية الأخرى المتحملة لحاجات الاستغلال وتكاليف الاستغلال الأخرى. وتقول المادة 11-I إن الغرامات والذعائر والزيادات من كل نوع المحملة على المقاولات بسبب مخالفات النصوص، ولا سيما في الوعاء والتأخر في الدفع، لا تُخصم من النتيجة الجبائية. وزيادات المادة 194 تدخل في هذه الجملة. واستثناء يهم تعويضات التأخير في القانون رقم 32.10؛ وهو لا يهم المادة 194.'
          ),
          t(
            'L’article 11-II n’admet en déduction, pour les dépenses afférentes aux charges de l’article 10 (I-A, B et E), que dans la limite de cinq mille dirhams par jour et par fournisseur, sans dépasser cinquante mille dirhams par mois et par fournisseur, lorsque le règlement n’est pas justifié par chèque barré non endossable, effet de commerce, moyen magnétique de paiement, virement bancaire, procédé électronique ou compensation, dans les conditions que l’article écrit. Les dotations aux amortissements des immobilisations acquises dans ces conditions ne sont pas déductibles. L’alinéa ne s’applique pas aux transactions sur les animaux vivants et les produits agricoles non transformés, à l’exclusion des transactions entre commerçants. L’article 11-III dit que ne sont pas déductibles les montants des achats, des travaux et des prestations de services non justifiés par une facture régulière ou par une autre pièce probante établie au nom du contribuable et comportant les renseignements de l’article 145.',
            'Article 11-II allows a deduction, for expenses relating to the charges of article 10 (I-A, B and E), only up to five thousand dirhams per day and per supplier, without exceeding fifty thousand dirhams per month and per supplier, where payment is not shown by a crossed non-endorsable cheque, a commercial paper, a magnetic means of payment, a bank transfer, an electronic process or a set-off, on the conditions the article writes. Depreciation of assets acquired on those conditions is not deductible. The paragraph does not apply to transactions in live animals and unprocessed agricultural products, except transactions between traders. Article 11-III says that the amounts of purchases, works and services are not deductible when they are not supported by a regular invoice or by another supporting document drawn up in the taxpayer’s name and containing the particulars of article 145.',
            'لا تقبل المادة 11-II الخصم، بالنسبة إلى النفقات المتعلقة بتكاليف المادة 10 (I-A وB وE)، إلا في حدود خمسة آلاف درهم في اليوم وعن كل مورّد، دون أن تتجاوز خمسين ألف درهم في الشهر وعن كل مورّد، حين لا يُثبت الدفع بشيك مسطر غير قابل للتظهير أو ورقة تجارية أو وسيلة مغناطيسية أو تحويل بنكي أو وسيلة إلكترونية أو مقاصة، بالشروط التي تكتبها المادة. وتخصيصات اهتلاك الأصول المقتناة بهذه الشروط غير قابلة للخصم. ولا تطبق الفقرة على معاملات الحيوانات الحية والمنتجات الفلاحية غير المحولة، باستثناء المعاملات بين التجار. وتقول المادة 11-III إن مبالغ المشتريات والأشغال والخدمات غير المبررة بفاتورة نظامية أو بوثيقة إثبات أخرى محررة باسم الملزم وتتضمن بيانات المادة 145 لا تُخصم.'
          )
        ]
      },
      {
        heading:t('La retenue, seulement dans les cas écrits', 'The withholding, only in the cases written', 'الحجز، في الحالات المكتوبة فقط'),
        paragraphs:[
          t(
            'L’article 15 bis définit les rémunérations allouées à des tiers soumises à la retenue de l’article 4-IV : les honoraires, commissions, courtages et autres rémunérations de même nature, versés, mis à la disposition ou inscrits en compte des personnes morales, ou des personnes physiques dont les revenus sont déterminés selon le régime du résultat net réel ou celui du résultat net simplifié. L’article 19-IV-A fixe à 5 % du montant hors taxe sur la valeur ajoutée le taux de l’impôt sur les sociétés retenu à la source sur ces rémunérations et sur les produits de location de l’article 15 ter, lorsqu’ils sont alloués à des personnes morales soumises à l’impôt sur les sociétés et versés par l’État, les collectivités territoriales, les établissements et entreprises publics et leurs filiales, les établissements de crédit et organismes assimilés, les entreprises d’assurances et de réassurance, et les entreprises dont le chiffre d’affaires hors taxe est égal ou supérieur à deux cents millions de dirhams au titre du dernier exercice clos, sous réserve de l’article 247-XXXXVI.',
            'Article 15 bis defines the remunerations allocated to third parties that are subject to the withholding of article 4-IV: fees, commissions, brokerage and other payments of the same kind, paid, made available or entered in an account of legal persons, or of natural persons whose income is determined under the actual net result or the simplified net result. Article 19-IV-A sets at 5% of the amount excluding value-added tax the corporate-tax withholding rate on those remunerations and on the rental proceeds of article 15 ter, when they are allocated to legal persons subject to corporate tax and paid by the State, local authorities, public establishments and enterprises and their subsidiaries, credit institutions and similar bodies, insurance and reinsurance companies, and enterprises whose turnover excluding tax is at least two hundred million dirhams for the last closed exercise, subject to article 247-XXXXVI.',
            'تعرف المادة 15 مكرر المكافآت الممنوحة للغير الخاضعة لحجز المادة 4-IV: الأتعاب والعمولات والسمسرة والمكافآت الأخرى من الطبيعة نفسها، المدفوعة أو الموضوعة رهن الإشارة أو المقيدة في حساب الأشخاص المعنوية، أو الأشخاص الذاتيين الذين تُحدد مداخيلهم وفق نظام النتيجة الصافية الحقيقية أو النتيجة الصافية المبسطة. وتحدد المادة 19-IV-A في 5% من المبلغ خارج الضريبة على القيمة المضافة سعر حجز الضريبة على الشركات على هذه المكافآت وعلى عائدات كراء المادة 15 مكرر ثالثاً، حين تُمنح لأشخاص معنوية خاضعة للضريبة على الشركات وتدفعها الدولة والجماعات الترابية والمؤسسات والمقاولات العمومية وفروعها ومؤسسات الائتمان والهيئات المماثلة ومقاولات التأمين وإعادة التأمين، والمقاولات التي يساوي رقم معاملاتها خارج الضريبة أو يفوق مائتي مليون درهم عن آخر سنة مختتمة، مع مراعاة المادة 247-XXXXVI.'
          ),
          t(
            'L’article 247-XXXXVI, à titre transitoire et par dérogation aux articles 19-IV-A, 117-V-c et 157-I, applique la retenue, pour les entreprises qu’il vise par le chiffre d’affaires hors taxe du dernier exercice clos : à compter du 1er juillet 2026, à partir de cinq cents millions de dirhams ; à compter du 1er janvier 2027, à partir de trois cent cinquante millions ; à compter du 1er janvier 2028, à partir de deux cents millions. L’article 73-II-B fixe un taux de 10 % et son 8° vise les rémunérations de l’article 15 bis, hors taxe sur la valeur ajoutée, allouées à des personnes soumises à l’impôt sur le revenu selon le régime du résultat net réel ou celui du résultat net simplifié. L’article 157-I désigne qui opère la retenue pour le compte du Trésor, d’abord envers les personnes morales, ensuite envers les personnes physiques. Il ajoute que cette retenue est imputable sur l’impôt sur les sociétés ou sur l’impôt sur le revenu, avec droit à restitution. Cette page ne calcule aucun exemple.',
            'Article 247-XXXXVI, on a transitional basis and by derogation from articles 19-IV-A, 117-V-c and 157-I, applies the withholding, for the enterprises it covers by the turnover excluding tax of the last closed exercise: from 1 July 2026, from five hundred million dirhams; from 1 January 2027, from three hundred and fifty million; from 1 January 2028, from two hundred million. Article 73-II-B sets a rate of 10% and its point 8 covers the remunerations of article 15 bis, excluding value-added tax, allocated to persons subject to income tax under the actual net result or the simplified net result. Article 157-I names who makes the withholding for the Treasury, first towards legal persons, then towards natural persons. It adds that this withholding is creditable against corporate tax or income tax, with a right to a refund. This page calculates no example.',
            'تطبق المادة 247-XXXXVI، بصفة انتقالية وخروجاً على المواد 19-IV-A و117-V-c و157-I، الحجز، بالنسبة إلى المقاولات التي تقصدها برقم المعاملات خارج الضريبة عن آخر سنة مختتمة: ابتداءً من 1 يوليو 2026، من خمسمائة مليون درهم؛ وابتداءً من 1 يناير 2027، من ثلاثمائة وخمسين مليوناً؛ وابتداءً من 1 يناير 2028، من مائتي مليون. وتحدد المادة 73-II-B سعراً بنسبة 10% وتهم نقطتها 8 مكافآت المادة 15 مكرر، خارج الضريبة على القيمة المضافة، الممنوحة لأشخاص خاضعين للضريبة على الدخل وفق نظام النتيجة الصافية الحقيقية أو النتيجة الصافية المبسطة. وتعين المادة 157-I من يجري الحجز لحساب الخزينة، أولاً تجاه الأشخاص المعنوية، ثم تجاه الأشخاص الذاتيين. وتضيف أن هذا الحجز يُخصم من الضريبة على الشركات أو من الضريبة على الدخل، مع حق الاسترداد. وهذه الصفحة لا تحسب أي مثال.'
          )
        ]
      },
      {
        heading:t('Ce que le cabinet ne fait pas', 'What the firm does not do', 'ما لا يفعله المكتب'),
        paragraphs:[
          t(
            'Felexia Conseils peut aider à lire si une somme entre dans l’article 151 et quel délai de l’article 20, 82, 85 ou 150 l’accompagne. Il ne dépose pas la déclaration à la place de l’entreprise. Il ne délivre pas le récépissé. Il ne retient pas l’impôt pour le compte du Trésor. Aucun honoraire n’est indiqué ici. La page [conseil fiscal](conseil-fiscal) cadre un échange. Le [contact](contact) sert à le demander. N’y déposez pas la déclaration elle-même : indiquez l’exercice et la question précise.',
            'Felexia Conseils can help read whether a sum falls within article 151 and which deadline of article 20, 82, 85 or 150 goes with it. It does not file the return in place of the enterprise. It does not issue the receipt. It does not withhold the tax for the Treasury. No fee is stated here. The [tax advisory](conseil-fiscal) page frames a conversation. [Contact](contact) is for requesting it. Do not put the return itself in it: state the exercise and the precise question.',
            'يمكن لـ Felexia Conseils المساعدة على قراءة ما إذا كان مبلغ يدخل في المادة 151 وأي أجل من المواد 20 أو 82 أو 85 أو 150 يرافقه. وهو لا يودع التصريح بدل المقاولة. ولا يسلم الوصل. ولا يحجز الضريبة لحساب الخزينة. ولا تُذكر هنا أي أتعاب. وتؤطر صفحة [الاستشارة الضريبية](conseil-fiscal) حواراً. و[الاتصال](contact) لطلبه. ولا تضعوا فيه التصريح نفسه: اذكروا السنة والسؤال المحدد.'
          )
        ]
      }
    ],
    faqs:[
      {
        q:t('Qui doit déposer la déclaration ?', 'Who must file the return?', 'من يجب أن يودع التصريح؟'),
        a:t('Toute entreprise qui exerce une activité au Maroc, y compris une société non résidente ayant opté pour l’imposition forfaitaire, lorsqu’elle alloue les sommes de l’article 151-I à des contribuables inscrits à la taxe professionnelle, à l’impôt sur les sociétés ou à l’impôt sur le revenu.', 'Every enterprise that carries on an activity in Morocco, including a non-resident company that has opted for flat-rate taxation, when it allocates the sums of article 151-I to taxpayers registered for the professional tax, corporate tax or income tax.', 'كل مقاولة تزاول نشاطاً بالمغرب، بما فيها شركة غير مقيمة اختارت الفرض الجزافي، حين تمنح مبالغ المادة 151-I لملزمين مسجلين في الرسم المهني أو الضريبة على الشركات أو الضريبة على الدخل.')
      },
      {
        q:t('Quel est le délai ?', 'What is the deadline?', 'ما الأجل؟'),
        a:t('Celui de la déclaration des articles 20, 82, 85 ou 150 que l’article 151 accompagne. Pour une société visée à l’article 20-I, ce sont trois mois après la clôture de l’exercice. Pour un revenu professionnel au résultat net réel ou simplifié, l’article 82-I écrit avant le 1er mai. Ce n’est pas une date unique pour tout le monde.', 'The deadline of the return under articles 20, 82, 85 or 150 that article 151 accompanies. For a company covered by article 20-I, that is three months after the closing of the exercise. For professional income under the actual or simplified net result, article 82-I writes before 1 May. That is not one date for everyone.', 'أجل تصريح المواد 20 أو 82 أو 85 أو 150 الذي ترافقه المادة 151. وبالنسبة إلى شركة تدخل في المادة 20-I، هي ثلاثة أشهر بعد اختتام السنة. وبالنسبة إلى دخل مهني في النتيجة الصافية الحقيقية أو المبسطة، تكتب المادة 82-I قبل 1 ماي. وهذا ليس تاريخاً واحداً للجميع.')
      },
      {
        q:t('Que se passe-t-il si la déclaration manque ou arrive en retard ?', 'What happens if the return is missing or late?', 'ماذا يحدث إذا غاب التصريح أو تأخر؟'),
        a:t('L’article 194 écrit 5 % dans les trente jours de retard, 15 % après ces trente jours, et 20 % en cas de défaut, d’incomplet ou d’insuffisant, avec un plancher de cinq cents dirhams. L’article 228 ouvre ensuite la procédure qu’il décrit. L’article 200 vise d’autres déclarations.', 'Article 194 writes 5% within thirty days of delay, 15% after those thirty days, and 20% for a missing, incomplete or insufficient return, with a floor of five hundred dirhams. Article 228 then opens the procedure it describes. Article 200 covers other returns.', 'تكتب المادة 194 نسبة 5% خلال ثلاثين يوماً من التأخير، و15% بعد هذه الثلاثين يوماً، و20% عند الغياب أو النقص أو عدم الكفاية، مع حد أدنى من خمسمائة درهم. ثم تفتح المادة 228 الإجراء الذي تصفه. والمادة 200 تهم تصاريح أخرى.')
      },
      {
        q:t('L’oubli de la déclaration retire-t-il la déduction ?', 'Does forgetting the return remove the deduction?', 'هل يُسقط نسيان التصريح الخصم؟'),
        a:t('Le texte lu ne l’écrit pas ainsi. Il refuse la déduction des amendes et majorations, limite certaines dépenses payées autrement que par les moyens qu’il liste, et refuse les prestations sans facture régulière ou pièce de l’article 145. L’article 11 dit ces trois choses. Il ne dit pas que le seul défaut de l’article 151 retire la déduction.', 'The text read does not write it that way. It refuses the deduction of fines and surcharges, limits certain expenses paid otherwise than by the means it lists, and refuses services without a regular invoice or a document under article 145. Article 11 says those three things. It does not say that the mere absence of the article 151 return removes the deduction.', 'النص المقروء لا يكتبه على هذا النحو. وهو يرفض خصم الغرامات والزيادات، ويحد بعض النفقات المدفوعة بغير الوسائل التي يسردها، ويرفض الخدمات دون فاتورة نظامية أو وثيقة المادة 145. والمادة 11 تقول هذه الأمور الثلاثة. وهي لا تقول إن مجرد غياب تصريح المادة 151 يسقط الخصم.')
      },
      {
        q:t('Le cabinet dépose-t-il la déclaration ?', 'Does the firm file the return?', 'هل يودع المكتب التصريح؟'),
        a:t('Non. Felexia Conseils est un cabinet privé. La déclaration est celle de l’entreprise, sur l’imprimé de l’administration, et le récépissé est celui que l’article 151 mentionne. Le cabinet ne le délivre pas.', 'No. Felexia Conseils is a private firm. The return is the enterprise’s, on the administration form, and the receipt is the one article 151 mentions. The firm does not issue it.', 'لا. فـ Felexia Conseils مكتب خاص. والتصريح هو تصريح المقاولة، على مطبوع الإدارة، والوصل هو الذي تذكره المادة 151. والمكتب لا يسلمه.')
      }
    ],
    links:[
      link('guides/delai-prescription-fiscale-maroc-2026', 'Le délai de prescription fiscale', 'The tax limitation period', 'أجل التقادم الجبائي'),
      link('guides/reclamation-recours-imposition-maroc-2026', 'La réclamation et le recours', 'The claim and the appeal', 'التظلم والطعن'),
      link('conseil-fiscal', 'Conseil fiscal', 'Tax advisory', 'الاستشارة الضريبية'),
      link('contact', 'Demander un échange', 'Request a conversation', 'طلب حوار')
    ],
    sources
  }
];
