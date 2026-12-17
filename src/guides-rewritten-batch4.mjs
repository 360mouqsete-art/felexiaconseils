// Fourth batch. Stable rules of company law are named.
// Rates that move with the finance law, a decree or a circular are not copied.
const phone = 'Téléphone/WhatsApp : 06 61 40 03 52';

function page(title, seoTitle, description, html, faq) {
  return {title, seoTitle, excerpt: description, metaTitle: title, metaDescription: description, html, faq, modifiedDate: '2026-12-17'};
}

function faqBlock(items) {
  return items.map(item => `<details><summary>${item.question}</summary><p>${item.answer}</p></details>`).join('\n');
}

const cabinet = extra => `<h2 id="cabinet">Ce que le cabinet prépare, et où il s’arrête</h2><p>${extra} Felexia Conseils est un cabinet privé à Marrakech, expérience depuis 2013. Il range les pièces et les questions. Il ne signe pas à la place du gérant, il ne dépose pas à la place de l’administration, et il ne fixe pas un impôt à la place du texte. ${phone}</p><p><a href="/fr/contact/">Écrire au cabinet</a> avec l’activité, la forme déjà choisie ou encore ouverte, et les pièces déjà réunies.</p>`;

const livraisonFaq = [
  {question: 'Garder l’appartement du dernier étage pour la famille efface-t-il la taxe ?', answer: 'Non. Le lot qui ne part pas chez un client reste une opération de la société. On le décrit avant d’y poser les valises, avec la même rigueur que pour un lot vendu à un tiers.'},
  {question: 'Prendre du linge du riad pour la maison de Guéliz est-il anodin ?', answer: 'Si la société a déduit la taxe sur ces achats, l’usage privé n’est pas un oubli de caisse. On le note le mois où les articles quittent le stock, pas l’année suivante.'},
  {question: 'Une facture interne « pour se souvenir » suffit-elle ?', answer: 'Le papier doit dire ce qui est gardé, à quelle valeur, et sur quelle période. Une note sans montant, glissée dans un tiroir, ne tient pas lieu de déclaration.'},
  {question: 'Le taux se choisit-il au plus bas, pour adoucir la note ?', answer: 'Non. Le taux est celui du bien, lu le mois de l’opération. Cette page ne le fige pas : il bouge avec le texte, pas avec le confort du gérant.'}
];

const exonerationFaq = [
  {question: 'Une facture sans taxe, envoyée à un cousin à Lyon, est-elle une exportation ?', answer: 'Non. On regarde qui utilise vraiment la prestation ou la marchandise, et où. Un nom de famille à l’étranger ne déplace pas le lieu d’usage.'},
  {question: 'Peut-on déduire les achats si l’on ne facture pas de taxe au client ?', answer: 'Seulement quand le texte le permet pour cette opération précise. D’autres opérations exonérées ferment la déduction. On ne mélange pas les deux listes.'},
  {question: 'Le tampon « export » sur la facture remplace-t-il la preuve ?', answer: 'Non. La sortie de la marchandise, ou l’usage du service hors du pays, se prouve à côté de la facture. Sans cette pièce, la taxe peut revenir.'},
  {question: 'Un riad qui héberge des visiteurs étrangers est-il un exportateur ?', answer: 'Non. L’hébergement est consommé ici. Le passeport du client ne transforme pas la nuitée en opération placée hors du territoire.'}
];

const transfertFaq = [
  {question: 'Un message depuis Lyon suffit-il pour changer l’adresse des statuts ?', answer: 'Non. Les associés votent, dans la majorité que la loi sur la SARL demande pour modifier les statuts. Une conversation ne met pas à jour le greffe.'},
  {question: 'Rester à Marrakech, en changeant seulement de quartier, est-ce le même dossier qu’un départ vers Rabat ?', answer: 'Non. Dans la même ville, le tribunal de commerce ne change pas. Quitter le ressort du tribunal ouvre un dossier à l’ancien greffe et au nouveau.'},
  {question: 'La boîte aux lettres d’un cousin peut-elle devenir le siège le temps du dépôt ?', answer: 'Non. Le siège est un bail, un local, ou un contrat de domiciliation. Le courrier de l’administration doit y être lu, pas « récupéré un jour ».'},
  {question: 'Faut-il prévenir la banque et la caisse sociale, ou seulement le greffe ?', answer: 'Le greffe ne prévient personne à votre place. L’identifiant fiscal, la caisse sociale, la banque, le bailleur et l’assureur reçoivent chacun la nouvelle adresse.'}
];

const dissolutionFaq = [
  {question: 'La société disparaît-elle le jour du vote ?', answer: 'Non. Elle continue pour les besoins de la liquidation. On ajoute la mention sur les papiers. On ne raye pas le nom au greffe avant d’avoir soldé les comptes.'},
  {question: 'Peut-on fermer sans nommer de liquidateur ?', answer: 'Non. La décision qui dissout désigne la personne qui liquide. Sans ce nom, le dossier n’avance ni au greffe ni auprès des créanciers.'},
  {question: 'Mettre l’activité en pause est-ce la même chose ?', answer: 'Non. Une pause se déclare autrement et laisse la société vivante. La dissolution ouvre la fin de la personne morale, après la liquidation.'},
  {question: 'Le boni versé aux associés est-il un simple virement ?', answer: 'Non. Ce qui reste après les dettes et l’impôt de la liquidation se répartit selon les parts. Le virement sans décompte ne clôt pas le dossier fiscal.'}
];

const acomptesFaq = [
  {question: 'Une SARL créée en mars verse-t-elle déjà quatre acomptes ?', answer: 'Le premier exercice n’a pas d’impôt de l’année d’avant. On ne fabrique pas quatre versements à partir de zéro. On lit si une contribution minimale crée quand même un paiement, l’année en cours.'},
  {question: 'Le riad a perdu de l’argent l’an dernier. Les acomptes tombent-ils à zéro ?', answer: 'Pas par réflexe. L’acompte part de l’impôt dû sur le dernier exercice clos. Si cet impôt est nul, on vérifie encore la contribution minimale avant de ne rien virer.'},
  {question: 'Peut-on tout payer en décembre pour « faire simple » ?', answer: 'Non. Chaque acompte a sa date, avant la fin du troisième, du sixième, du neuvième et du douzième mois. Un seul virement de fin d’année ne répare pas les trois retards.'},
  {question: 'L’acompte remplace-t-il la déclaration annuelle ?', answer: 'Non. La déclaration de l’exercice compare ce qui a été versé et ce qui est dû. L’écart se paie, ou se récupère, à ce moment-là. Les acomptes ne sont qu’une avance.'}
];

const paieFaq = [
  {question: 'Le cuisinier payé en espèces « en plus du bulletin » doit-il figurer quelque part ?', answer: 'Oui. Le bulletin dit ce qui est dû. Un complément de caisse qui ne passe ni sur le bulletin ni dans la déclaration sociale est le premier écart qu’un contrôle retrouve.'},
  {question: 'La liste de la caisse sociale peut-elle attendre la fin de la saison ?', answer: 'Non. L’entrée se déclare quand la personne commence, la sortie quand elle part. Une liste figée en octobre, alors que l’équipe a changé en décembre, ne décrit plus le riad.'},
  {question: 'Le SMIG se vérifie-t-il sur cette page ?', answer: 'Non. Le minimum légal se lit le mois de la paie. On compare le bulletin à ce minimum, on ne recopie pas un chiffre trouvé dans un vieux classeur.'},
  {question: 'Un stagiaire non payé sort-il de la relecture ?', answer: 'Non. On dit qui est salarié, qui est stagiaire, et quel écrit le prouve. Appeler « stage » un poste tenu six mois, avec des horaires de service, ne change pas la réalité.'}
];

const optionFaq = [
  {question: 'Une phrase dans le bail de bureaux fait-elle entrer le bailleur dans la taxe ?', answer: 'Non. L’entrée se demande par écrit, avant les factures des travaux. Une clause signée avec le locataire ne remplace pas ce dépôt.'},
  {question: 'Peut-on déduire la cuisine du riad dès le devis, et déposer la demande après ?', answer: 'Non. L’ordre compte. Les factures antérieures à la demande ne deviennent pas déductibles parce que la demande finit par partir.'},
  {question: 'Sortir de l’option l’année suivante efface-t-il la taxe déjà déduite ?', answer: 'Non. Les biens encore là, sur lesquels une déduction a été prise, peuvent ramener une taxe. On fait l’inventaire avant de renoncer, pas après.'},
  {question: 'Un logement nu loué à l’année se traite-t-il comme ces bureaux ?', answer: 'Pas par habitude. L’habitation nue, pour une personne qui n’en a pas fait son commerce, ne suit pas le même raisonnement. On qualifie le contrat avant de demander à entrer dans le champ.'}
];

const civileFaq = [
  {question: 'Deux sœurs peuvent-elles tenir un riad avec nuitées dans une société civile ?', answer: 'Dès qu’il y a une clientèle, des nuitées et du personnel, l’activité est commerciale. La société civile n’est pas l’outil. On regarde une SARL, ou une SARL à associé unique si une seule personne porte le projet.'},
  {question: 'La société civile protège-t-elle la maison familiale comme une SARL ?', answer: 'Non. Les associés répondent des dettes, après la société, sans le plafond d’une responsabilité limitée. On ne signe pas un crédit en croyant le contraire.'},
  {question: 'L’impôt est-il toujours celui des associés, jamais celui de la société ?', answer: 'Non. Certaines activités basculent vers l’impôt de la société, et une option peut le faire aussi. On lit le cas avant de remplir la déclaration des personnes.'},
  {question: 'Une part peut-elle se vendre à un tiers sans prévenir l’autre sœur ?', answer: 'Les statuts le disent. À défaut, l’accord des associés est la règle de prudence. Une cession cachée se retourne le jour où la banque ou le fisc demande qui décide.'}
];

const fiscalisteFaq = [
  {question: 'Le cabinet peut-il promettre que l’impôt baissera ?', answer: 'Non. Il peut dire quelle règle colle au dossier qu’on lui montre, et quelles pièces manquent. Le montant se lit dans le texte et dans les chiffres réels.'},
  {question: 'Une lettre déjà reçue se traite-t-elle comme une question de création ?', answer: 'Non. On note qui signe, ce qui est visé, et quelle date est écrite. Si l’affaire est devant un juge, un avocat plaide. Le cabinet prépare les pièces, il ne tient pas la barre.'},
  {question: 'Un riad de six personnes a-t-il besoin d’un fiscaliste salarié à plein temps ?', answer: 'Rarement. Il a besoin d’une lecture aux échéances, et d’une personne joignable quand une lettre arrive. Le poste interne se justifie quand le volume de dossiers le remplit vraiment.'},
  {question: 'Faut-il venir avec les seuls statuts ?', answer: 'Non. Apportez la forme, la dernière déclaration, les grandes factures, et les courriers. Sans ces pièces, l’entretien reste une conversation générale.'}
];

