// Third batch. Statutory floors that sit in the company laws are named.
// Rates that move with the finance law, the CNSS circulars or a decree are not copied.
const phone = 'Téléphone/WhatsApp : 06 61 40 03 52';

function page(title, seoTitle, description, html, faq) {
  return {title, seoTitle, excerpt: description, metaTitle: title, metaDescription: description, html, faq, modifiedDate: '2026-12-17'};
}

function faqBlock(items) {
  return items.map(item => `<details><summary>${item.question}</summary><p>${item.answer}</p></details>`).join('\n');
}

const cabinet = extra => `<h2 id="cabinet">Ce que le cabinet prépare, et où il s’arrête</h2><p>${extra} Felexia Conseils est un cabinet privé à Marrakech, expérience depuis 2013. Il range les pièces et les questions. Il ne signe pas à la place du gérant, il ne dépose pas à la place de l’administration, et il ne fixe pas un impôt à la place du texte. ${phone}</p><p><a href="/fr/contact/">Écrire au cabinet</a> avec l’activité, la forme déjà choisie ou encore ouverte, et les pièces déjà réunies.</p>`;

const locationFaq = [
  {question: 'L’appartement vide loué à l’année à un enseignant doit-il porter une taxe sur le quittance ?', answer: 'Non, pas par réflexe. Une location nue d’habitation, faite par une personne qui n’en a pas fait son commerce, ne se traite pas comme une prestation. On n’imprime pas une facture de taxe pour faire sérieux. Le bail et la quittance suffisent, et ils disent le loyer nu.'},
  {question: 'Le riad loué à la nuit, avec le ménage et le petit-déjeuner, est-il le même contrat ?', answer: 'Non. L’accueil, le linge et le rythme d’une nuitée rapprochent l’activité d’un hébergement. La facture suit cette qualification. Le mot collé sur l’annonce ne décide pas.'},
  {question: 'Peut-on coller la taxe sur un loyer de bureaux par une phrase dans le bail ?', answer: 'Une phrase ne crée pas l’option. L’option, quand le texte la permet, est un acte déposé avant les travaux et avant les factures. On ne la découvre pas en relisant un virement.'},
  {question: 'Le propriétaire qui vit à Lyon paie-t-il la même ligne que la société locataire ?', answer: 'Non. La retenue qui peut frapper un loyer versé vers l’étranger n’est pas la taxe inscrite sur une facture d’hébergement. Les deux lignes se calculent à part, sur des pièces à part.'}
];

const nantissementFaq = [
  {question: 'La banque peut-elle prendre l’huile, le linge et le stock du riad dans la garantie ?', answer: 'Les marchandises restent dehors. Le code laisse, à défaut de liste, l’enseigne, le nom, le droit au bail et la clientèle. Le matériel, le véhicule ou la marque n’entrent que s’ils sont écrits dans l’acte, un par un.'},
  {question: 'Le gérant peut-il vendre le commerce l’été suivant sans prévenir le créancier ?', answer: 'Non. La garantie suit le commerce. Une cession qui ignore le créancier inscrit se heurte à son droit. On lui parle avant l’annonce, pas après le compromis.'},
  {question: 'Est-ce la même sûreté que l’hypothèque sur les murs ?', answer: 'Non. Les murs, quand ils appartiennent à quelqu’un, se garantissent à part. Ici on garantit le commerce exploité, pas le bâtiment. Un riad en médina a souvent deux propriétaires différents : celui des murs, et celui qui exploite.'},
  {question: 'L’inscription au greffe dure-t-elle toute seule jusqu’au remboursement ?', answer: 'Non. L’inscription a une durée. On note la date du récépissé et on la renouvelle avant l’échéance. Un oubli fait perdre le rang, même si le crédit court encore.'}
];

const participativeFaq = [
  {question: 'La mourabaha veut-elle dire que la camionnette n’a pas de taxe ?', answer: 'Non. La neutralité veut dire que le contrat participatif ne doit pas être puni par rapport à un financement classique du même bien. Elle ne veut pas dire que la facture est blanche. On demande quelle ligne est le véhicule, quelle ligne est la marge de la banque, et quelle taxe est sur chacune.'},
  {question: 'L’ijara est-elle un loyer ordinaire de véhicule ?', answer: 'Pas tout à fait. La société use du véhicule pendant le contrat, et la propriété est prévue à la fin. Le loyer de la période et le transfert final ne sont pas la même ligne, et ils ne se signent pas le même jour.'},
  {question: 'Le gérant peut-il faire passer l’appartement de la palmeraie dans les charges de la SARL ?', answer: 'Non. Un logement acheté pour la famille, même par une banque participative, reste un acte du foyer. La facture de la société ne s’ouvre pas pour l’absorber.'},
  {question: 'Faut-il comparer avec un crédit classique avant de signer ?', answer: 'Oui. On met les deux calendriers côte à côte : prix total connu d’avance, taxe, moment où la société devient propriétaire, et ce qui se passe si une échéance saute. Le mot religieux du contrat ne remplace pas cette comparaison.'}
];

const creationFaq = [
  {question: 'Deux sœurs peuvent-elles s’inscrire comme une seule personne ?', answer: 'Non. Le statut d’une personne seule ne tient pas à deux. Dès qu’il y a deux associées, on regarde une SARL. Une seule personne qui veut séparer la maison du commerce regarde la SARL à associé unique.'},
  {question: 'L’adresse d’un cousin à l’Hivernage peut-elle servir de siège le temps du dépôt ?', answer: 'Pas sans un papier. Le siège est un bail, un local, ou un contrat de domiciliation. Une boîte aux lettres prêtée dans une conversation ne justifie pas l’adresse, et le courrier de l’administration n’y arrive pas pour autant.'},
  {question: 'Un message depuis Lyon suffit-il pour que le cousin signe les statuts ?', answer: 'Non. Le pouvoir se rédige pour des actes nommés, dans la forme que la banque et le greffe acceptent. Une conversation ne désigne pas un gérant, et elle ne tient pas lieu de signature.'},
  {question: 'Le premier salaire du cuisinier peut-il partir avant la caisse sociale ?', answer: 'Le jour où l’on paie quelqu’un, le dossier social s’ouvre. On ne se dit pas qu’on verra le mois suivant. L’affiliation du gérant lui-même est une autre question, qui dépend de sa place dans la société, et elle ne se règle pas en copiant la fiche du cuisinier.'}
];

const lectureFaq = [
  {question: 'Le cabinet peut-il promettre que l’impôt baissera ?', answer: 'Non. Il peut dire quelle règle s’applique au dossier qu’on lui montre, et quelles pièces manquent. Le montant dû se lit dans le texte et dans les chiffres réels, pas dans une promesse d’entretien.'},
  {question: 'Une lettre de l’administration se traite-t-elle comme une question de création ?', answer: 'Non. On note qui signe, quel fait est visé, et quelle date est écrite. Une lettre déjà partie ne se range pas avec les statuts. Si l’affaire est devant un juge, c’est un avocat qui plaide. Le cabinet prépare les pièces, il ne tient pas la barre.'},
  {question: 'Faut-il venir avant les statuts ou après la première amende ?', answer: 'Avant. Le choix entre rester seul, ouvrir une SARL ou rester en personne change l’impôt, la caisse sociale et la banque. Après l’amende, on répond à l’amende. On ne réécrit pas l’année écoulée.'},
  {question: 'Y a-t-il un tarif unique affiché pour une heure ?', answer: 'Non. L’entretien se chiffre quand on a vu l’activité, la forme et les courriers. Un prix copié sur une autre affaire ne décrit pas la vôtre.'}
];