const budgetFaq = [
  {question: 'Décembre et août peuvent-ils avoir la même ligne de recettes ?', answer: 'Pas dans un riad. La haute saison et les semaines creuses ne remplissent pas la caisse de la même façon. Un budget plat sur douze mois décrit une autre ville.'},
  {question: 'Le retrait du gérant est-il une charge comme le linge ?', answer: 'Non. Le linge est une dépense de l’activité. Le retrait de l’associé est une sortie de trésorerie qui suit d’autres règles, surtout dans une SARL. On les écrit sur deux lignes.'},
  {question: 'Un tableur de quarante onglets vaut-il mieux qu’une page ?', answer: 'Non, s’il n’est jamais rouvert. Une page relue chaque trimestre, avec les écarts, sert la décision. Le fichier qui dort ne pilote rien.'},
  {question: 'Le carnet d’une personne seule et le budget d’une SARL sont-ils le même document ?', answer: 'Non. La personne seule suit ses encaissements et son plafond. La SARL suit un résultat, des acomptes et une trésorerie de société. On ne photocopie pas l’un sur l’autre.'}
];

const exportFaq = [
  {question: 'Un client français qui a un riad à Marrakech est-il un client d’export ?', answer: 'Non, si le travail sert ce riad, ici. Le passeport ne décide pas. On regarde où le service est utilisé.'},
  {question: 'Le paiement peut-il arriver sur un compte personnel à Lyon ?', answer: 'Non. L’encaissement passe par un compte bancaire de la société, traçable. Un virement chez un cousin ne prouve pas l’opération, et il mélange les patrimoines.'},
  {question: 'Peut-on déduire les outils achetés ici tout en ne facturant pas de taxe au client étranger ?', answer: 'Quand les conditions sont réunies, oui : c’est le sens de cette voie. Si la preuve d’usage à l’étranger manque, la taxe peut être rappelée et la déduction se discute avec elle.'},
  {question: 'Le crédit qui s’accumule part-il tout seul ?', answer: 'Non. Le remboursement se demande, avec un dossier. Il ne se compense pas en baissant une facture locale du mois suivant.'}
];

const etrangerFaq = [
  {question: 'Le chef peut-il commencer le soir de son arrivée, le temps des papiers ?', answer: 'Non. L’autorisation de travailler se demande avant le premier service. Un cachet de visiteur ne tient pas lieu d’autorisation de travail.'},
  {question: 'L’attestation qui montre que le poste a été proposé localement est-elle un détail ?', answer: 'Non. C’est en principe le premier papier, demandé par l’employeur. On ne la remplace pas par une annonce sur un réseau social.'},
  {question: 'La caisse sociale est-elle la même que pour une personne déjà installée ici ?', answer: 'Oui. Dès que la personne est salariée, elle entre dans la déclaration, comme les autres. Le passeport ne crée pas un régime à part sur le bulletin.'},
  {question: 'Un profil « plus simple » dispense-t-il de relire la liste ?', answer: 'Certaines fonctions ont un chemin plus court. La liste qui le dit est celle en vigueur la semaine de l’embauche. On ne la récite pas de mémoire d’une saison à l’autre.'}
];

const socialFaq = [
  {question: 'Cette relecture remplace-t-elle un contrôle de la caisse ?', answer: 'Non. Elle prépare le dossier. L’autorité du travail, si elle vient, mène son propre examen. Le cabinet ne s’y substitue pas.'},
  {question: 'Huit personnes en haute saison, quatre le reste de l’année : quel effectif compte ?', answer: 'On regarde l’effectif habituel, pas le jour le plus creux. Les extras réguliers ne disparaissent pas du décompte parce qu’ils ne sont pas là en septembre.'},
  {question: 'Le règlement intérieur est-il automatique dès le premier salarié ?', answer: 'Non. L’obligation dépend de l’effectif que le code vise. En dessous, un modèle peut suffire. On ne copie pas un règlement étranger pour « faire comme un grand groupe ».'},
  {question: 'Les heures du ramadan ou d’une fête se voient-elles sur le bulletin ?', answer: 'Si elles ont été travaillées et payées, oui. Une prime versée en espèces, absente du bulletin, est un écart, pas une tradition.'}
];

const startupFaq = [
  {question: 'Écrire « startup » sur la porte ouvre-t-il un taux à part ?', answer: 'Non. Un allègement, quand il existe, dépend de l’activité, de la date de début, et parfois d’un agrément. Le mot sur la vitre ne le crée pas.'},
  {question: 'La charte et le statut de place financière sont-ils la même porte ?', answer: 'Non. La charte portée par la loi n° 03-22 vise des projets et des conventions. La place financière de Casablanca vise d’autres activités, avec ses propres conditions. Un riad n’entre dans aucune des deux par analogie.'},
  {question: 'Passer du statut d’une personne seule à une SARL est-il une option « jeune société » ?', answer: 'Non. C’est un changement de personne juridique et d’impôt. On le prépare comme une création, pas comme une case à cocher en décembre.'},
  {question: 'Peut-on sauter les déclarations la première année, en attendant l’agrément ?', answer: 'Non. La société déclare, paie ce qui est dû, et affilie ceux qu’elle paie. Un dossier d’aide, s’il est déposé, ne suspend pas ces gestes.'}
];

const agoFaq = [
  {question: 'Un sondage dans une messagerie tient-il lieu d’assemblée ?', answer: 'Non. Il peut préparer un accord. Il ne remplace pas la convocation, la liste des présents, ni le compte rendu signé. Les statuts disent si une séance à distance est permise, et dans quelle forme.'},
  {question: 'La SARL de la sœur suit-elle cette page ?', answer: 'Non. Cette page vise la société anonyme. La SARL a sa propre décision annuelle, avec sa majorité. On n’emprunte pas le quorum de l’une pour l’autre.'},
  {question: 'Peut-on approuver les comptes sans le rapport de la personne chargée du contrôle, quand ce rapport est exigé ?', answer: 'Non. Quand la loi ou les statuts exigent ce rapport, l’assemblée le reçoit avant de voter. Voter quand même, c’est un compte rendu fragile.'},
  {question: 'Déposer les comptes au greffe peut-il attendre l’année suivante ?', answer: 'Non. Le dépôt a son délai, après l’assemblée. On note la date du compte rendu et on dépose dans ce délai, pas « quand la personne chargée du contrôle aura le temps » si le vote a déjà eu lieu.'}
];

const equipeFaq = [
  {question: 'Huit personnes à Guéliz veulent-elles dire une exonération parce qu’elles répondent à l’étranger ?', answer: 'Non. L’employeur marocain paie les salaires selon le droit d’ici, déclare à la caisse, et la société paie l’impôt sur son résultat. Le fait que les clients soient ailleurs ne gomme pas ces lignes.'},
  {question: 'La succursale évite-t-elle de créer une société ?', answer: 'Elle évite une personne morale nouvelle. Elle n’évite pas l’immatriculation, ni l’impôt de l’établissement, ni les contrats de travail marocains. On compare les deux dossiers, on ne choisit pas le mot le plus court.'},
  {question: 'Facturer le groupe au coût plus dix dirhams est-il toujours recevable ?', answer: 'Quand les parties sont liées, le prix doit pouvoir s’expliquer. Un écart sans dossier se discute lors d’un contrôle. On garde la méthode, pas seulement la facture.'},
  {question: 'Le gérant qui vit à Bruxelles peut-il être le seul signataire sans présence ?', answer: 'Il peut préparer beaucoup à distance. La banque, certains dépôts et l’embauche peuvent encore demander une présence ou un pouvoir écrit. La distance n’est pas une délégation.'}
];

const penalitesFaq = [
  {question: 'Déposer en retard et payer en retard, est-ce la même majoration ?', answer: 'Non. Ce sont deux manquements. Leurs pourcentages se lisent dans le texte le jour du retard. Les additionner de mémoire, c’est souvent se tromper de ligne.'},
  {question: 'Corriger avant toute lettre est-ce la même démarche qu’après un avis ?', answer: 'Non. Une déclaration rectificative spontanée et une réponse à une lettre n’ouvrent pas la même conversation. On date les deux, on ne les mélange pas.'},
  {question: 'Une case fausse est-elle une fraude ?', answer: 'Pas à elle seule. La fraude suppose une dissimulation. Une erreur se corrige avec les pièces. Qualifier trop vite, dans un sens ou dans l’autre, dessert le dossier.'},
  {question: 'Le délai pour être repris se compte-t-il depuis la date du blog où on l’a lu ?', answer: 'Non. La prescription est celle du code, appliquée à la déclaration concernée. On la vérifie sur le texte et sur la date de dépôt, pas sur un souvenir.'}
];

const controleFaq = [
  {question: 'Faut-il apporter tout le dossier le premier matin ?', answer: 'On apporte ce que la lettre demande, pour les années qu’elle nomme. Vider l’armoire ne remplace pas une réponse ordonnée, et peut exposer des pièces hors sujet.'},
  {question: 'Peut-on réécrire un journal la semaine où la lettre arrive ?', answer: 'Non. On rassemble, on explique, on propose une correction si une erreur est réelle. Reconstituer des pièces après coup est le geste le plus difficile à défendre.'},
  {question: 'Le cabinet peut-il assister à la réunion ?', answer: 'Il peut préparer et accompagner, dans le cadre de son métier. Si le litige devient contentieux, un avocat plaide. Le cabinet ne promet pas l’issue.'},
  {question: 'Une vérification de bureau et une vérification des livres sont-elles le même rendez-vous ?', answer: 'Non. L’une relit des déclarations. L’autre vient aux pièces du dossier, sur place ou selon la modalité écrite. On lit laquelle est ouverte avant de préparer le carton.'}
];

const deficitFaq = [
  {question: 'Une perte dans les comptes et une perte fiscale sont-elles le même chiffre ?', answer: 'Souvent non. Les travaux immobilisés, les dépenses personnelles et certaines provisions sortent de la seconde. La note sert précisément à montrer le passage.'},
  {question: 'Déposer la déclaration avec une case négative, sans la note, passe-t-il ?', answer: 'La note est demandée quand le résultat fiscal est déficitaire. Une case seule invite une question. On joint l’explication au dépôt, pas six mois plus tard.'},
  {question: 'La note donne-t-elle le droit de reporter la perte ?', answer: 'Non. Le report suit sa propre règle, sa durée et ses limites, lues l’année du dépôt. La note explique. Elle n’allonge pas le report.'},
  {question: 'Le patio refait la première année est-il toute une perte ?', answer: 'Non, si ces travaux sont un actif. Ils s’étalent, ils ne s’effacent pas en une fois dans le résultat. Le chantier et les factures se classent avant d’écrire le mot perte.'}
];

const detaxeFaq = [
  {question: 'Un client qui vit à Guéliz peut-il demander la même restitution ?', answer: 'Non. Le dispositif vise le visiteur qui quitte le territoire avec le bien. Un résident achète selon la facture ordinaire.'},
  {question: 'Écrire vingt pour cent de moins sur l’étiquette remplace-t-il le dispositif ?', answer: 'Non. La restitution, quand elle existe, passe par une facture au nom du visiteur, un commerçant admis dans le dispositif, et un visa de douane à la sortie. Le vendeur n’invente pas le pourcentage le matin même.'},
  {question: 'La boutique qui n’est pas dans le dispositif peut-elle quand même promettre un remboursement à l’aéroport ?', answer: 'Non. Sans admission dans le dispositif, la vente est ordinaire. Promettre une restitution que la douane ne confirmera pas crée un litige avec le client.'},
  {question: 'Cette vente est-elle une exportation de la société ?', answer: 'Non. L’exportation est un autre régime, avec ses preuves de sortie en tant qu’opération de la société. Ici, c’est un visiteur qui emporte un achat. Les deux dossiers ne se compensent pas.'}
];

export const rewrittenBatch4 = {
  'livraison-a-soi-meme-tva': page(
    'Quand la société garde pour elle ce qu’elle aurait pu vendre',
    'Garder un bien et la taxe | Felexia Conseils',
    'Appartement conservé, linge parti à la maison, bureau construit par la SARL : la taxe ne s’éteint pas parce que le client, c’est vous.',
    `<p>Un promoteur de la palmeraie termine un petit immeuble. Quatre lots sont promis à des clients. Le cinquième, au dernier étage, il le garde « pour la famille ». Le même mois, le gérant d’un riad de la médina sort du stock des draps et de l’huile pour sa maison de Guéliz. Dans les deux cas, personne d’extérieur n’a payé. La taxe, elle, pose quand même une question.</p>
<h2 id="geste">Le geste que l’on cesse d’appeler un non-événement</h2>
<p>La société a acheté, construit ou stocké en déduisant la taxe en amont. Le jour où elle affecte le bien à elle-même, ou à l’usage privé de ceux qui la dirigent, l’opération ressemble à une vente dont le client serait la société. On ne l’efface pas en disant qu’« il n’y a pas eu de facture client ».</p>
<p>Le promoteur qui réserve un lot trouve le même raisonnement dans le guide sur la <a href="/fr/guides/tva-promoteurs-immobiliers-lotisseurs-maroc/">taxe des promoteurs et des lotisseurs</a>. Ici, on s’arrête au moment où le bien ne sort plus vers un tiers.</p>
<h2 id="trois">Trois scènes qui ne se traitent pas ensemble</h2>
<ul>
<li>Le lot conservé, au lieu d’être cédé. On le qualifie avant d’emménager.</li>
<li>Le stock du riad qui part dans la maison. Le prélèvement se note le mois du départ.</li>
<li>Le bureau que la SARL fait construire pour s’y installer, avec des matériaux dont la taxe a été déduite. L’ouvrage livré à soi-même n’est pas « des travaux sans client ».</li>
</ul>
<p>Une simple réparation, qui maintient un bien déjà là, n’est pas ces trois scènes. On ne gonfle pas la note pour faire sérieux, et on ne cache pas non plus un étage entier dans les réparations.</p>
<h2 id="papier">Le papier, puis la période</h2>
<p>On écrit ce qui est gardé, la valeur retenue, et le mois. La valeur n’est pas un chiffre rond choisi pour alléger la déclaration : c’est celle que le texte retient pour cette opération, coût ou valeur normale selon le cas, relue sur les factures d’achat et le chantier. Le taux est celui du bien, le mois de l’opération. Il n’est pas figé ici.</p>
<p>Cette ligne entre dans la déclaration de la période. Elle ne se rattrape pas « avec l’inventaire de décembre » si la conservation a eu lieu en avril. Le guide des <a href="/fr/guides/obligations-declaratives-tva-maroc/">déclarations de taxe</a> rappelle le rythme. Il ne remplace pas la qualification du geste.</p>
<h2 id="questions">Questions de gérants</h2>
${faqBlock(livraisonFaq)}
${cabinet('Apportez le plan des lots ou la sortie de stock, pas une estimation orale. Le cabinet dit si une ligne est due. Il ne choisit pas le taux à votre place.')}`,
    livraisonFaq
  ),

  'exonerations-tva-avec-droit-deduction-article-92': page(
    'Ne pas facturer la taxe, et quand même déduire',
    'Exonération qui laisse déduire | Felexia Conseils',
    'Exporter ou servir un client qui utilise le travail hors du pays n’est pas la même exonération que celle qui ferme la déduction.',
    `<p>Une coopérative près de Marrakech vend des flacons à un acheteur qui les emporte hors du pays. À Guéliz, un studio livre des maquettes à une équipe qui les utilise à Lyon. Les deux factures peuvent sortir sans taxe locale. Les deux peuvent, en plus, garder la déduction sur leurs achats. Ce double effet n’est pas un cadeau général. Il ne vaut que pour les opérations que le texte place dans cette liste, et seulement si la preuve existe.</p>
<h2 id="deux-listes">Deux listes qu’on arrête de confondre</h2>
<p>Certaines opérations sont exonérées et la déduction reste ouverte. D’autres sont exonérées et la déduction se ferme : le vendeur ne facture pas, et il ne récupère pas non plus ce qu’il a payé en amont. Le guide sur les <a href="/fr/guides/exonerations-tva-sans-droit-deduction-article-91/">exonérations qui ferment la déduction</a> décrit cette seconde liste. Coller la première étiquette sur la seconde, c’est récupérer une taxe que le texte ne rend pas.</p>
<p>Une troisième voie existe encore : la suspension, qui reporte l’exigibilité au lieu de l’éteindre. Elle a son propre papier, repris dans le guide du <a href="/fr/guides/regime-suspensif-tva-maroc/">régime suspensif</a>. Une facture muette n’ouvre aucune des trois voies.</p>
<h2 id="maroc">Ce qu’une société de Marrakech rencontre vraiment</h2>
<p>Le cas le plus concret, ici, est la marchandise qui sort, ou le service utilisé hors du pays. Le lieu d’usage se lit dans le contrat et dans les faits, pas dans la nationalité du client. Le guide sur la <a href="/fr/guides/territorialite-de-la-tva-ce-quil-faut-retenir/">territorialité</a> et celui sur <a href="/fr/guides/tva-export-services-maroc/">un service utilisé à l’étranger</a> détaillent ce partage. Une nuitée dans un riad, même payée par un visiteur étranger, est consommée ici : elle n’emprunte pas cette liste.</p>
<p>D’autres lignes existent dans le texte : certaines livraisons de santé, d’agriculture, ou de logements sous convention. On ne les réclame pas parce qu’un voisin les a obtenues. On relit la condition, la convention, et la date. Les taux et les plafonds qui bougent avec la loi de finances ne sont pas recopiés sur cette page.</p>
<h2 id="preuve">La facture dit le régime, le dossier le prouve</h2>
<p>La facture vise l’exonération et reste silencieuse sur une taxe qui n’est pas due. À côté, on garde la preuve : document de sortie, contrat, preuve que le service est utilisé dehors, paiement reçu par la banque. Si la preuve manque, la taxe peut être rappelée, et la déduction déjà prise se discute en même temps.</p>
<p>Un crédit qui s’accumule parce que l’on déduit sans facturer se demande ensuite, dans un dossier à part. Le guide du <a href="/fr/guides/le-remboursement-de-credit-de-tva-au-maroc/">remboursement de crédit</a> ne se confond pas avec le droit de facturer sans taxe.</p>
<h2 id="questions">Questions qui reviennent</h2>
${faqBlock(exonerationFaq)}
${cabinet('Décrivez qui utilise le bien ou le service, et où. Le cabinet dit si la déduction peut rester ouverte. Il ne pose pas un tampon « export » à la place de la preuve.')}`,
    exonerationFaq
  ),

  'transfert-de-siege-social-au-maroc': page(
    'Changer l’adresse d’une SARL sans perdre le courrier',
    'Déplacer le siège d’une SARL | Felexia Conseils',
    'De la médina à l’Hivernage, ou de Marrakech vers une autre ville : le vote, le greffe, puis tous ceux qui écrivent encore à l’ancienne adresse.',
    `<p>Une SARL de deux associés a son siège dans un local trop petit de Sidi Ghanem. L’un vit à Marrakech, l’autre à Lyon. Ils veulent « juste changer l’adresse » avant la saison. L’adresse des statuts n’est pas une ligne qu’on corrige sur un tampon. C’est une modification, avec un vote, une publicité, et une file de gens à prévenir.</p>
<h2 id="vote">D’abord le vote, pas le nouveau cachet</h2>
<p>Dans une SARL, modifier les statuts demande la majorité que la loi fixe : des associés représentant au moins les trois quarts des parts. Une SARL à associé unique se décide par son associé seul, par écrit. Un message « ok pour l’Hivernage » ne tient pas lieu de procès-verbal. Le <a href="/fr/guides/gerant-dune-sarl-au-maroc/">rôle du gérant</a> ne l’autorise pas à déplacer le siège contre les statuts.</p>
<p>On écrit l’ancienne adresse, la nouvelle, et la date d’effet. On ne laisse pas deux adresses vivre en parallèle « le temps que le papier suive ».</p>
<h2 id="ou">Même ville, ou une autre juridiction</h2>
<p>Rester dans le ressort du tribunal de commerce de Marrakech, en passant de Sidi Ghanem à l’Hivernage, n’est pas quitter Marrakech pour Rabat ou Tanger. Dans le premier cas, le dossier se met à jour auprès du greffe compétent. Dans le second, l’ancien greffe et le nouveau sont tous les deux dans la boucle. On ne dépose pas seulement « là où c’est plus pratique ».</p>
<p>La publicité légale suit la modification. Le <a href="/fr/guides/formalites-juridiques-au-maroc/">fil des formalités</a> aide à ne pas sauter l’annonce en croyant que le greffe suffit.</p>
<h2 id="adresse">Quelle adresse est réelle</h2>
<p>Le nouveau siège est un bail, un local dont la société a la jouissance, ou un <a href="/fr/domiciliation/">contrat de domiciliation</a>. L’appartement prêté par un cousin, sans papier, ne l’est pas. La page <a href="/fr/guides/domiciliation-marrakech/">domiciliation à Marrakech</a> dit qui ouvre le courrier. Une administration qui écrit au siège n’attend pas que quelqu’un passe dans le quartier.</p>
<p>Le <a href="/fr/creation-entreprise/">cadrage d’une création</a> rappelle déjà ce point pour une société neuve. Un transfert ne le rend pas plus souple.</p>
<h2 id="autour">Tous ceux qui ont encore l’ancienne ligne</h2>
<p>Après le greffe, on aligne l’identifiant fiscal, la caisse sociale, la banque, les baux, les assurances et les contrats en cours. Un salarié convoqué à l’ancienne adresse, ou un contrôle envoyé là où plus personne ne lit, devient un retard qui n’a rien de théorique. Le gérant qui vit à Lyon désigne une personne qui lit vraiment, avec un délai écrit dans le contrat de domiciliation.</p>
<h2 id="questions">Questions avant de commander les cartes</h2>
${faqBlock(transfertFaq)}
${cabinet('Dites l’adresse actuelle, l’adresse visée, et si le tribunal change. Le cabinet prépare le vote et la liste des organismes. Il ne dépose pas au greffe à votre place.')}`,
    transfertFaq
  ),

  'dissolution-de-societe-sarl-au-maroc': page(
    'Fermer une SARL, c’est d’abord la liquider',
    'Fermer une SARL sans la rayer trop tôt | Felexia Conseils',
    'Le vote ne raye pas la société. Il ouvre une liquidation : un liquidateur, des créanciers, un résultat, puis seulement la radiation.',
    `<p>Deux associés décident d’arrêter une société de négoce à l’Agdal. Le stock est encore là, un fournisseur n’est pas payé, et le compte bancaire a un solde. Ils voudraient « fermer cette semaine ». La décision de dissoudre n’est pas la fin. Elle ouvre le temps où la société règle ce qu’elle doit, vend ce qui reste, et seulement ensuite disparaît du greffe.</p>
<h2 id="vote-fin">Le vote ouvre, il n’efface pas</h2>
<p>La dissolution décidée par les associés se prend à la majorité exigée pour toucher aux statuts de la SARL : au moins les trois quarts des parts. L’associé unique d’une SARL AU décide seul. D’autres causes existent, terme prévu, décision de justice, réunion de toutes les parts en une seule main dans les cas que la loi vise. On ne les invente pas pour aller plus vite.</p>
<p>La décision nomme un liquidateur. Sans ce nom, il n’y a personne pour signer les ventes de stock, répondre aux créanciers et arrêter les comptes. Le gérant d’hier n’est liquidateur que si la décision le dit.</p>
<h2 id="vivante">La société reste vivante pour liquider</h2>
<p>Jusqu’à la clôture, la personnalité demeure, pour les besoins de la liquidation. Les papiers portent la mention. On n’ouvre pas une société « propre » à côté pour faire comme si la première n’existait plus, en y laissant les dettes.</p>
<p>Une <a href="/fr/guides/cessation-temporaire-dactivite-cadre-legal/">pause d’activité</a> n’est pas cette voie. La société en pause reste immatriculée et peut reprendre. Ici, l’horizon est la radiation, après les comptes.</p>
<h2 id="gens">Les gens et les dettes, avant le formulaire</h2>
<p>Les salariés partent avec leur solde, leurs congés et les déclarations sociales jusqu’au dernier jour payé. La <a href="/fr/guides/declaration-cnss-maroc/">déclaration à la caisse</a> se clôt quand plus personne n’est employé, pas le jour du vote si un gardien est encore là. Les créanciers sont prévenus. Le stock se vend ou se restitue, avec une trace. Le bail se dénonce selon ce qu’il dit, ou se cède si le <a href="/fr/guides/fonds-commerce-maroc/">commerce</a> est lui-même vendu : vendre le commerce et dissoudre la société ne sont pas le même acte.</p>
<h2 id="impot-fin">L’impôt de la fin n’est pas un oubli</h2>
<p>La liquidation a un résultat. Ce qui reste après les dettes peut être imposé avant d’être versé aux associés. On ne fait pas un virement « de solde » sans décompte. L’<a href="/fr/guides/calcul-de-limpot-sur-les-societes/">impôt de la société</a> sur cette période se prépare avec les pièces, pas avec une estimation de café. Le quitus et la radiation viennent après, quand les comptes de liquidation sont arrêtés et publiés comme la loi le demande.</p>
<h2 id="questions">Questions de ceux qui veulent aller vite</h2>
${faqBlock(dissolutionFaq)}
${cabinet('Dites s’il reste des salariés, un bail, un stock et des dettes. Le cabinet ordonne la liquidation. Il ne signe pas la radiation à la place du greffe.')}`,
    dissolutionFaq
  ),

  'acomptes-provisionnels-dis-au-maroc': page(
    'Quatre versements d’avance, calés sur l’impôt d’avant',
    'Quatre acomptes, pas une surprise | Felexia Conseils',
    'L’impôt de la société ne se paie pas seulement à la déclaration annuelle. Quatre acomptes tombent dans l’année, chacun sur un quart de l’impôt du dernier exercice clos.',
    `<p>Une SARL de location de vélos à Guéliz a eu un résultat l’an dernier, a payé son impôt en mars, et croit l’année suivante « tranquille jusqu’à la prochaine déclaration ». En juin, la trésorerie manque pour un versement dont personne n’a parlé. L’acompte n’est pas une amende. C’est une avance, calculée sur l’impôt déjà connu.</p>
<h2 id="rythme">Le rythme, sans le confondre avec la déclaration</h2>
<p>Quatre versements. Chacun vaut un quart de l’impôt dû au titre du dernier exercice clos. Ils se paient avant la fin du troisième mois, du sixième, du neuvième et du douzième. Pour un exercice qui suit l’année civile, cela tombe avant fin mars, fin juin, fin septembre et fin décembre. Un exercice décalé décale ces quatre bornes : on ne garde pas mars par habitude.</p>
<p>La déclaration annuelle, elle, arrive après la clôture et fait la balance. Trop versé : un crédit. Pas assez : un complément. Les acomptes ne remplacent pas cette déclaration. Le guide du <a href="/fr/guides/calcul-de-limpot-sur-les-societes/">calcul de l’impôt de la société</a> reste celui du résultat, pas celui du calendrier de trésorerie.</p>
<h2 id="zero">Quand l’année d’avant ne donne pas de base</h2>
<p>Une société dans son premier exercice n’a pas d’impôt antérieur. On ne fabrique pas quatre quarts à partir de rien. Une année précédente sans impôt dû pose la même question, avec un détour : la contribution minimale, quand le texte la rend due, peut quand même créer un paiement. On lit la règle de l’année, on ne décide pas que « zéro égale zéro » sans cette lecture. Les taux de cette contribution bougent : ils ne sont pas recopiés ici.</p>
<p>Si l’année en cours s’annonce très en dessous de la précédente, un allègement peut se demander dans les conditions du texte, avec des pièces, avant l’échéance. On ne réduit pas un acompte par un message à la banque.</p>
<h2 id="caisse">La caisse d’un commerce saisonnier</h2>
<p>À Marrakech, mars n’est pas août. Un riad qui encaisse l’hiver et qui a eu un bel exercice précédent doit mettre de côté le quart, même pendant une semaine creuse. Le budget se construit avec ces quatre dates, comme la page sur <a href="/fr/guides/elaborer-1-budget-au-maroc/">le budget calé sur la saison</a> le recommande. Oublier juin parce que la ville est chaude n’efface pas le versement.</p>
<p>Payer en retard ouvre une majoration propre au retard. Elle s’ajoute. Elle n’est pas l’impôt. Le pourcentage se lit le jour du retard, il n’est pas figé sur cette page. Mieux vaut un versement à date qu’une régularisation anxieuse en décembre.</p>
<h2 id="questions">Questions de trésorerie</h2>
${faqBlock(acomptesFaq)}
${cabinet('Apportez l’impôt de l’exercice précédent et le calendrier de l’exercice en cours. Le cabinet cale les quatre dates. Il ne verse pas à la place de la société.')}`,
    acomptesFaq
  ),

  'audit-paie-checklist-cnss': page(
    'Relire la paie d’un riad avant que la saison embauche',
    'Relire la paie avant la saison | Felexia Conseils',
    'Contrats, bulletins, heures et liste déclarée à la caisse : une relecture interne, avant un contrôle, pas à la place du contrôle.',
    `<p>En octobre, une maison d’hôtes de la médina passe de quatre personnes à dix. Les contrats de l’an dernier sont encore dans une chemise, deux extras ont été payés en espèces en août, et la liste déclarée à la caisse sociale date du printemps. Avant d’embaucher pour décembre, on relit. Cette relecture est interne. Elle n’est pas la visite de l’autorité du travail, et elle n’est pas non plus un <a href="/fr/guides/audit-social/">passage sur tout le dossier social</a>.</p>
<h2 id="personnes">Qui est là, et sur quel papier</h2>
<p>On aligne trois listes : les personnes qui travaillent vraiment, les contrats signés, les noms déclarés. Un écart sur un seul nom est déjà un dossier. Le stagiaire qui tient le standard six mois, avec les horaires du service, ne se range pas tout seul hors de la liste. On écrit ce qu’il est, avec la convention de stage si elle existe.</p>
<p>Le <a href="/fr/guides/contrat-de-travail-au-maroc/">contrat</a> dit la fonction, la durée et le salaire. Un avenant non signé pour une augmentation « promise à l’oral » laisse le bulletin et le contrat se contredire.</p>
<h2 id="bulletin">Le bulletin dit les heures, pas seulement le net</h2>
<p>On reprend un mois calme et un mois plein. Les heures au-delà de la durée convenue, le repos, les primes de saison : s’ils ont été payés, ils sont sur le bulletin. Le guide des <a href="/fr/guides/heures-supplementaires-maroc/">heures au-delà de la durée</a> sert de grille de lecture. Le minimum légal se compare au bulletin du mois, il ne se copie pas depuis une page qui vieillit.</p>
<p>Le complément en espèces, s’il existe, est le point le plus fragile. Soit il entre dans la paie déclarée, soit il n’aurait pas dû être versé ainsi. Il n’existe pas de troisième voie « pour dépanner ».</p>
<h2 id="caisse">Ce qui part à la caisse, et le reçu</h2>
<p>La déclaration mensuelle reprend les salaires soumis, dans les branches que le texte prévoit. Les taux et le plafond se vérifient sur le barème du mois : les recopier ici les figerait à tort. On garde l’accusé de la télé-déclaration. Le guide <a href="/fr/guides/guide-damancom-cnss-maroc/">de la télé-déclaration</a> décrit l’outil. Il ne remplace pas la comparaison avec les bulletins.</p>
<p>L’entrée d’une personne se déclare quand elle commence. La sortie, quand elle part. Une liste qui ignore les extras d’août sera celle que l’on aura du mal à expliquer en janvier.</p>
<h2 id="apres">Ce que l’on fait des écarts</h2>
<p>On corrige le mois suivant, et on régularise la période encore ouverte, avec les pièces. On n’attend pas une lettre pour « voir si ça passe ». Les <a href="/fr/guides/sanctions-penalites-cnss-maroc/">suites d’un écart social</a> ne se négocient pas par avance sur un groupe de discussion. Le cabinet peut dresser la liste des écarts. Il ne se substitue pas à la caisse, et il ne signe pas les bulletins à la place de l’employeur.</p>
<h2 id="questions">Questions avant décembre</h2>
${faqBlock(paieFaq)}
${cabinet('Apportez trois mois de bulletins, la liste déclarée et les contrats. Le cabinet marque les écarts. Il ne fait pas le contrôle à la place de la caisse.')}`,
    paieFaq
  ),

  'option-assujettissement-tva-article-90': page(
    'Entrer dans la taxe pour pouvoir déduire les travaux',
    'Demander à entrer dans la taxe | Felexia Conseils',
    'Bureaux nus, activité encore hors champ : l’entrée se demande avant les factures. Une phrase dans le bail ne la crée pas.',
    `<p>Une SCI familiale possède des bureaux vides à l’Hivernage. Le locataire professionnel demande une cuisine et une climatisation. Le propriétaire voudrait déduire la taxe des travaux, alors qu’il n’a jamais facturé de taxe sur les loyers. L’entrée dans le champ, quand le texte la permet, est une demande. Elle ne naît pas du devis de l’artisan.</p>
<h2 id="qui">Qui a une raison de demander</h2>
<p>La demande vise des personnes que le texte autorise à opter : souvent une activité exonérée, ou placée hors du champ, pour laquelle récupérer la taxe d’amont change l’économie des travaux. Tout le monde ne le peut pas. Une activité déjà pleinement dans le champ n’« opte » pas : elle y est déjà. Une activité que le texte interdit d’y faire entrer n’y entre pas par un formulaire bien rempli.</p>
<p>Le logement nu loué à l’année par une personne qui n’en a pas fait son métier ne se traite pas comme ces bureaux. La page sur <a href="/fr/guides/location-immobiliere-regime-de-tva/">trois loyers à Marrakech</a> sépare déjà ces contrats. On qualifie avant de demander.</p>
<h2 id="avant">La demande passe avant les factures</h2>
<p>On décrit l’activité, on dépose la demande, on attend la date d’effet que le texte attache au dépôt. Ensuite seulement, les factures des travaux peuvent porter une taxe déductible. Un devis signé le mois d’avant ne se « rattache » pas après coup. La durée pendant laquelle on reste lié est celle du texte le jour de la demande. Elle n’est pas promise ici, parce qu’un chiffre recopié vieillit.</p>
<p>La facture du loyer, une fois l’option efficace, suit le régime choisi. On ne mélange pas un loyer nu d’habitation et un loyer de bureaux sur la même logique.</p>
<h2 id="sortir">En sortir ne rend pas les déductions</h2>
<p>Renoncer plus tard est possible dans les conditions du texte, pas par lassitude au mois d’août. Les biens encore détenus, sur lesquels une déduction a été prise, peuvent ramener une taxe. On dresse cette liste avant la renonciation. Le guide des <a href="/fr/guides/deductions-tva-maroc/">déductions</a> aide à ne pas croire qu’une taxe récupérée est acquise pour toujours.</p>
<p>Le <a href="/fr/conseil-fiscal/">conseil fiscal</a> sert à chiffrer travaux, loyers et durée avant le dépôt. Il ne dépose pas la demande à la place de l’administration, et il ne garantit pas que l’option sera la plus douce dans trois ans.</p>
<h2 id="questions">Questions de bailleurs</h2>
${faqBlock(optionFaq)}
${cabinet('Apportez le bail et les devis, datés. Le cabinet dit si une demande a un sens, et dans quel ordre. Il ne la transforme pas en clause de bail.')}`,
    optionFaq
  ),

  'societes-civiles-au-maroc': page(
    'Tenir un bien à plusieurs, sans se croire en SARL',
    'La société civile ne limite pas | Felexia Conseils',
    'Deux sœurs, un appartement à Guéliz : la société civile peut suffire. Un riad avec du personnel n’est déjà plus ce contrat.',
    `<p>Deux sœurs héritent d’un appartement à Guéliz. Elles veulent un seul nom sur le bail du locataire, et une règle claire si l’une veut sortir. Quelqu’un leur a dit « faites une société, comme une SARL ». La société civile et la SARL ne protègent pas le patrimoine de la même façon, et elles n’accueillent pas la même activité.</p>
<h2 id="outil">L’outil, et ce qu’il n’est pas</h2>
<p>La société civile met en commun un apport pour une activité qui n’est pas commerciale par nature : détenir et louer nu, exercer ensemble une profession qui se range de ce côté, gérer un bien familial. Elle se rédige. Elle a un gérant, nommé par les statuts ou par les associés. Elle n’est pas une SARL déguisée par un tampon plus simple.</p>
<p>Dès que l’activité devient un commerce, une clientèle, des nuitées, un stock, la forme civile est le mauvais outil. On revient au <a href="/fr/creation-entreprise/">cadrage de la création</a> et au choix d’une <a href="/fr/guides/creer-une-sarl-maroc/">SARL</a> ou d’une SARL à associé unique. Le guide des <a href="/fr/guides/formes-juridiques-societes-maroc/">formes de société</a> pose le même partage.</p>
<h2 id="dettes">Les dettes ne s’arrêtent pas au capital</h2>
<p>Les associés d’une société civile répondent des dettes sociales, en principe après que le créancier s’est adressé à la société, et sans le plafond qui fait l’intérêt d’une responsabilité limitée. Avant un crédit travaux ou un bail commercial signé au nom de la société, on relit cette phrase à voix haute. « On a une société » ne veut pas dire « la maison familiale est à l’abri ».</p>
<h2 id="impot-civil">L’impôt ne se devine pas au mot « civile »</h2>
<p>Souvent, le résultat se regarde entre les mains des associés, chacun pour sa part. Ce n’est pas une loi universelle. Certaines activités immobilières basculent vers l’impôt de la société, et une option peut produire le même effet. Louer nu à l’année et exploiter des nuitées ne remplissent pas la même déclaration. On choisit la case après avoir qualifié le bail, pas d’après le titre de la société.</p>
<p>La <a href="/fr/guides/fiscalite-au-maroc/">lecture d’ensemble de l’impôt</a> rappelle que la forme et l’activité se tiennent. Une société civile qui embauche ouvre en plus le dossier social, comme n’importe quel employeur.</p>
<h2 id="parts">Sortir, vendre, décider</h2>
<p>La cession de parts se lit dans les statuts : agrément des autres, préemption, valeur. Une vente à un tiers, faite dans le dos de la sœur qui gère, se règle mal le jour d’un contrôle ou d’un refus de banque. Les décisions courantes suivent ce que les statuts ont fixé. S’ils se taisent, on n’invente pas une majorité de SARL : on revient au contrat et, à défaut, au droit civil des sociétés.</p>
<h2 id="questions">Questions de familles</h2>
${faqBlock(civileFaq)}
${cabinet('Dites ce que la société fera vraiment : louer nu, ou recevoir une clientèle. Le cabinet dit si la forme civile tient. Il ne la transforme pas en SARL par un changement de titre.')}`,
    civileFaq
  ),

  'fiscaliste-dentreprise': page(
    'À qui confier la lecture de l’impôt, et avec quelles pièces',
    'Qui fait lire l’impôt de la société | Felexia Conseils',
    'Un riad de six personnes n’a pas besoin d’un poste à plein temps. Il a besoin de quelqu’un qui lit les échéances et les lettres, sans promettre que l’impôt baissera.',
    `<p>Le gérant d’une SARL à Marrakech demande « un fiscaliste » comme on demande un plombier : vite, et avec la promesse que la facture d’impôt va baisser. Le métier ne s’achète pas comme une pièce détachée. On commence par ce que le dossier contient, et par ce que l’on attend vraiment.</p>
<h2 id="attente">Ce que l’on peut attendre, et ce qui est exclu</h2>
<p>On peut attendre une lecture : quelle règle s’applique à cette activité, quelle échéance approche, quelle pièce manque, quelle lettre mérite une réponse datée. On ne peut pas attendre une promesse de baisse. Le montant vient des chiffres et du texte. Le <a href="/fr/guides/consultant-fiscal/">cadre d’un entretien de conseil</a> le dit déjà. Le <a href="/fr/conseil-fiscal/">service de conseil fiscal</a> du cabinet s’arrête au même endroit : préparer, pas garantir.</p>
<p>Si une lettre de contrôle est déjà là, ce n’est plus une question de création. On répond dans le délai écrit. Si l’affaire est contentieuse, un avocat plaide. Le cabinet ne tient pas la barre.</p>
<h2 id="dedans">Dans l’équipe, ou à l’extérieur</h2>
<p>Un groupe qui dépose plusieurs déclarations par mois, avec des flux entre sociétés, peut justifier une personne dédiée dans l’équipe. Un riad, une société de services de Guéliz, une SARL qui démarre : le volume ne remplit pas un poste. Une lecture aux échéances, par un cabinet, suffit souvent mieux qu’une embauche faite pour « avoir l’air structuré ».</p>
<p>La personne interne et le cabinet externe ne se remplacent pas toujours. L’interne voit le quotidien. L’externe voit la date et la pièce manquante. Les deux échouent s’ils n’ont pas les factures.</p>
<h2 id="sac">Ce que l’on met dans le sac avant le rendez-vous</h2>
<ul>
<li>La forme : personne seule, SARL, SARL à associé unique, autre.</li>
<li>La dernière déclaration et les acomptes déjà versés.</li>
<li>Les contrats qui pèsent : bail, franchise, prestation continue vers l’étranger.</li>
<li>Les courriers reçus, avec l’enveloppe ou la date d’accusé.</li>
</ul>
<p>Sans cela, la réunion parle d’un impôt en général. Le <a href="/fr/guides/fiscalite-au-maroc/">repère général</a> existe déjà pour cette conversation-là. Le rendez-vous, lui, sert le dossier précis.</p>
<h2 id="questions">Questions avant de chercher un nom</h2>
${faqBlock(fiscalisteFaq)}
${cabinet('Décrivez l’activité et dites si une lettre est déjà arrivée. Le cabinet dit s’il peut lire le dossier. Il ne s’annonce pas comme un passe-droit auprès de l’administration.')}`,
    fiscalisteFaq
  ),

  'elaborer-1-budget-au-maroc': page(
    'Un budget qui commence par le calendrier de Marrakech',
    'Un budget calé sur Marrakech | Felexia Conseils',
    'La haute saison, les semaines creuses, les quatre acomptes et le retrait du gérant : une page relue chaque trimestre, pas un fichier qui dort.',
    `<p>Un riad de la médina a fait un « budget annuel » en janvier : le chiffre d’affaires de décembre divisé par douze, recopié sur chaque mois. En août, la caisse ne suit pas, et personne ne comprend pourquoi le fichier avait l’air juste. Le budget utile part du calendrier de la ville, pas d’une division.</p>
<h2 id="saison">D’abord les semaines qui ne se ressemblent pas</h2>
<p>On pose les mois forts, les mois creux, les fêtes, les fermetures voulues. Les recettes d’un hébergement, d’un atelier de Sidi Ghanem ou d’une société de services ne tombent pas au même rythme, mais aucune n’est plate sans qu’on l’ait vérifié. On écrit une hypothèse basse et une hypothèse haute. Une seule colonne « normale » raconte une année qui n’arrivera pas.</p>
<h2 id="sorties">Ensuite ce qui quitte le compte</h2>
<p>Le loyer, les salaires, l’énergie, le linge, les commissions de réservation : ce sont des dépenses de l’activité. Les <a href="/fr/guides/acomptes-provisionnels-dis-au-maroc/">quatre acomptes d’impôt</a> sont des sorties de trésorerie à dates fixes, même quand le mois est creux. Le retrait du gérant, ou la rémunération qu’on lui verse, n’est pas une facture fournisseur. Dans une SARL, cette ligne suit l’impôt des personnes et la trésorerie de la société. On ne la cache pas dans « divers ».</p>
<p>Une personne en <a href="/fr/guides/auto-entrepreneur/">statut d’une personne seule</a> n’a pas ces acomptes de société. Son carnet suit les encaissements et le plafond. Photocopier le budget d’une SARL sur ce carnet mélange deux mondes. Le choix de la forme se fait dans le <a href="/fr/creation-entreprise/">cadrage</a>, pas au milieu de la feuille.</p>
<h2 id="page">Une page, rouverte</h2>
<p>Le document tient sur une page : recettes, dépenses d’activité, impôts datés, rémunération du dirigeant, solde de banque visé. Chaque trimestre, on note l’écart et une seule décision : décaler un achat, tenir le prix, ou revoir l’hypothèse. Quarante onglets que personne n’ouvre ne valent pas cette page.</p>
<p>Le <a href="/fr/conseil-gestion/">conseil en gestion</a> aide à choisir les quelques chiffres qui décident, pas à produire un classeur. Le cabinet ne garantit pas que la saison sera celle du tableau.</p>
<h2 id="questions">Questions de gérants qui ont déjà un fichier</h2>
${faqBlock(budgetFaq)}
${cabinet('Apportez douze mois de banque et le rythme réel de l’activité. Le cabinet monte une page tenable. Il ne promet pas le chiffre de décembre.')}`,
    budgetFaq
  ),

  'tva-export-services-maroc': page(
    'Facturer un travail utilisé hors du pays',
    'Un service utilisé hors du Maroc | Felexia Conseils',
    'Un studio à Guéliz, un client qui utilise les maquettes à Lyon : la taxe locale ne tombe que si l’usage est vraiment ici.',
    `<p>Un studio de Guéliz dessine des identités visuelles. Un client les utilise dans ses boutiques en France. Un autre client, lui aussi français, les utilise pour un riad de la médina. Les deux paient en euros. Une seule des deux opérations peut sortir de la taxe locale. Le passeport ne tranche pas. Le lieu où le travail est utilisé tranche.</p>
<h2 id="trois-faits">Trois faits, ensemble</h2>
<p>Le client est établi dehors. Le service est utilisé dehors. Le paiement arrive sur le compte de la société, par la banque. Si l’un des trois manque, on ne retire pas la taxe « pour être compétitif ». Le guide de la <a href="/fr/guides/territorialite-de-la-tva-ce-quil-faut-retenir/">territorialité</a> pose le cadre. La page sur l’<a href="/fr/guides/exonerations-tva-avec-droit-deduction-article-92/">exonération qui laisse la déduction ouverte</a> dit ce que cette voie change pour les achats du studio.</p>
<p>Le riad du second client est ici. Le travail y est consommé. La facture suit le régime local, même si l’e-mail est rédigé depuis Lyon.</p>
<h2 id="facture-export">Ce que la facture montre, et ce qu’on garde à côté</h2>
<p>La facture décrit la prestation, le client, et le régime retenu. Elle ne porte pas une taxe qui n’est pas due. À côté : le contrat, la preuve de livraison, le relevé bancaire. Ces pièces restent avec la déclaration de la période. Une facture isolée, sans paiement identifiable, ne suffit pas le jour d’une question.</p>
<p>Les outils achetés ici, logiciels et sous-traitance, peuvent rester déductibles quand la voie est la bonne. Si la preuve d’usage à l’étranger s’effondre, la taxe rappelée et la déduction se regardent ensemble.</p>
<h2 id="credit">Le crédit n’est pas une remise au client suivant</h2>
<p>Déduire sans facturer de taxe peut créer un crédit. Il se demande dans un dossier distinct, avec ses délais. Le guide du <a href="/fr/guides/le-remboursement-de-credit-de-tva-au-maroc/">remboursement</a> décrit cette demande. On ne le « règle » pas en offrant une ristourne hors facture à un client local.</p>
<p>Le change suit la même discipline : l’encaissement est celui de la société. Un associé qui vit à l’étranger ne fait pas transiter le prix par son compte personnel. Le <a href="/fr/guides/mre-etranger/">cadre d’une activité suivie depuis l’étranger</a> rappelle déjà que les flux et la société ne se confondent pas.</p>
<h2 id="questions">Questions de studios et de conseils</h2>
${faqBlock(exportFaq)}
${cabinet('Décrivez où le livrable est utilisé, pas seulement la nationalité du client. Le cabinet dit si la facture peut sortir sans taxe locale. Il ne signe pas la preuve à la place de la banque.')}`,
    exportFaq
  ),

  'recruter-un-salarie-etranger': page(
    'Faire venir quelqu’un pour la saison, avant le premier service',
    'Embaucher quelqu’un de l’étranger | Felexia Conseils',
    'Un chef pour l’hiver à Marrakech : d’abord le poste proposé localement, ensuite l’autorisation, ensuite la caisse. Pas l’inverse.',
    `<p>Un riad de la médina veut un chef venu d’Espagne, de novembre à avril. La personne a un billet et un visa de visiteur. Le gérant compte la mettre au passe le soir de l’arrivée, « le temps des papiers ». Cet ordre-là est celui qui crée l’amende et le salarié sans couverture. L’autorisation se demande avant le premier service.</p>
<h2 id="ordre">L’ordre des papiers</h2>
<p>L’employeur propose d’abord le poste sur le marché local et obtient l’attestation qui le constate, en principe auprès de l’opérateur public de l’emploi. Ensuite le contrat est visé par l’autorité chargée du travail. Ensuite seulement la personne travaille. Le titre de séjour suit son propre calendrier : il ne remplace pas le visa du contrat. Le <a href="/fr/guides/contrat-de-travail-au-maroc/">contrat</a> est un contrat de droit marocain, pas une traduction d’un modèle étranger collée en annexe.</p>
<p>Certaines fonctions ont un chemin plus court. La liste se lit la semaine de l’embauche. On ne la récite pas d’après une saison ancienne, et on ne l’étend pas à un poste qui n’y figure pas.</p>
<h2 id="comme-les-autres">Ensuite, les mêmes gestes que pour toute embauche</h2>
<p>La personne entre dans la <a href="/fr/guides/declaration-cnss-maroc/">déclaration sociale</a> dès qu’elle est payée. Le bulletin, les heures, le repos : rien de tout cela ne devient optionnel parce que le passeport est étranger. Payer « en espèces jusqu’aux papiers » laisse un trou dans la liste et un salaire sans trace.</p>
<p>L’impôt sur le salaire dépend du travail fait ici et de la situation de la personne. On ne promet pas une exonération parce que le contrat a été signé à l’étranger. Les seuils se vérifient l’année du paiement. Ils ne sont pas figés ici.</p>
<h2 id="fin-saison">La fin de saison est une date, pas une impression</h2>
<p>Le terme du contrat, le renouvellement et le départ se préparent avant avril. Un renouvellement est une nouvelle demande, pas une reconduction silencieuse. La sortie se déclare à la caisse. Garder la personne « encore deux semaines » après l’échéance de l’autorisation remet le dossier à zéro, du mauvais côté.</p>
<p>Un groupe qui mute un salarié vers une filiale marocaine suit le même principe, avec en plus le lien entre les sociétés. Ce n’est pas un détachement improvisé sur un billet d’avion. Le <a href="/fr/investir-au-maroc/">cadrage d’une implantation</a> se fait avant le transfert, pas après le premier salaire.</p>
<h2 id="questions">Questions avant d’acheter le billet</h2>
${faqBlock(etrangerFaq)}
${cabinet('Dites le poste, la durée et si quelqu’un ici a déjà été cherché. Le cabinet ordonne les demandes. Il ne délivre ni l’attestation, ni le visa du contrat.')}`,
    etrangerFaq
  ),

  'audit-social': page(
    'Passer le dossier social en revue avant l’hiver',
    'Relire le social avant l’hiver | Felexia Conseils',
    'Contrats, effectif, repos, règlement intérieur : une lecture du riad en octobre, distincte du contrôle des chiffres de paie.',
    `<p>La relecture des bulletins, c’est une chose : elle se fait dans le guide qui <a href="/fr/guides/audit-paie-checklist-cnss/">compare la paie et la liste déclarée</a>. Ici, on élargit. En octobre, avant que l’équipe double, on marche dans l’établissement et on demande si le dossier social décrit encore la réalité.</p>
<h2 id="effectif">L’effectif qu’on ne mesure pas le jour le plus calme</h2>
<p>On compte les personnes habituelles, pas le mardi creux de septembre. Les extras qui reviennent chaque haute saison comptent dans la vie de l’établissement. Cet effectif dit si un <a href="/fr/guides/reglement-interieur-entreprise-maroc/">règlement intérieur</a> est obligatoire, si des représentants du personnel entrent dans le paysage, et si les affichages dus sont en place. On ne choisit pas le mois qui arrange le seuil.</p>
<h2 id="temps">Le temps de travail, vu du planning et non du souvenir</h2>
<p>Le planning affiché, le repos hebdomadaire, les heures au-delà de la durée, les jours de fête travaillés : on les compare à ce que les gens ont vraiment fait en août. Le guide des <a href="/fr/guides/heures-supplementaires-maroc/">heures majorées</a> donne la grille. Une prime de saison versée en liquide, absente du bulletin, est un écart social autant qu’un écart de paie.</p>
<p>Les jeunes, les stagiaires, les personnes étrangères : chacun a son écrit. L’absence d’écrit ne les fait pas sortir du droit.</p>
<h2 id="lieux">Les lieux et les registres</h2>
<p>L’infirmerie ou la boîte à pharmacie, les issues, le registre d’accidents s’il a lieu d’être : on les voit, on ne les coche pas depuis le bureau de Guéliz. Un accident se déclare selon son régime propre. Cette page ne le décrit pas. Elle vérifie seulement que le registre n’est pas une chemise vide.</p>
<p>La caisse sociale reçoit une liste cohérente avec ces personnes. Les <a href="/fr/guides/sanctions-penalites-cnss-maroc/">suites d’un écart</a> ne se devinent pas à l’avance. Mieux vaut corriger en octobre qu’expliquer en mars.</p>
<h2 id="suite">Ce que l’on fait de la liste</h2>
<p>Chaque écart a un responsable et une date : contrat à faire signer, déclaration à compléter, horaire à réécrire. Le <a href="/fr/conseil-gestion/">conseil en gestion</a> peut tenir ce suivi avec l’employeur. Le cabinet ne remplace pas l’autorité du travail, et une relecture interne n’est pas un quitus.</p>
<h2 id="questions">Questions d’octobre</h2>
${faqBlock(socialFaq)}
${cabinet('Dites l’effectif des mois forts et des mois creux. Le cabinet dresse les écarts de dossier. Il ne délivre pas un certificat de conformité.')}`,
    socialFaq
  ),

  'regime-fiscal-startups-pme-maroc': page(
    'Une jeune société paie d’abord ce que le texte lui demande',
    'Jeune société, pas un régime magique | Felexia Conseils',
    'Le mot startup ne crée pas un taux. L’allègement, s’il existe, dépend de l’activité, de la date, et parfois d’un agrément.',
    `<p>Trois associés ouvrent à Guéliz une SARL qui écrit des logiciels. Quelqu’un leur a dit qu’une « startup » ne paie pas l’impôt pendant cinq ans. Ils s’apprêtent à ne pas déclarer. Le mot sur la vitre n’est pas un régime. Une société nouvelle déclare, et elle ne décroche un allègement que si le texte de son année, et parfois un agrément, le disent pour son activité.</p>
<h2 id="activite">L’activité d’abord, l’étiquette ensuite</h2>
<p>Les mesures qui allègent l’impôt des sociétés nouvelles visent souvent des activités précises, industrielles ou listées, avec une date de début et des conditions d’effectif ou d’investissement. Un studio, un riad, une société de conseil n’y entrent pas par ressemblance. On lit la loi de finances de l’année du premier exercice, et on n’y colle pas un taux trouvé dans un tableau ancien. Les taux ne sont pas recopiés ici.</p>
<p>La <a href="/fr/guides/charte-investissement-maroc-2023/">charte portée par la loi n° 03-22</a> est une autre porte : des projets, parfois une convention, un suivi. Elle ne se confond pas avec le régime ordinaire d’une petite SARL de services. La place financière de Casablanca, décrite dans le guide <a href="/fr/guides/casablanca-finance-city-cfc/">qui lui est propre</a>, est encore une autre porte. Un riad et une équipe de développeurs n’y entrent pas parce que l’anglais est sur les cartes de visite.</p>
<h2 id="quand-meme">Ce qui reste dû, même sans allègement</h2>
<p>La société a un identifiant, un siège, une déclaration de résultat, et des <a href="/fr/guides/acomptes-provisionnels-dis-au-maroc/">acomptes</a> quand l’année précédente en crée. Le calcul suit le guide de l’<a href="/fr/guides/calcul-de-limpot-sur-les-societes/">impôt de la société</a>. Dès le premier salaire, la caisse sociale s’ouvre. Aucun dossier d’aide ne suspend ces gestes.</p>
<p>Passer d’un <a href="/fr/guides/auto-entrepreneur/">statut d’une personne seule</a> à une SARL n’est pas une « option jeune entreprise ». C’est une autre personne, un autre impôt, un autre patrimoine. On le prépare dans le <a href="/fr/creation-entreprise/">cadrage de création</a>, avant de facturer au nouveau nom.</p>
<h2 id="questions">Questions de fondateurs pressés</h2>
${faqBlock(startupFaq)}
${cabinet('Décrivez l’activité réelle et la date du premier exercice. Le cabinet dit si un texte d’allègement peut seulement être lu. Il ne promet pas une exonération.')}`,
    startupFaq
  ),

  'assemblee-generale-ordinaire-annuelle-sa': page(
    'L’assemblée qui arrête les comptes d’une société anonyme',
    'L’assemblée qui arrête les comptes | Felexia Conseils',
    'Dans les six mois de la clôture : convocation, quorum, rapport s’il est dû, compte rendu, puis dépôt. Un fil de messagerie n’est pas cette séance.',
    `<p>Une société anonyme qui exploite une unité à Sidi Ghanem clôture au 31 décembre. En mai, les actionnaires n’ont toujours pas vu les comptes. Le directeur financier propose « un accord par messages, pour aller vite ». La loi sur la société anonyme demande une assemblée ordinaire annuelle. Elle approuve les comptes, l’affectation du résultat, et elle entend ce qui doit l’être. Elle ne se tient pas dans une conversation.</p>
<h2 id="delai">Six mois, puis un délai d’invitation</h2>
<p>L’assemblée se réunit dans les six mois de la clôture. On n’attend pas l’automne. L’invitation part assez tôt : la loi demande au moins quinze jours. Elle dit le jour, l’heure, le lieu, et l’ordre du jour. Les statuts peuvent organiser une séance à distance. Ils ne dispensent pas de l’invitation ni du compte rendu.</p>
<p>Au premier appel, le quart des actions qui ont le droit de vote doit être représenté. Si ce quart n’est pas là, une seconde séance peut se tenir avec ceux qui sont venus. Les résolutions se prennent à la majorité des voix des actionnaires présents ou représentés. On ne recopie pas ces seuils sur une SARL : le guide de la <a href="/fr/guides/societe-anonyme-au-maroc/">société anonyme</a> rappelle que la forme commande la règle.</p>
<h2 id="dossier-ago">Ce que les actionnaires ont entre les mains</h2>
<p>Les comptes, le rapport de gestion, et, quand la loi ou les statuts l’exigent, le rapport de la personne chargée du contrôle des comptes. Voter sans ce rapport, lorsqu’il est dû, fragilise la séance. Les conventions entre la société et ses dirigeants se présentent aussi : on ne les découvre pas l’année suivante dans un virement.</p>
<p>L’affectation du résultat — réserve, report, distribution — est une décision de cette assemblée, pas une habitude du dirigeant. Une distribution se décide sur un bénéfice distribuable, après la réserve que la loi impose. Le guide du <a href="/fr/guides/calcul-de-limpot-sur-les-societes/">calcul de l’impôt</a> ne fixe pas ce partage : il éclaire seulement ce que la société a déjà dû.</p>
<h2 id="apres-ago">Après la séance, le dépôt</h2>
<p>On signe la feuille de présence et le compte rendu. Puis on dépose les comptes au greffe dans le délai légal. Oublier le dépôt alors que le vote a eu lieu laisse la société visible comme muette. Le <a href="/fr/legal-advisory/">cadrage juridique</a> aide à caler ces dates. Il ne vote pas à la place des actionnaires, et il ne remplace pas le contrôleur des comptes quand celui-ci est requis.</p>
<h2 id="questions">Questions d’actionnaires éloignés</h2>
${faqBlock(agoFaq)}
${cabinet('Dites la date de clôture et si un contrôle des comptes est exigé. Le cabinet prépare l’ordre du jour et la liste des pièces. Il ne tient pas la séance à votre place.')}`,
    agoFaq
  ),

  'nearshoring-strategies-externalisation': page(
    'Installer une équipe à Marrakech pour un groupe étranger',
    'Une équipe locale pour un groupe | Felexia Conseils',
    'Huit personnes à Guéliz qui répondent à des clients européens : une SARL, une succursale, ou un fournisseur. Aucune de ces voies n’efface le droit du travail ni l’impôt d’ici.',
    `<p>Un groupe belge veut huit personnes à Guéliz pour répondre à ses clients, en français, sur le fuseau de l’Europe. On lui a parlé d’une « stratégie » comme si le mot dispensait de choisir une forme. Le mot ne crée ni l’employeur, ni l’impôt, ni le contrat. Trois voies concrètes se comparent, avant le premier recrutement.</p>
<h2 id="trois-voies">Trois voies, trois dossiers</h2>
<p>Une SARL marocaine, détenue par le groupe, embauche selon le droit d’ici, déclare à la caisse, et paie l’impôt sur son propre résultat. C’est le chemin le plus lisible quand l’équipe doit durer. Le <a href="/fr/creation-entreprise/">cadrage de création</a> et la page <a href="/fr/investir-au-maroc/">investissement</a> servent à le poser, y compris pour un fondateur qui ne vit pas ici.</p>
<p>Une <a href="/fr/guides/succursale-au-maroc/">succursale</a> ne crée pas une seconde personne morale : c’est la société étrangère, présente ici. L’immatriculation, l’impôt de l’établissement et les contrats de travail marocains restent. On ne la choisit pas seulement parce que le mot est plus court.</p>
<p>Un fournisseur local, déjà constitué, facture une prestation. Le groupe n’est pas l’employeur. Il le devient dans les faits si c’est lui qui choisit, dirige et sanctionne les personnes au quotidien. Le contrat doit dire la réalité, pas un habillage.</p>
<h2 id="prix-groupe">Le prix entre sociétés liées</h2>
<p>Si la SARL facture le groupe, ou si le groupe refacture des coûts, le prix entre parties liées doit pouvoir s’expliquer. Le guide des <a href="/fr/guides/prix-de-transfert-au-maroc/">prix entre sociétés liées</a> dit quelles pièces garder. Une marge ronde, sans méthode, est le premier point qu’un contrôle ouvre.</p>
<h2 id="portes">Les portes qui ne s’ouvrent pas toutes seules</h2>
<p>La place financière de Casablanca et les régimes liés à des activités de services exportés ont leurs conditions. Le guide <a href="/fr/guides/casablanca-finance-city-cfc/">de cette place</a> et celui de l’<a href="/fr/guides/offshoring-de-services-au-maroc/">externalisation de services</a> se lisent avant d’annoncer un taux à la maison mère. Une équipe de huit, dans un bureau de Guéliz, n’y entre pas parce qu’elle parle au téléphone avec Bruxelles.</p>
<p>Les personnes embauchées ont des contrats marocains, un repos, une déclaration. Le guide pour <a href="/fr/guides/recruter-un-salarie-etranger/">faire venir quelqu’un de l’étranger</a> ne concerne que ceux qui n’ont pas déjà le droit de travailler ici. L’équipe locale, elle, se déclare comme n’importe quelle équipe.</p>
<h2 id="questions">Questions venues du siège</h2>
${faqBlock(equipeFaq)}
${cabinet('Dites qui emploiera, qui facturera, et où le risque doit rester. Le cabinet compare les trois voies. Il n’ouvre pas la société à la place du greffe.')}`,
    equipeFaq
  ),

  'sanctions-penalites-tva-maroc': page(
    'Trois notes différentes quand la taxe est en retard',
    'Trois notes quand la taxe tarde | Felexia Conseils',
    'Déposer tard, payer tard, ou déduire à tort : ce ne sont pas les mêmes majorations, et leurs pourcentages se lisent le jour du manquement.',
    `<p>Une société de Guéliz a déposé sa déclaration de mars avec deux semaines de retard, puis a payé encore plus tard, et découvre qu’une facture d’un fournisseur ne donnait pas droit à déduction. Trois sujets. Une seule « pénalité globale » additionnée de mémoire mélange des lignes que l’administration, elle, sépare.</p>
<h2 id="deux-retards">Déposer tard n’est pas payer tard</h2>
<p>Le dépôt hors délai a sa majoration. Le paiement hors délai a la sienne, souvent un intérêt qui court avec le temps. Les pourcentages sont ceux du texte le jour du retard. Les recopier ici les figerait. On lit la déclaration, la date d’accusé, la date de virement. Le guide des <a href="/fr/guides/obligations-declaratives-tva-maroc/">déclarations</a> rappelle le calendrier ordinaire. Il ne calcule pas la note de retard à votre place.</p>
<p>Régulariser avant toute lettre n’est pas répondre à une lettre déjà partie. On garde les deux chronologies. Une rectification spontanée se fait sur la période concernée, avec le détail, pas par un avoir opaque au mois suivant.</p>
<h2 id="facture-fausse">La facture qui a fait déduire à tort</h2>
<p>Une taxe récupérée sur une pièce insuffisante, ou sur une opération qui n’ouvrait pas droit, se reverse. Ce n’est pas la même ligne que le retard. Le guide des <a href="/fr/guides/deductions-tva-maroc/">déductions</a> aide à trier. On joint la facture et le motif, on ne « laisse courir » en espérant la prescription.</p>
<p>La prescription existe. Elle se compte selon le code, à partir des déclarations réellement déposées. Un souvenir de délai, lu quelque part, ne se substitue pas à cette lecture.</p>
<h2 id="fraude">L’erreur n’est pas la dissimulation</h2>
<p>Une case inexacte se corrige. Une dissimulation — factures absentes, recettes tenues dehors, opposition au contrôle — ouvre une autre voie, qui peut devenir pénale. On ne qualifie pas l’une avec les mots de l’autre, ni pour se rassurer, ni pour dramatiser. Si une lettre de contrôle est déjà là, la page sur <a href="/fr/guides/audit-fiscal-au-maroc/">la réponse à un contrôle</a> prend le relais. On ne négocie pas une amende qui n’a pas été notifiée.</p>
<h2 id="questions">Questions au moment du retard</h2>
${faqBlock(penalitesFaq)}
${cabinet('Apportez l’accusé de dépôt et la preuve de virement. Le cabinet sépare les lignes. Il ne fixe pas le pourcentage à la place du texte.')}`,
    penalitesFaq
  ),

  'audit-fiscal-au-maroc': page(
    'Quand la lettre de contrôle arrive à Marrakech',
    'La lettre de contrôle est arrivée | Felexia Conseils',
    'La lettre nomme les années et l’impôt. On répond dans son délai, avec les pièces demandées. On ne réécrit pas les livres la semaine même.',
    `<p>Le gérant d’une SARL de l’Agdal trouve une lettre qui vise deux années et la taxe sur son activité. Le premier réflexe est de rappeler « pour arranger », ou de refaire les journaux dans le week-end. Les deux réflexes abîment le dossier. On lit qui signe, ce qui est visé, et quelle date limite est écrite.</p>
<h2 id="deux-formes">Deux examens qui ne préparent pas le même carton</h2>
<p>Parfois le service relit des déclarations depuis ses bureaux. Parfois il vient aux livres : journaux, factures, banque. La lettre dit laquelle de ces voies est ouverte. Préparer un carton de factures pour une simple relecture de déclaration, ou n’apporter qu’un tableau pour un examen des livres, rate la demande. Le guide <a href="/fr/guides/controle-fiscal-au-maroc-ce-quil-faut-savoir/">déjà utile sur le contrôle</a> complète cette lecture. Ici, on s’arrête au premier tri.</p>
<h2 id="delai-lettre">Le délai de la lettre est le délai</h2>
<p>On accuse réception, on rassemble ce qui est demandé, on répond dans le temps écrit. Une demande de délai, si elle a un sens, se formule avant l’échéance, pas le lendemain. Le <a href="/fr/conseil-fiscal/">conseil fiscal</a> peut ordonner les pièces et assister à la réunion. Il ne remplace pas l’agent, et il ne promet pas le résultat. Si l’affaire devient un litige devant le juge, un avocat plaide.</p>
<h2 id="ne-pas">Ce qu’on ne fait pas la semaine de la lettre</h2>
<p>On ne réécrit pas un journal. On ne fait pas disparaître des factures. On ne paie pas « quelque chose » sans savoir quelle ligne est discutée. Si une erreur est réelle — une déduction de trop, un encaissement oublié — on la décrit, avec la pièce, et on voit si une régularisation est encore le bon geste. Les <a href="/fr/guides/sanctions-penalites-tva-maroc/">trois notes de retard ou d’erreur</a> ne se règlent pas par un chèque rond.</p>
<p>Le gérant qui vit à l’étranger désigne qui ouvre le courrier du siège. Une lettre restée dans une <a href="/fr/guides/domiciliation-marrakech/">boîte de domiciliation</a> non lue mange le délai toute seule.</p>
<h2 id="questions">Questions le jour de la lettre</h2>
${faqBlock(controleFaq)}
${cabinet('Envoyez la lettre, pas le classeur entier. Le cabinet dit ce qui est demandé et pour quand. Il ne répond pas à l’administration sans vous.')}`,
    controleFaq
  ),

  'etat-explicatif-de-lorigine-du-deficit': page(
    'Expliquer d’où vient la perte, pièce à pièce',
    'D’où vient la perte déclarée | Felexia Conseils',
    'Le patio refait, la dépense personnelle, la provision refusée : la déclaration de perte s’accompagne d’une note qui relie les comptes au chiffre fiscal.',
    `<p>Une SARL qui ouvre un riad dans la médina termine sa première année avec un gros chiffre négatif. Une partie vient du patio reconstruit, une partie des mois sans clients, une partie d’achats qui sont en réalité ceux du gérant. Déposer une case négative, sans dire d’où elle vient, c’est inviter une question. Le code demande une note quand le résultat fiscal est une perte. L’article 20 est le siège de cette demande. La note n’est pas la déclaration : elle l’accompagne.</p>
<h2 id="pont">Le pont entre les comptes et le chiffre fiscal</h2>
<p>On part du résultat des comptes. On ajoute ce que le texte n’accepte pas en charge. On retire ce qui n’est pas encore une charge, parce que c’est un actif. On arrive au chiffre qui entre dans la déclaration. Le guide qui distingue le <a href="/fr/guides/passage-resultat-fiscal-is-maroc/">résultat des comptes et le résultat fiscal</a> décrit ce pont. La note le rend lisible pour cette année-là, avec des montants et des pièces, pas avec une phrase unique « démarrage difficile ».</p>
<h2 id="ce-qui-sort">Ce qui sort souvent, dans un dossier de Marrakech</h2>
<ul>
<li>Les travaux qui construisent ou améliorent le local : un actif, étalé, pas une perte sèche. Les factures du patio se classent avant d’écrire le mot déficit.</li>
<li>Les dépenses personnelles du gérant, voyages ou maison : elles ne sont pas une charge de la société. Le guide des <a href="/fr/guides/charges-non-deductibles-is-maroc/">charges que le texte refuse</a> aide à les nommer.</li>
<li>Une provision comptée « par prudence », sans le risque que le texte exige : elle revient dans le résultat fiscal.</li>
<li>Un amortissement plus rapide que la durée admise : l’écart se réintègre.</li>
</ul>
<p>Les vrais mois sans clients, les salaires payés, le loyer du local : eux peuvent rester une perte, s’ils sont appuyés de pièces. On ne les noie pas dans le chantier.</p>
<h2 id="report">Expliquer n’est pas reporter</h2>
<p>Le droit de reporter la perte sur les années suivantes a sa durée et ses limites, lues l’année du dépôt. La note ne les allonge pas. Le guide des <a href="/fr/guides/is-deficits-reportables/">pertes reportables</a> traite cette suite. Ici, on s’arrête à l’explication jointe au dépôt. La déclaration annuelle et les <a href="/fr/guides/acomptes-provisionnels-dis-au-maroc/">acomptes</a> de l’année d’après se lisent après, pas à la place de la note.</p>
<h2 id="questions">Questions de première année</h2>
${faqBlock(deficitFaq)}
${cabinet('Apportez la balance et les factures du chantier. Le cabinet sépare l’actif, le privé et la perte d’exploitation. Il ne signe pas la déclaration à votre place.')}`,
    deficitFaq
  ),

  'detaxe-taxe-free-au-maroc': page(
    'Le tapis que le visiteur emporte dans l’avion',
    'Le tapis que le visiteur emporte | Felexia Conseils',
    'Une vente à un visiteur qui quitte le pays n’est ni une ristourne inventée le matin, ni une exportation de la société.',
    `<p>Une boutique de la médina vend un tapis à une visiteuse qui repart le lendemain par l’aéroport de Marrakech. Elle demande « la détaxe ». Le vendeur s’apprête à baisser l’étiquette de vingt pour cent. Ce geste-là n’est pas le dispositif. Le dispositif, quand la boutique y est admise, suit une facture, un départ, et un visa de douane. Sans ces trois éléments, la vente est une vente ordinaire.</p>
<h2 id="qui-part">Qui peut seulement poser la question</h2>
<p>La personne ne réside pas ici et elle emporte le bien hors du territoire. Un client qui vit à Guéliz, même s’il voyage souvent, n’est pas ce cas. Un visiteur qui consomme sur place — un repas, une nuitée — n’emporte pas un bien : le guide de la <a href="/fr/guides/territorialite-de-la-tva-ce-quil-faut-retenir/">territorialité</a> rappelle que l’usage local reste local. Le passeport sur le comptoir ne suffit pas. Le bien doit sortir.</p>
<h2 id="boutique">La boutique entre dans le dispositif, ou elle n’y est pas</h2>
<p>Seuls les vendeurs admis peuvent établir la pièce qui ouvre une restitution. Une boutique qui n’a pas fait cette démarche vend avec sa facture habituelle et ne promet rien à l’aéroport. Promettre un remboursement que la douane ne confirmera pas se termine en litige, souvent en espèces, sur le pas de la porte.</p>
<p>Le minimum d’achat, les biens exclus et le délai pour sortir se lisent dans les règles du dispositif le jour de la vente. Les recopier ici les daterait. On les vérifie avant d’annoncer un chiffre au client.</p>
<h2 id="pas-export">Ce n’est pas l’exportation de la société</h2>
<p>L’exportation, c’est la société qui vend hors du pays, avec ses preuves à elle. Ici, c’est un visiteur qui achète et qui part. Les deux ne se compensent pas dans la déclaration. La taxe payée par la boutique sur l’achat du tapis suit son régime propre, décrit avec les <a href="/fr/guides/deductions-tva-maroc/">déductions</a>. La restitution éventuelle au visiteur n’efface pas cette ligne.</p>
<p>La facture est au nom du visiteur, avec le bien identifié. Un ticket sans nom, repris le soir à l’hôtel, ne se transforme pas en dossier de douane. Le <a href="/fr/conseil-fiscal/">conseil fiscal</a> peut dire si la boutique a intérêt à entrer dans le dispositif. Il n’appose pas le visa de douane, et il ne promet pas la restitution.</p>
<h2 id="questions">Questions de comptoir</h2>
${faqBlock(detaxeFaq)}
${cabinet('Dites si la boutique est déjà admise au dispositif, et ce qui est vendu. Le cabinet distingue la vente au visiteur et l’exportation. Il ne fixe pas un pourcentage de remise.')}`,
    detaxeFaq
  )
};