const promoteurFaq = [
  {question: 'Le prix écrit sur le bon de réservation est-il la base de la taxe ?', answer: 'Pas automatiquement. Le code définit la base des ventes faites par un promoteur. Le terrain et le bâti se séparent dans le dossier avant qu’on multiplie. On ne part pas du seul chiffre annoncé en palmeraie.'},
  {question: 'Garder un appartement pour la famille efface-t-il la taxe ?', answer: 'Non. Conserver un lot, au lieu de le vendre, peut être traité comme une livraison à soi-même. On le qualifie avant d’habiter, pas l’année d’après.'},
  {question: 'Écrire « social » sur la plaquette suffit-il pour une exonération ?', answer: 'Non. L’exonération avec droit à déduction suit une convention et des conditions qu’on relit. Le plafond et la surface sont ceux du texte du jour. Un adjectif sur une brochure ne les remplace pas.'},
  {question: 'Couper le terrain de l’oncle en lots, une fois, est-ce le métier de lotisseur ?', answer: 'Vendre une parcelle familiale, une fois, n’est pas équiper des lots pour les céder de façon habituelle. Le lotisseur qui viabilise et vend a une facture à poser avant la première réservation. L’oncle qui cède le champ des parents n’emprunte pas cette facture.'}
];

const transformationFaq = [
  {question: 'La SARL disparaît-elle le jour où l’on devient anonyme ?', answer: 'Non. La personnalité continue. On ne crée pas une seconde société « pour faire propre », et on n’abandonne pas l’ancienne avec ses dettes dans un tiroir. Les identifiants se mettent à jour au greffe et à l’impôt. On n’en ouvre pas un jeu parallèle.'},
  {question: 'Une SARL à associé unique peut-elle devenir anonyme par un cachet ?', answer: 'Non. La société anonyme exige le nombre d’actionnaires que sa loi fixe, cinq au moins dans le texte qu’on applique aujourd’hui, à relire le jour de l’acte. Une personne seule ne se dédouble pas. Les actionnaires manquants doivent exister vraiment, pas comme prête-noms.'},
  {question: 'Le capital peut-il rester à un dirham symbolique ?', answer: 'Non. La loi sur la société anonyme pose un plancher de 300&nbsp;000 dirhams, et de 3&nbsp;000&nbsp;000 dirhams si la société fait appel public à l’épargne. On ne dépasse pas non plus ce que la société a vraiment. Un rapport sur la valeur s’ajoute quand un commissaire à la transformation est exigé.'},
  {question: 'L’impôt de l’année s’efface-t-il parce que la forme change ?', answer: 'Non. La transformation n’est pas une vente déguisée des parts à soi-même, mais elle n’annule pas le résultat de l’exercice. L’enregistrement de l’acte est une question à part. On ne la mélange pas avec l’impôt dû sur le résultat.'}
];

const franchiseFaq = [
  {question: 'Le dossier précontractuel prévu dans un autre pays est-il une formalité d’ici ?', answer: 'Il n’existe pas, ici, de loi qui impose ce dossier sous ce nom. Le recevoir peut éclairer. Il ne remplace pas le contrat signé, la marque déposée, ni la société locale qui embauche.'},
  {question: 'La redevance versée à l’étranger part-elle comme un loyer ?', answer: 'Non. Une redevance qui quitte le pays se lit avec les règles de change et avec la retenue qui peut frapper un paiement vers l’étranger. On ne la passe pas en « loyer du magasin ».'},
  {question: 'L’enseigne peut-elle être le siège, sans local ouvert au public ?', answer: 'Un commerce qui reçoit des clients a un local. Le contrat de domiciliation donne une adresse et un suivi du courrier. Il ne transforme pas une boîte aux lettres en boutique de Guéliz.'},
  {question: 'Qui déclare les salariés, la marque ou la SARL ?', answer: 'La société qui paie. La marque ne cotise pas à la place du franchisé. Le premier salaire ouvre le dossier social, comme pour une société qui n’a pas d’enseigne.'}
];

const fiscaliteFaq = [
  {question: 'La SARL et son gérant remplissent-ils la même déclaration ?', answer: 'Non. La société a son impôt sur le résultat. Le gérant a le sien sur la rémunération qu’on lui verse, et les associés ont le leur le jour où un dividende est décidé. Trois papiers, trois dates.'},
  {question: 'Une activité sans vente taxable doit-elle quand même une taxe sur le chiffre ?', answer: 'Seulement si l’activité entre dans le champ. On qualifie d’abord. On n’ouvre pas une déclaration de taxe parce que la société existe.'},
  {question: 'La domiciliation dispense-t-elle de la taxe professionnelle ?', answer: 'Non. Le siège, même domicilié, est un fait déclaré. La taxe professionnelle et la taxe des services communaux se lisent à part, avec leur propre fait générateur. Le contrat de domiciliation ne les éteint pas.'},
  {question: 'Le fondateur qui déclare des revenus dans le pays où il vit peut-il ignorer l’impôt d’ici ?', answer: 'Non. La société est imposée ici sur son résultat. Le dossier personnel à l’étranger ne se substitue pas au dossier de la société. On les garde tous les deux, on ne les additionne pas sur une seule feuille.'}
];

const charteFaq = [
  {question: 'Un riad de neuf chambres reçoit-il une prime parce qu’on parle d’investissement ?', answer: 'Non. La charte décrit des familles d’appui. Les montants et les seuils sont dans les textes d’application et, le cas échéant, dans une convention. Un petit hébergement n’est pas un projet stratégique parce que le mot plaît.'},
  {question: 'La convention avec l’État remplace-t-elle les statuts ?', answer: 'Non. Les statuts créent la société. La convention, si elle est signée, fixe un cahier des charges et un suivi. Manquer les emplois promis ne se répare pas avec un nouveau logo.'},
  {question: 'Un investisseur qui vit à l’étranger saute-t-il le greffe grâce à la charte ?', answer: 'Non. La charte reçoit le projet, qu’il soit porté par une personne d’ici ou par une personne de l’extérieur. La société, elle, s’immatricule, prend son identifiant fiscal, et ouvre sa banque. Rien de cela n’est sauté.'},
  {question: 'Le régime de Casablanca Finance City est-il la même porte ?', answer: 'Non. C’est un autre cadre, avec ses propres conditions. On ne le demande pas en remplissant le formulaire d’un projet industriel de la région.'}
];

export const rewrittenBatch3 = {
  'location-immobiliere-regime-de-tva': page(
    'Trois loyers à Marrakech, trois réponses de taxe',
    'Loyers et taxe à Marrakech | Felexia Conseils',
    'Appartement nu, riad à la nuit, bureau loué à sa propre SARL : la facture ne se copie pas d’un contrat à l’autre.',
    `<p>Une famille de l’Hivernage signe trois papiers le même mois. La sœur loue à l’année un appartement vide de Guéliz à un enseignant. Le frère ouvre un riad de la médina à la nuit, avec le ménage et le petit-déjeuner. Leur SARL prend un bureau à Sidi Ghanem. Les trois encaissent un « loyer ». La taxe ne pose pas la même question.</p>
<h2 id="nu">Le logement vide, loué à l’année</h2>
<p>L’appartement de Guéliz est nu. La propriétaire n’en a pas fait un commerce. Elle n’accueille personne, elle ne change pas les draps, elle ne tient pas une caisse le soir. Cette location-là ne se traite pas comme une prestation. La quittance dit le montant et la période. On n’y ajoute pas une taxe pour que le papier « ressemble à une facture d’hôtel ».</p>
<p>Le jour où la même personne multiplie les logements, les meuble, et en fait son activité, la qualification se repose. Ce n’est plus le bail de la sœur.</p>
<h2 id="nuit">La nuitée avec le ménage</h2>
<p>Le riad, lui, vend une nuit, un lit fait, parfois un plateau le matin. C’est un hébergement. La facture suit cette activité, pas l’annonce collée sur la porte. Le guide sur la <a href="/fr/guides/quelle-fiscalite-des-hotels/">fiscalité d’un hébergement</a> reprend ce qui se sépare encore : la taxe de la facture, et les taxes locales qui ne sont pas cette taxe. Aucun taux n’est recopié ici : ceux qui bougent avec la loi de finances se vérifient le mois de la facture.</p>
<p>Dès qu’une femme de chambre ou un réceptionniste est payé, la <a href="/fr/guides/declaration-cnss-maroc/">déclaration sociale</a> s’ouvre. Elle ne se cache pas dans la taxe du séjour.</p>
<h2 id="bureau">Le bureau de la société, et l’adresse domiciliée</h2>
<p>Le bureau de Sidi Ghanem est un <a href="/fr/guides/bail-commercial-maroc/">bail</a>. La SARL y travaille. Savoir si le bailleur facture une taxe, et si la société peut la déduire, dépend de la situation du bailleur et de l’activité réelle, pas d’une ligne ajoutée la veille du virement.</p>
<p>Une <a href="/fr/guides/domiciliation-marrakech/">domiciliation à Marrakech</a> n’est pas ce bail. C’est une mise à disposition d’adresse et un suivi du courrier. On ne colle pas dessus le régime d’un loyer de bureaux, et on ne fait pas l’inverse. Le <a href="/fr/domiciliation/">contrat de domiciliation</a> se lit avant de choisir l’adresse des statuts.</p>
<h2 id="option">L’option ne tient pas dans une phrase</h2>
<p>Certains bailleurs peuvent demander à entrer dans le champ pour des opérations que le texte permet. L’option est un dépôt, daté, avant les travaux et avant les factures. Une phrase dans le bail, ou un pourcentage tapé par habitude, ne la crée pas. Si la condition tombe, la taxe ne s’efface pas toute seule : on reprend les factures déjà émises.</p>
<p>Les travaux payés par le bailleur ne s’imputent que si la taxe était déductible sur cette location. Déduire la cuisine du riad sur le bail nu de Guéliz mélange deux dossiers.</p>
<h2 id="lyon">Le propriétaire qui vit ailleurs</h2>
<p>Le frère qui encaisse depuis Lyon n’est pas dans la même ligne que la société locataire. Une retenue peut frapper un loyer versé vers l’étranger. Elle n’est pas la taxe d’une facture d’hébergement. On tient deux calculs, deux pièces. Le <a href="/fr/guides/mre-etranger/">cadre d’une activité suivie depuis l’étranger</a> rappelle déjà que la loi applicable reste celle d’ici.</p>
<p>La page sur <a href="/fr/guides/tva-sur-les-operations-immobilieres-au-maroc/">trois opérations immobilières</a> distingue la vente, la location et l’hébergement. Celle-ci ne reprend que les loyers.</p>
<h2 id="questions">Questions de bailleurs</h2>
${faqBlock(locationFaq)}
${cabinet('Apportez les trois contrats, pas une annonce. Le cabinet dit quelle facture a lieu d’être. Il ne choisit pas un taux à votre place.')}`,
    locationFaq
  ),

  'nantissement-fonds-commerce-maroc': page(
    'Mettre le commerce en garantie sans vider la réserve',
    'Garantir un fonds à Marrakech | Felexia Conseils',
    'Ce que la banque peut prendre sur un riad ou une boutique, ce qui reste dans la réserve, et la date à noter au greffe.',
    `<p>Une SARL qui tient une maison d’hôtes à la médina demande une ligne à la banque. La banque veut « le fonds ». Le gérant entend qu’on va lui prendre les draps, l’huile et la caisse du matin. Le code ne dit pas cela. Il distingue ce qui est garanti par défaut, ce qui ne l’est que si on l’écrit, et ce qui reste dehors.</p>
<h2 id="panier">Le panier, à défaut de liste</h2>
<p>Si l’acte ne dresse pas une liste précise, la garantie porte sur l’enseigne, le nom, le droit au bail et la clientèle. Le <a href="/fr/guides/fonds-commerce-maroc/">détail de ce qui compose le commerce</a> aide à ne pas signer une page blanche. Le <a href="/fr/guides/bail-commercial-maroc/">bail</a> est souvent la pièce que la banque regarde en premier : sans droit au local, la clientèle du riad ne se déplace pas.</p>
<p>Le véhicule de navette, le four, la marque déposée n’entrent que s’ils sont nommés. Une formule « et généralement tout ce qui sert » ne nomme rien. On fait une liste, ou on n’en fait pas.</p>
<h2 id="reserve">La réserve reste la réserve</h2>
<p>Les marchandises ne font pas partie de cette garantie. L’huile, le linge destiné à la revente, le stock du matin restent dans le commerce. Les mélanger à l’acte, ou les sortir du local « pour mettre la banque à l’abri », brouille le dossier le jour où quelqu’un veut réaliser la sûreté.</p>
<p>Les murs, eux, sont une autre affaire. Beaucoup de maisons de la médina appartiennent à une personne, et l’exploitation à une autre. Garantir le commerce n’hypothèque pas les murs. Garantir les murs, si on en est propriétaire, est un acte distinct.</p>
<h2 id="greffe">L’acte, puis le greffe, puis une date</h2>
<p>L’acte est écrit. Ensuite on l’inscrit au greffe du tribunal de commerce du lieu où le commerce est exploité. Pour une maison de la médina, c’est Marrakech, pas la ville où le gérant passe l’hiver. Le rang entre créanciers suit la date de cette inscription, pas la date de la poignée de main.</p>
<p>L’inscription a une durée. On photographie le récépissé, on note l’échéance, on renouvelle avant. Oublier le renouvellement pendant que le crédit court, c’est perdre le rang. Le cabinet peut préparer la liste et le calendrier. Il n’inscrit pas à la place du greffe.</p>
<h2 id="vendre">On peut continuer, on ne peut pas disparaître</h2>
<p>Le gérant garde l’exploitation. Il reçoit les clients, il paie le personnel, il fait la <a href="/fr/guides/declaration-cnss-maroc/">déclaration sociale</a> si quelqu’un est salarié. La garantie n’est pas une mise sous tutelle du quotidien.</p>
<p>Elle empêche, en revanche, de céder le commerce comme si de rien n’était. L’acheteur sérieux demande l’état des inscriptions. Le créancier a son mot. Une vente cachée, ou un dessous-de-table sur le pas de la porte, se retourne contre les deux parties le jour de la réalisation.</p>
<p>La réalisation elle-même n’est pas un message de la banque qui « prend les clés ». Elle suit la voie que le code ouvre, vente ou attribution, devant le juge quand le texte l’exige. On ne brade pas le riad sur un groupe de discussion.</p>
<h2 id="questions">Questions de gérants et de banquiers</h2>
${faqBlock(nantissementFaq)}
${cabinet('Apportez le projet d’acte et le bail, pas seulement le terme sheet de la banque. Le cabinet dit ce qui est dans le panier. Il ne négocie pas le crédit à votre place.')}`,
    nantissementFaq
  ),

  'tva-finance-participative-maroc': page(
    'La camionnette de la SARL achetée sans crédit classique',
    'Mourabaha, ijara et taxe | Felexia Conseils',
    'Mourabaha et ijara pour un véhicule ou un local à Marrakech : ce que la neutralité fiscale change, et ce qu’elle ne blanchit pas.',
    `<p>Une SARL de Sidi Ghanem doit une camionnette pour livrer des ateliers de la zone. La banque propose une mourabaha plutôt qu’un crédit classique. Le gérant entend « pas d’intérêt, donc pas de taxe ». Les deux phrases ne vont pas ensemble. La finance participative a son contrat. La taxe a le sien. La neutralité veut dire qu’on ne punit pas le contrat participatif par rapport au financement classique du même bien. Elle ne veut pas dire que la facture est vide.</p>
<h2 id="mourabaha">La banque achète, puis elle vend</h2>
<p>Dans une mourabaha, la banque achète la camionnette, puis elle la vend à la société à un prix connu dès le départ, payable dans le temps. Ce n’est pas un loyer, et ce n’est pas un découvert. On demande, avant de signer, trois lignes séparées : le prix du véhicule, la marge de la banque, et la taxe qui s’attache à chacune si le texte l’y met.</p>
<p>On pose le calendrier d’un crédit classique à côté, pour le même véhicule, le même apport, la même durée. On compare le coût total, le moment où la société devient propriétaire, et ce qui se passe si une échéance est manquée. Le choix se fait là. Il ne se fait pas sur une rumeur de facture blanche.</p>
<h2 id="ijara">User maintenant, devenir propriétaire à la fin</h2>
<p>L’ijara qui s’achève par un transfert est un autre calendrier. La société use du bien. La propriété est prévue au terme. Le versement de la période et l’acte de transfert final ne se comptent pas comme une seule ligne, et ils ne se déclarent pas le même mois sans avoir lu le contrat.</p>
<p>Un local pris ainsi pour y installer la société n’est pas non plus un <a href="/fr/guides/bail-commercial-maroc/">bail commercial</a> ordinaire, ni une <a href="/fr/guides/domiciliation-marrakech/">domiciliation</a>. On nomme le contrat tel qu’il est signé. On ne le rebaptise pas pour le faire entrer dans une case déjà connue.</p>
<h2 id="foyer">La maison du gérant n’est pas une charge de la société</h2>
<p>Le même réseau bancaire propose souvent une mourabaha pour l’appartement de la palmeraie. Cet appartement est le foyer. Il ne devient pas une facture de la SARL parce que le gérant est pressé, ni parce que la marge « ressemble » à un loyer professionnel. Mélanger les deux dossiers est le genre de pièce qu’un contrôle reprend en premier.</p>
<p>Si la société, elle, fait construire pour revendre, on quitte cette page. La question est alors celle du <a href="/fr/guides/tva-promoteurs-immobiliers-lotisseurs-maroc/">promoteur ou du lotisseur</a>, pas celle du véhicule de livraison.</p>
<h2 id="neutralite">Ce que la neutralité ne raccourcit pas</h2>
<p>La société reste une société. Elle a son identifiant, ses déclarations, et sa <a href="/fr/guides/declaration-cnss-maroc/">caisse sociale</a> dès qu’elle paie quelqu’un. Le contrat de financement ne dispense d’aucune de ces lignes. Un investisseur qui vit à l’étranger et qui veut financer l’apport depuis son pays de résidence prépare en plus la trace des fonds, avec le <a href="/fr/guides/compte-bancaire-mre/">compte professionnel</a>. La banque participative ne remplace pas cette trace.</p>
<p>Les taux qui bougent ne sont pas recopiés ici. On lit le contrat et le texte du mois de la facture. Le guide du <a href="/fr/guides/calcul-de-limpot-sur-les-societes/">calcul de l’impôt de la société</a> est un autre sujet : la marge payée à la banque n’est pas, à elle seule, cet impôt.</p>
<h2 id="questions">Questions avant de signer avec la banque</h2>
${faqBlock(participativeFaq)}
${cabinet('Apportez le projet de contrat et la facture pro forma du véhicule. Le cabinet sépare les lignes. Il ne choisit pas la banque et il ne signe pas le financement.')}`,
    participativeFaq
  ),

  'creation-entreprise-maroc': page(
    'Ouvrir la société à Marrakech : l’ordre des papiers',
    'Ouvrir une société à Marrakech | Felexia Conseils',
    'Activité, forme, siège, banque, premier salaire : l’ordre dans lequel un dossier tient, pour une SARL, une SARL à associé unique, ou une personne seule.',
    `<p>Deux sœurs veulent une maison d’hôtes à la palmeraie. L’une vit à Marrakech, l’autre à Lyon. Un cousin propose « on met l’adresse de l’appartement, on verra la forme après, et le cuisinier commence samedi ». Le dossier casse dans cet ordre-là. On le reprend à l’envers : l’activité d’abord, la forme ensuite, le siège qui existe vraiment, la banque, et seulement alors le premier salaire.</p>
<h2 id="forme">La forme suit l’activité, pas une mode</h2>
<p>On écrit l’activité en une phrase : qui reçoit, qui paie, qui possède les murs, qui embauche. Deux associées ne tiennent pas dans le statut d’une personne seule. Une personne qui veut que la maison familiale ne réponde pas des dettes du commerce regarde la <a href="/fr/guides/choisir-sarl-ou-sarl-au/">SARL ou la SARL à associé unique</a>. Le guide <a href="/fr/guides/creer-une-sarl-maroc/">SARL, pour un dossier réel</a> reprend les statuts. Le <a href="/fr/guides/auto-entrepreneur/">statut d’une personne immatriculée seule</a> reste utile quand il n’y a qu’une personne, une activité permise, et un volume qui tient dans le plafond du jour. Ce plafond se vérifie à l’inscription. Il n’est pas recopié ici.</p>
<p>Choisir la forme pour « payer moins » sans avoir l’activité est l’erreur qui coûte le plus. L’impôt vient après. La page <a href="/fr/guides/fiscalite-au-maroc/">première année fiscale</a> dit quelles déclarations apparaissent. Elle ne choisit pas la forme.</p>
<h2 id="nom">Le nom, les signatures, la personne absente</h2>
<p>Le nom se réserve avant d’imprimer les statuts. On ne grave pas l’enseigne tant que la disponibilité n’est pas là. Les statuts disent qui apporte quoi, qui engage la société, et ce qui se passe si l’une des sœurs veut sortir. Un <a href="/fr/guides/pacte-associes-maroc/">pacte</a> se signe avec les statuts, pas au premier désaccord.</p>
<p>La sœur qui vit à Lyon ne « signe par message ». Le <a href="/fr/guides/mre-etranger/">cadre pour créer depuis l’étranger</a> et le <a href="/fr/guides/compte-bancaire-mre/">compte professionnel d’un non-résident</a> disent ce que la banque peut encore exiger en présence. Un pouvoir se rédige pour des actes listés. Il ne désigne pas un gérant de fait.</p>
<h2 id="siege">L’adresse qui reçoit le courrier</h2>
<p>Le siège est un local, un bail, ou un <a href="/fr/domiciliation/">contrat de domiciliation</a>. L’appartement du cousin, prêté le temps du dépôt, ne l’est pas. La <a href="/fr/guides/domiciliation-marrakech/">domiciliation à Marrakech</a> précise qui ouvre le courrier et sous quel délai le gérant le lit. Une administration qui écrit au siège n’attend pas que quelqu’un « passe dans le quartier ».</p>
<p>Le <a href="/fr/creation-entreprise/">cadrage de la création</a> sert à poser ces trois points avant le certificat de nom. Le cabinet prépare le dossier. Il ne se substitue pas au greffe.</p>
<h2 id="numeros">Les numéros, dans un seul jeu</h2>
<p>Après les statuts viennent l’immatriculation au <a href="/fr/guides/registre-de-commerce-maroc/">greffe</a>, l’<a href="/fr/guides/identifiant-fiscal-au-maroc/">identifiant fiscal</a>, puis l’identifiant commun. On ne collectionne pas les récépissés dans trois pochettes sans les relier. Un investisseur pressé ouvre parfois « une seconde société pour débloquer la banque ». Il se retrouve avec deux jeux de numéros et aucune activité claire. On finit un dossier avant d’en ouvrir un autre.</p>
<p>Les droits et les frais du greffe se lisent le jour du dépôt. Ils ne sont pas figés sur cette page.</p>
<h2 id="salaire">Le samedi du cuisinier</h2>
<p>Le premier salaire ouvre la <a href="/fr/guides/declaration-cnss-maroc/">déclaration à la caisse sociale</a>. On ne fait pas travailler quelqu’un « à l’essai amical » pendant un mois sans papier. Les <a href="/fr/guides/cotisations-cnss-maroc-2026/">cotisations</a> sont celles du barème du mois de paie, pas un pourcentage retenu de mémoire. L’affiliation du gérant n’est pas celle du cuisinier : elle dépend de sa place dans la société. On la pose comme une question, on ne la copie pas.</p>
<h2 id="questions">Questions de la semaine d’ouverture</h2>
${faqBlock(creationFaq)}
${cabinet('Dites l’activité en une phrase, le nombre de personnes, et qui vit à l’étranger. Le cabinet ordonne les papiers. Il ne dépose pas à la place du greffe ni de la caisse sociale.')}`,
    creationFaq
  ),

  'consultant-fiscal': page(
    'Ce qu’on apporte à une lecture fiscale, et ce qu’on laisse à la porte',
    'Lecture fiscale à Marrakech | Felexia Conseils',
    'Statuts, lettre de l’administration, dividende ou loyer : ce qu’un entretien au cabinet éclaire, et ce qu’il ne promet pas.',
    `<p>Un fondateur arrive avec une boîte à chaussures : un projet de statuts, une quittance de loyer, une lettre qu’il n’a pas ouverte, et le mot « optimisation ». L’heure ne commence pas par ce mot. Elle commence par ce que la boîte contient. Felexia Conseils lit un dossier. Il ne vend pas une baisse d’impôt, et il ne plaide pas.</p>
<h2 id="trois-portes">Trois portes qu’on cesse de confondre</h2>
<p>Le cabinet est une porte privée. Il dit quelle règle colle à l’activité, quelles pièces manquent, et quelle date est écrite sur un courrier. L’administration est une autre porte : c’est elle qui impose, qui contrôle, qui encaisse. L’avocat est une troisième, le jour où une affaire est devant un juge. Arriver au cabinet avec une assignation en demandant « d’arranger » mélange les trois.</p>
<p>La <a href="/fr/conseil-fiscal/">lecture fiscale</a> se commande pour un dossier nommé. Le <a href="/fr/legal-advisory/">cadrage juridique</a> se commande quand la question est la forme, le pacte ou la transformation, pas le chiffre de l’impôt.</p>
<h2 id="quand">Quatre moments où l’entretien sert</h2>
<ul>
<li>Avant les statuts. Rester une personne seule, ouvrir une <a href="/fr/guides/choisir-sarl-ou-sarl-au/">SARL ou une SARL à associé unique</a>, ou garder un statut étroit : l’impôt, la caisse sociale et la banque ne suivent pas le même chemin. Le <a href="/fr/creation-entreprise/">cadrage de la création</a> vient avec cette question, pas après.</li>
<li>Avant un dividende ou une rémunération du gérant. La société et la personne ne déclarent pas la même chose. Le <a href="/fr/guides/calcul-de-limpot-sur-les-societes/">calcul de l’impôt de la société</a> ne dit pas ce que le gérant met sur sa propre déclaration.</li>
<li>Avant de signer un loyer, une mourabaha ou un contrat d’enseigne. La qualification se fait sur le contrat, pas sur le surnom.</li>
<li>Le jour d’une lettre. On note l’auteur, le fait, la date. On ne répond pas par un message d’humeur.</li>
</ul>
<h2 id="pas">Ce que l’entretien ne fait pas</h2>
<p>Il ne signe pas la déclaration à la place du contribuable. Il ne garantit pas l’issue d’un contrôle. Il ne récrit pas une année déjà déposée. Il ne donne pas un pourcentage « de marché » pour une heure : le prix se dit quand l’activité, la forme et les courriers ont été vus.</p>
<p>Un investisseur qui vit à l’étranger ajoute une question de résidence et de trace des fonds. Ce n’est pas une quatrième porte magique. Le <a href="/fr/guides/mre-etranger/">cadre depuis l’étranger</a> et le <a href="/fr/investir-au-maroc/">cadrage investissement</a> disent ce qui se prépare ici malgré la distance.</p>
<h2 id="apporter">Ce qu’on met dans la boîte, pour de bon</h2>
<ul>
<li>L’activité en une phrase, et la ville.</li>
<li>La forme déjà choisie, ou le fait qu’elle ne l’est pas.</li>
<li>Les statuts, le bail ou le contrat de <a href="/fr/domiciliation/">domiciliation</a>, s’ils existent.</li>
<li>Les lettres non ouvertes, avec l’enveloppe.</li>
<li>Le dernier exercice, s’il y en a un, et la liste des personnes payées.</li>
</ul>
<p>On laisse les originaux chez soi pour le premier message. On apporte des copies. Le cabinet dit ce qu’il peut lire, et ce qui relève de l’administration ou de l’avocat.</p>
<h2 id="questions">Questions avant de prendre l’entretien</h2>
${faqBlock(lectureFaq)}
${cabinet('Décrivez la boîte en cinq lignes. Le cabinet dit si l’entretien est une lecture fiscale, un cadrage de création, ou une orientation vers un avocat.')}`,
    lectureFaq
  ),

  'tva-promoteurs-immobiliers-lotisseurs-maroc': page(
    'Vendre des appartements ou des lots : la taxe ne naît pas le même jour',
    'Promoteur, lotisseur, taxe | Felexia Conseils',
    'Un immeuble en palmeraie et un découpage de terrain sur la route d’Ourika ne posent pas la question fiscale au même moment.',
    `<p>Un promoteur construit un petit immeuble en palmeraie. Son cousin, sur la route d’Ourika, parle de « lotir le terrain de l’oncle ». Les deux disent qu’ils vendent du foncier. L’un vend des logements qu’il a fait construire, de façon habituelle. L’autre n’a pas encore dit s’il viabilise pour céder, ou s’il cède une parcelle familiale une fois. La facture ne se photocopie pas de l’un à l’autre.</p>
<h2 id="promoteur">Le promoteur : la base n’est pas l’affiche</h2>
<p>Quand la société a pour activité de construire et de vendre, la taxe suit ces ventes. Le code définit la base. Le prix écrit sur le bon de réservation n’est pas, à lui seul, cette base. Le terrain et le bâti se séparent dans le dossier avant le calcul. On garde l’acte d’achat du sol, les marchés de travaux, et les compromis, dans une même chemise.</p>
<p>Les taux bougent. Ils ne sont pas recopiés ici. On les relit le mois de la vente, pas sur une plaquette de l’année précédente. La page des <a href="/fr/guides/tva-sur-les-operations-immobilieres-au-maroc/">trois opérations immobilières</a> pose le décor. Celle-ci s’arrête au métier de celui qui vend ce qu’il a produit.</p>
<h2 id="garder">Garder un lot pour la famille</h2>
<p>Le promoteur qui se réserve le dernier étage ne « sort » pas ce lot de la question. Le conserver, au lieu de le vendre, peut être une <a href="/fr/guides/livraison-a-soi-meme-tva/">livraison à soi-même</a>. On la qualifie avant d’emménager. Découvrir la question au moment de la déclaration de l’année suivante, c’est déjà un dossier en retard.</p>
<p>Si la société fait à la fois de la vente et de la location nue, les deux activités ne partagent pas une seule facture. Le guide des <a href="/fr/guides/location-immobiliere-regime-de-tva/">loyers</a> ne se substitue pas à celui des ventes.</p>
<h2 id="social">Le mot « social » n’est pas la convention</h2>
<p>Une exonération avec droit à déduction existe pour des logements qui remplissent des conditions et, selon le cas, une convention. Le plafond de prix et la surface sont ceux du texte du jour. Les écrire de mémoire, ou les prendre sur une brochure, fait vendre un logement « social » qui ne l’est pas. On relit la convention avant le premier compromis. On ne l’annonce pas dans la pub pour voir.</p>
<h2 id="lots">Le cousin et les lots</h2>
<p>Vendre une fois la parcelle des parents n’est pas le métier de lotisseur. Équiper des lots, les viabiliser, les proposer de façon habituelle, l’est. Dans ce second cas, la facture se prépare avant la première réservation, pas chez le notaire le dernier jour. Le sol nu et les travaux de viabilisation ne se présentent pas comme un seul prix « terrain ».</p>
<p>La société qui lotit a aussi un siège, un identifiant, et, dès le premier salaire de gardien ou de commercial, une <a href="/fr/guides/declaration-cnss-maroc/">déclaration sociale</a>. Le métier immobilier ne dispense d’aucune de ces lignes. Une <a href="/fr/guides/domiciliation-marrakech/">domiciliation</a> peut servir d’adresse si l’activité le permet. Elle ne remplace pas la réalité du chantier.</p>
<h2 id="questions">Questions de chantier</h2>
${faqBlock(promoteurFaq)}
${cabinet('Apportez le compromis type, l’acte du sol et, s’il existe, le projet de convention. Le cabinet qualifie la vente. Il ne fixe ni le prix, ni le taux.')}`,
    promoteurFaq
  ),

  'transformation-sarl-en-sa': page(
    'Passer de la SARL à la société anonyme sans ouvrir une deuxième société',
    'Passer de la SARL à la SA | Felexia Conseils',
    'Cinq actionnaires, un capital plancher, la personnalité qui continue : ce qu’un fund et trois associés à Guéliz doivent avoir avant l’acte.',
    `<p>Trois associés tiennent une SARL à Guéliz. Un fonds leur demande « une anonyme, avec un conseil, et des actions qui circulent ». L’un d’eux propose de créer une société nouvelle et d’abandonner l’ancienne. C’est souvent pire. La transformation, quand elle est faite dans les règles, continue la même personne juridique. Elle ne lave pas le passé, et elle ne se fait pas avec un cachet.</p>
<h2 id="pourquoi">Pourquoi le fonds le demande, et pourquoi ce n’est pas toujours la réponse</h2>
<p>La société anonyme sert quand on veut un conseil distinct, des actions, et des cessions plus lisibles pour un entrant. Si le besoin réel est seulement d’accueillir un quatrième associé et de écrire qui sort dans trois ans, la SARL et un <a href="/fr/guides/pacte-associes-maroc/">pacte</a> suffisent souvent. On n’emprunte pas une forme plus lourde pour le plaisir du sigle. Le <a href="/fr/guides/gerant-dune-sarl-au-maroc/">rôle du gérant</a> se relit avant de le remplacer par un conseil dont personne ne tiendra les réunions.</p>
<h2 id="conditions">Le nombre, le capital, la valeur réelle</h2>
<p>La <a href="/fr/guides/societe-anonyme-au-maroc/">société anonyme</a> se constitue, dans la loi qui la régit, entre cinq actionnaires au moins. On relit ce plancher le jour de l’acte. Une SARL à associé unique n’a qu’une personne : elle ne devient pas anonyme toute seule. Les actionnaires manquants doivent être réels. Un prête-nom signé dans un café n’est pas un actionnaire.</p>
<p>La même loi pose un capital d’au moins 300&nbsp;000 dirhams, et d’au moins 3&nbsp;000&nbsp;000 dirhams si la société fait appel public à l’épargne. On ne vote pas un capital supérieur à ce que la société a. Quand un commissaire à la transformation est exigé, son rapport sur la valeur fait partie du dossier. On ne le remplace pas par une estimation envoyée la veille.</p>
<h2 id="continuite">Les numéros restent, ils se mettent à jour</h2>
<p>La personnalité continue. L’<a href="/fr/guides/identifiant-fiscal-au-maroc/">identifiant fiscal</a> et l’immatriculation se mettent à jour. On n’ouvre pas un second jeu « en attendant que le premier soit soldé ». Les contrats en cours, le bail, les salariés, la <a href="/fr/guides/declaration-cnss-maroc/">caisse sociale</a> suivent la même société. Prévenir la banque fait partie de l’acte : une procuration signée au nom de l’ancienne forme peut être refusée le lundi suivant.</p>
<p>Le gérant qui vit à l’étranger ne fait pas faire la transformation par une conversation. Les pouvoirs et les présences sont ceux que le greffe et la banque demandent. Le <a href="/fr/guides/mre-etranger/">cadre depuis l’étranger</a> ne disparaît pas parce que la forme change.</p>
<h2 id="impot">L’impôt de l’année ne s’efface pas</h2>
<p>La transformation n’est pas une cession des parts à soi-même. Elle n’annule pas non plus le résultat de l’exercice. L’<a href="/fr/guides/calcul-de-limpot-sur-les-societes/">impôt de la société</a> se calcule sur ce résultat. L’enregistrement de l’acte est une formalité à part : on en lit le régime le jour de la signature, on ne le déduit pas d’un souvenir. Une <a href="/fr/guides/domiciliation-marrakech/">domiciliation</a> déjà en place continue si le contrat le permet. Changer de forme n’est pas une occasion de laisser le courrier sans destinataire.</p>
<h2 id="questions">Questions avant l’assemblée</h2>
${faqBlock(transformationFaq)}
${cabinet('Dites le nombre réel d’associés, le capital déjà là, et ce que le fonds demande par écrit. Le cabinet prépare la liste des actes. Il ne tient pas l’assemblée à votre place.')}`,
    transformationFaq
  ),

  'franchise-au-maroc': page(
    'L’enseigne venue d’ailleurs, la société qui embauche à Marrakech',
    'Franchise à Marrakech | Felexia Conseils',
    'Pas de loi locale qui impose le dossier d’un autre pays. Le contrat, la marque, la redevance qui sort, et la SARL qui paie les salaires.',
    `<p>Un candidat veut une boulangerie sous enseigne à Guéliz. On lui remet un contrat rédigé pour un autre pays, avec une annexe appelée « document précontractuel », et un chiffre de redevance en devise. Il demande si « c’est obligatoire ici » et s’il peut signer en personne, sans société. La réponse tient en quatre dossiers distincts. Aucun ne se remplace par l’annexe.</p>
<h2 id="contrat">Le contrat, pas le surnom</h2>
<p>Il n’y a pas, ici, de loi spéciale qui porterait le nom de franchise et qui imposerait ce document précontractuel. Le recevoir peut aider à comprendre le réseau. Il ne crée pas une formalité locale, et il ne vaut pas contrat. Ce qui engage, c’est le contrat signé : le territoire, la durée, ce qui est fourni, ce qui est interdit, comment on sort, et ce qui reste dû après la sortie.</p>
<p>On fait lire ce contrat avant de verser un droit d’entrée. Un virement « pour réserver la ville » sans contrat est un cadeau, pas une réservation.</p>
<h2 id="marque">La marque, et l’argent qui quitte le pays</h2>
<p>L’enseigne se protège par un dépôt, ou par une licence écrite qui vise un dépôt. Le <a href="/fr/guides/ompic-au-maroc/">dépôt d’une marque</a> ne se présume pas parce que l’enseigne est peinte. Si quelqu’un d’autre a déjà le nom sur la ville, le contrat étranger ne le fait pas disparaître.</p>
<p>La redevance versée à l’étranger n’est pas un loyer. Elle se lit avec les règles de change, et avec la retenue qui peut frapper un paiement vers l’extérieur. On ne la passe pas dans la case « charges diverses » sans pièce. Le taux de cette retenue se vérifie le jour du virement. Il n’est pas recopié ici.</p>
<h2 id="societe">La société locale est celle qui embauche</h2>
<p>Le candidat qui veut s’associer avec un frère, tenir un local ouvert au public et payer une équipe regarde une <a href="/fr/guides/creer-une-sarl-maroc/">SARL</a>. Une personne seule, sur une activité permise et un volume qui tient dans le plafond, peut regarder le <a href="/fr/guides/auto-entrepreneur/">statut d’une personne seule</a>. Une enseigne nationale qui exige une société ne se monte pas sur ce statut. Le <a href="/fr/creation-entreprise/">cadrage</a> se fait avant le droit d’entrée, pas après.</p>
<p>Le local qui reçoit des clients est un <a href="/fr/guides/bail-commercial-maroc/">bail</a>. Une <a href="/fr/guides/domiciliation-marrakech/">domiciliation</a> peut être l’adresse administrative. Elle n’est pas la boutique. La marque ne paie pas les salariés : la société le fait, et la <a href="/fr/guides/declaration-cnss-maroc/">caisse sociale</a> s’ouvre avec le premier salaire. Le réseau ne cotise pas à sa place.</p>
<h2 id="banque">La banque demandera souvent le commerce lui-même</h2>
<p>Pour financer le four et les travaux, la banque peut demander le commerce en garantie. On relit alors ce qui peut être donné, et ce qui reste dans la réserve, sur la page <a href="/fr/guides/nantissement-fonds-commerce-maroc/">garantie du commerce</a>. On ne signe pas cette garantie dans l’enthousiasme de l’enseigne, le vendredi soir.</p>
<p>Un investisseur qui vit à l’étranger ajoute la trace des fonds et le <a href="/fr/guides/compte-bancaire-mre/">compte</a>. L’enseigne ne raccourcit pas cette étape.</p>
<h2 id="questions">Questions du candidat</h2>
${faqBlock(franchiseFaq)}
${cabinet('Apportez le contrat et l’annexe, pas seulement le nom de l’enseigne. Le cabinet dit ce qui engage ici. Il ne négocie pas à la place du réseau.')}`,
    franchiseFaq
  ),

  'fiscalite-au-maroc': page(
    'La première année d’une SARL à Marrakech, impôt par impôt',
    'Première année fiscale à Marrakech | Felexia Conseils',
    'Société, gérant, taxe sur les ventes, taxes du siège, caisse sociale : cinq dossiers qu’on n’additionne pas sur une seule feuille.',
    `<p>Une SARL ouvre en mars à Marrakech, domiciliée, avec une gérante qui vit une partie de l’année à l’étranger et un premier salarié en juin. En décembre, quelqu’un demande « la fiscalité ». Il n’y en a pas une. Il y a des dossiers côte à côte. Les taux qui bougent avec la loi de finances ne sont pas recopiés ici. On les lit sur le texte du mois, et, pour l’impôt de la société, sur la page qui cite déjà ce que l’administration publie.</p>
<h2 id="societe">L’impôt de la société</h2>
<p>La SARL est imposée sur son résultat, pas sur le chiffre encaissé en août. Le <a href="/fr/guides/calcul-de-limpot-sur-les-societes/">calcul</a> reprend les taux que l’administration indique, y compris le seuil au-delà duquel le taux change et les cas particuliers des banques et des assurances. Une maison d’hôtes de la palmeraie n’est pas dans ces cas particuliers. On ne copie pas leur taux « pour être large ».</p>
<p>Le résultat se construit avec les pièces de l’année. Une charge sans pièce, ou un loyer payé au gérant sans contrat, ne devient pas déductible parce qu’on l’a voulu.</p>
<h2 id="personne">La personne, à part</h2>
<p>La gérante, si elle est payée, a sa propre déclaration sur cette rémunération. Les associés, le jour où un dividende est voté, ont la leur. Ce n’est pas la déclaration de la société. Les verser le même jour ne les fusionne pas.</p>
<p>Une personne qui reste en <a href="/fr/guides/auto-entrepreneur/">statut d’une personne seule</a> n’a pas cet impôt de société. Le choisir ou non se fait dans le <a href="/fr/creation-entreprise/">cadrage</a>, pas en décembre pour « rattraper ».</p>
<h2 id="ventes">La taxe sur les ventes, seulement si l’activité y entre</h2>
<p>Ouvrir une société ne crée pas, à soi seul, une taxe sur chaque encaissement. On qualifie l’activité. Un hébergement à la nuit, une vente de biens, une prestation : chacun a sa question. Le guide de la <a href="/fr/guides/tva-au-maroc/">taxe vue d’ensemble</a> et celui des <a href="/fr/guides/location-immobiliere-regime-de-tva/">loyers</a> ne se lisent pas comme un même barème. Une mourabaha pour le véhicule de livraison se lit sur la page <a href="/fr/guides/tva-finance-participative-maroc/">financement participatif</a>, pas comme une charge ordinaire.</p>
<h2 id="locales">Le siège, même domicilié, fait naître des taxes locales</h2>
<p>La <a href="/fr/guides/taxe-professionnelle-au-maroc/">taxe professionnelle</a> et la <a href="/fr/guides/taxe-de-services-communaux-tsc/">taxe des services communaux</a> ne sont pas l’impôt sur le résultat. Elles partent du siège et de l’activité. Une <a href="/fr/guides/domiciliation-marrakech/">domiciliation</a> organise l’adresse et le courrier. Elle n’éteint pas ces taxes, et elle ne les paie pas à la place de la société.</p>
<h2 id="social">La caisse sociale n’est pas un chapitre du code des impôts</h2>
<p>En juin, le premier salaire ouvre la <a href="/fr/guides/declaration-cnss-maroc/">déclaration sociale</a>. Les <a href="/fr/guides/cotisations-cnss-maroc-2026/">cotisations</a> suivent le barème du mois. On ne les appelle pas « impôt » pour les mettre dans la même enveloppe que la société. L’affiliation de la gérante se pose à part, selon sa place. Une gérante qui vit à l’étranger ne la fait pas disparaître par l’absence : le <a href="/fr/guides/mre-etranger/">cadre depuis l’étranger</a> rappelle que la société, elle, est ici.</p>
<p>Une aide liée à un projet d’investissement, si on la demande, n’efface aucun de ces dossiers. La <a href="/fr/guides/charte-investissement-maroc-2023/">charte</a> est une autre porte.</p>
<h2 id="questions">Questions de la première clôture</h2>
${faqBlock(fiscaliteFaq)}
${cabinet('Apportez la forme, la date d’ouverture, et la liste de ce qui a été encaissé et payé. Le cabinet sépare les dossiers. Il ne dépose pas les déclarations à votre place.')}`,
    fiscaliteFaq
  ),

  'charte-investissement-maroc-2023': page(
    'Demander un appui à l’investissement sans confondre la charte et les statuts',
    'Charte de l’investissement | Felexia Conseils',
    'La loi n° 03-22 ouvre des familles d’appui. Elle ne signe pas les statuts, ne saute pas le greffe, et ne verse pas une prime à un riad parce que le mot plaît.',
    `<p>Un investisseur qui vit à l’étranger veut un atelier à la zone de Marrakech et « les aides de la charte ». On lui a parlé de primes, de commission, de convention. Il croit que le formulaire remplace la société. La loi n° 03-22 est un cadre. Les montants, les seuils d’emplois et les pourcentages vivent dans les textes d’application et, quand il y en a une, dans la convention. Ils ne sont pas recopiés ici, parce qu’un chiffre isolé vieillit plus vite que le principe.</p>
<h2 id="familles">Quatre familles, pas un guichet unique</h2>
<p>Le dispositif distingue, en pratique, un appui commun, un appui lié au territoire, un appui lié au secteur, et un traitement des projets dits stratégiques. Avoir une activité ne place pas le dossier dans les quatre. Un riad de neuf chambres n’est pas stratégique parce que l’exploitant aime le mot. Un atelier qui crée des emplois stables, dans une activité que les textes visent, peut interroger le guichet. On le fait avec un projet écrit, pas avec une intention.</p>
<p>Le centre régional d’investissement de la région est la porte de départ. Les commissions régionales examinent ce qui est de leur niveau. Les plus grands dossiers montent à la commission nationale. On ne commence pas par la commission nationale pour un local de Guéliz.</p>
<h2 id="convention">La convention est un second contrat</h2>
<p>Si une convention est signée, elle fixe un cahier des charges, des emplois, un calendrier, un suivi. Elle ne remplace pas les statuts. Manquer ce qui a été promis expose à un reversement ou à une remise en cause. On ne « régularise » pas par un communiqué.</p>
<p>Les statuts, eux, se préparent quand même. Une <a href="/fr/guides/creer-une-sarl-maroc/">SARL</a> ou une autre forme se choisit selon les associés et le capital, pas selon le nom de la prime. Le <a href="/fr/creation-entreprise/">cadrage</a> et la page <a href="/fr/investir-au-maroc/">investissement</a> servent à cela. Le guide <a href="/fr/guides/investissement-au-maroc/">déjà réécrit sur l’investissement</a> dit ce que la société doit être avant toute aide.</p>
<h2 id="pas-saute">Rien n’est sauté</h2>
<p>La charte reçoit un projet porté par une personne d’ici ou par une personne de l’extérieur. Elle ne dispense pas de l’immatriculation, de l’<a href="/fr/guides/identifiant-fiscal-au-maroc/">identifiant fiscal</a>, ni de la banque. Un porteur qui vit à l’étranger prépare en plus la trace des fonds et le <a href="/fr/guides/compte-bancaire-mre/">compte</a>. Le <a href="/fr/guides/mre-etranger/">cadre depuis l’étranger</a> reste valable le jour du dépôt de la demande d’appui.</p>
<p>Le siège existe. Une <a href="/fr/guides/domiciliation-marrakech/">domiciliation</a> peut convenir au début si l’activité s’en contente. Un atelier, lui, a un local. On ne déclare pas une usine à une adresse de courrier.</p>
<p>Dès le premier salaire, la <a href="/fr/guides/declaration-cnss-maroc/">caisse sociale</a> s’ouvre. Une prime à l’emploi qui ignorerait les salaires déclarés ne tient pas.</p>
<h2 id="autre-porte">L’autre porte, celle de la place financière</h2>
<p>Le <a href="/fr/guides/casablanca-finance-city-cfc/">régime de Casablanca Finance City</a> n’est pas cette charte. On ne le demande pas avec le dossier d’un atelier régional. Les exonérations dont on entend parler se lisent sur le texte qui les crée, et sur la page des <a href="/fr/guides/exonerations-is-maroc/">exonérations de l’impôt de la société</a>, pas dans une conversation. Une exonération non demandée dans les formes, ou demandée pour une activité qui n’y entre pas, n’existe pas.</p>
<h2 id="questions">Questions de porteurs de projet</h2>
${faqBlock(charteFaq)}
${cabinet('Apportez le projet en une page : activité, lieu, emplois, montant que vous pouvez vraiment financer. Le cabinet dit quelle porte interroger. Il ne signe pas la convention à votre place et il ne promet pas une prime.')}`,
    charteFaq
  )
};
