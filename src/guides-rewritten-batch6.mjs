// Sixth batch. Stable rules of company, labour and tax law are named.
// Rates, ceilings and dirham amounts that move with a finance law or a decree are not copied.
const phone = 'Téléphone/WhatsApp : 06 61 40 03 52';

function page(title, seoTitle, description, html, faq) {
  return {title, seoTitle, excerpt: description, metaTitle: title, metaDescription: description, html, faq, modifiedDate: '2026-12-17'};
}

function faqBlock(items) {
  return items.map(item => `<details><summary>${item.question}</summary><p>${item.answer}</p></details>`).join('\n');
}

const cabinet = extra => `<h2 id="cabinet">Ce que le cabinet prépare, et où il s’arrête</h2><p>${extra} Felexia Conseils est un cabinet privé à Marrakech, expérience depuis 2013. Il range les pièces et les questions. Il ne signe pas à la place du gérant, il ne dépose pas à la place de l’administration, et il ne fixe pas un impôt à la place du texte. ${phone}</p><p><a href="/fr/contact/">Écrire au cabinet</a> avec l’activité, la forme déjà choisie ou encore ouverte, et les pièces déjà réunies.</p>`;

const reformeFaq = [
  {question: 'La caisse du riad peut-elle garder les anciens pourcentages « le temps de voir » ?', answer: 'Non. Le mois de l’opération commande. Une nuitée encaissée avec un pourcentage qui n’existe plus sur le texte de l’année est une facture fausse, même si le client a payé sans discuter.'},
  {question: 'Deux activités dans la même SARL portent-elles forcément le même pourcentage ?', answer: 'Non. L’hébergement, la location nue et une vente d’objet ne se qualifient pas ensemble. On ouvre le texte pour chaque opération, puis on regarde si la déduction d’amont suit.'},
  {question: 'Un crédit apparu pendant le changement de barème se rembourse-t-il tout seul ?', answer: 'Non. Le report sur les mois suivants est le geste ordinaire. La demande de restitution est une procédure, avec un dossier et un délai. On ne l’attend pas comme un virement automatique.'},
  {question: 'Le gérant qui vit à l’étranger peut-il laisser l’ancien paramètre jusqu’à son retour ?', answer: 'Non. La saison continue sans lui. Quelqu’un sur place, avec un pouvoir réel, met à jour la caisse et les déclarations. Le retour en avion n’est pas une date fiscale.'}
];

const quitusFaq = [
  {question: 'Le quitus de la caisse sociale remplace-t-il celui du fisc ?', answer: 'Non. La caisse sociale et le fisc ne signent pas le même papier. Un départ définitif peut demander les deux, selon ce qui est encore ouvert. L’un ne ferme pas l’autre.'},
  {question: 'Partir trois mois en France, est-ce un départ définitif ?', answer: 'Non. Une absence, même longue, n’est pas une installation ailleurs. Le papier dont il est question ici vise la personne qui quitte le Maroc pour s’établir dehors. On ne le demande pas « au cas où » avant un simple voyage.'},
  {question: 'Le cousin qui reste à Guéliz peut-il retirer le papier sans mandat ?', answer: 'Non. Si la personne est déjà partie, il faut un pouvoir écrit, précis, et des pièces que l’administration peut lire. Un message vocal ne donne pas le droit de signer à sa place.'},
  {question: 'La SARL qui continue doit-elle aussi ce papier, parce que le gérant s’en va ?', answer: 'Non. Le papier est celui de la personne. La société, elle, reste imposable ici tant qu’elle n’est pas dissoute et liquidée. On ne mélange pas les deux dossiers.'}
];

const fauteFaq = [
  {question: 'Une dispute sur WhatsApp, le soir même, suffit-elle à rompre le contrat ?', answer: 'Non. On décrit le fait, on entend la personne, on écrit la décision. Coller l’étiquette « faute » pour éviter de payer ne tient pas le jour où l’inspection ou le conseil du salarié relit la chronologie.'},
  {question: 'Le salarié peut-il venir à l’entretien avec quelqu’un ?', answer: 'Quand le code le prévoit, oui : un délégué du personnel ou un représentant du syndicat qu’il choisit, s’il en existe dans l’entreprise. Refuser cette présence, alors qu’elle est ouverte, abîme la procédure.'},
  {question: 'Une faute qualifiée de grave efface-t-elle toutes les sommes ?', answer: 'Seulement si la qualification tient et si la procédure a été tenue. Le préavis et l’indemnité liée à l’ancienneté ne se retirent pas par une formule dans la lettre. Le guide du calcul reste à part.'},
  {question: 'Le gérant qui est à Lyon peut-il faire tenir l’entretien par un ami, sans pouvoir ?', answer: 'Non. La personne qui mène l’entretien doit avoir le pouvoir de le faire, et les délais courent quand même. Une procuration floue, envoyée la veille, ne répare pas un entretien manqué.'}
];

const factureFaq = [
  {question: 'Une photo de ticket, au nom du gérant, suffit-elle pour le gasoil du riad ?', answer: 'Non. La pièce doit être au nom de la société, décrire l’achat, et se rattacher à l’activité. Le ticket de la voiture familiale, même utilisé un matin pour aller à l’aéroport, ne devient pas une charge de la SARL.'},
  {question: 'Payer en espèces est-il interdit ?', answer: 'Non, dans la limite que le texte fixe pour l’année. Au-delà, la dépense peut revenir dans le résultat, même si le fournisseur a bien livré. On ne retient pas un plafond appris de mémoire.'},
  {question: 'Peut-on jeter les factures au bout de deux saisons ?', answer: 'Non. Le contrôle et le code de commerce regardent plus loin qu’une saison. Un classeur plein n’est pas une raison de détruire. On archive, y compris les fichiers, de façon à pouvoir ressortir la pièce.'},
  {question: 'Une facture « refaite » par le fournisseur après la livraison règle-t-elle le problème ?', answer: 'Parfois elle complète une mention manquante, si elle dit vrai. Une facture inventée pour un achat qui n’a pas eu lieu est une fausse pièce. Le cabinet refuse de la classer.'}
];

const lotsFaq = [
  {question: 'Partager un terrain familial entre trois enfants est-ce un lotissement commercial ?', answer: 'Pas par principe. On regarde si l’opération est habituelle, si des travaux de desserte sont faits, et si des lots sont vendus au public. Un partage familial unique n’est pas le métier d’un lotisseur.'},
  {question: 'Faire tracer une piste et amener l’eau change-t-il le dossier ?', answer: 'Souvent, oui. Viabiliser pour revendre n’est plus la même histoire qu’une vente d’un champ en l’état. On qualifie avant de poser un pourcentage, et avant de « déclarer pour être tranquille ».'},
  {question: 'Le propriétaire qui fait faire les travaux par une entreprise reste-t-il en dehors ?', answer: 'Pas forcément. Confier la pelleteuse à un tiers ne déplace pas l’opération si c’est lui qui vend les lots. On suit qui encaisse, pas seulement qui conduit l’engin.'},
  {question: 'Le pourcentage se choisit-il au plus bas, parce que c’est de la terre ?', answer: 'Non. Le taux est celui de l’opération, le mois où elle est faite. Cette page ne le fige pas. Une terre et un lot viabilisé ne se lisent pas avec le même réflexe.'}
];

const risquesFaq = [
  {question: 'Une SARL de douze personnes doit-elle un comité et un registre des risques ?', answer: 'Pas par une obligation générale qui viserait toutes les petites sociétés. Les banques et les sociétés cotées ont d’autres cadres. Un riad, lui, a besoin d’une page claire, pas d’un organigramme.'},
  {question: 'Mettre « tout va bien » sur la page suffit-il ?', answer: 'Non. On nomme ce qui peut arrêter la saison, qui le surveille, et quoi faire le jour où cela arrive. Une page vide rassure seulement celui qui l’a écrite.'},
  {question: 'Le tableau remplace-t-il l’assurance et les déclarations ?', answer: 'Non. Il montre ce qu’on a choisi de surveiller. L’assurance du local, la caisse sociale et les dépôts fiscaux restent à faire. Le tableau ne les dépose pas.'},
  {question: 'Le gérant absent peut-il remplir la page une fois par an, depuis l’étranger ?', answer: 'Il peut la relire. Quelqu’un sur place doit pouvoir dire si le bail, la caisse ou la personne clé ont bougé. Une relecture annuelle, sans saison, arrive trop tard.'}
];

const banqueFaq = [
  {question: 'Toute ligne du relevé porte-t-elle la même taxe ?', answer: 'Non. Un intérêt, une commission de carte, un crédit-bail et un produit participatif ne sont pas le même geste. On qualifie la ligne avant de la passer en charge, et avant de récupérer quoi que ce soit.'},
  {question: 'La taxe inscrite par la banque se récupère-t-elle comme celle d’un fournisseur de linge ?', answer: 'Pas par habitude. Beaucoup de frais financiers n’ouvrent pas la déduction de la même façon qu’un achat ordinaire. On lit le texte de l’opération, on ne coche pas « récupérable » parce que le montant est sur le relevé.'},
  {question: 'Un crédit pour les travaux du riad change-t-il la règle ?', answer: 'Le crédit finance les travaux. Il n’efface pas la question sur les intérêts et les commissions. Les travaux, eux, suivent leur propre pièce, au nom de la société.'},
  {question: 'Le pourcentage des frais bancaires est-il écrit ici ?', answer: 'Non. Il se lit le mois où la banque facture. Deux lignes du même relevé peuvent ne pas porter le même traitement. On ne fige pas un chiffre pour « aller plus vite ».'}
];

const dafFaq = [
  {question: 'Le gérant qui tient le tableur a-t-il déjà ce rôle ?', answer: 'Il a une lecture. Le rôle commence quand quelqu’un dit, chaque mois, ce qui s’écarte de prévu et quelle décision en sort. Un fichier ouvert en décembre ne fait pas ce travail.'},
  {question: 'Faut-il embaucher tout de suite un responsable à plein temps ?', answer: 'Pas pour un riad de taille modeste. Un rendez-vous mensuel, avec les mêmes indicateurs, suffit souvent. Le poste se justifie quand ce rendez-vous déborde.'},
  {question: 'Cette personne peut-elle signer la déclaration à la place du gérant ?', answer: 'Seulement avec un pouvoir réel, et si le gérant comprend ce qui est déposé en son nom. Le titre de « financier » ne donne pas, à lui seul, le droit de signer.'},
  {question: 'Un outil qui classe les factures remplace-t-il la lecture ?', answer: 'Non. Il range. Il ne dit pas si août paie janvier, ni si le linge coûte plus que la nuitée. Quelqu’un doit encore conclure.'}
];

const dividendesFaq = [
  {question: 'Virer la somme sur le compte personnel, puis « voir la taxe plus tard », est-ce possible ?', answer: 'Non. Le prélèvement, quand il est dû, se fait au moment du paiement ou de la mise à disposition. Régulariser six mois après, parce que le gérant s’en souvient, ne remet pas le calendrier à l’endroit.'},
  {question: 'Deux SARL du même propriétaire, toutes les deux à Marrakech, prélèvent-elles comme pour une personne ?', answer: 'Pas forcément. Une société qui paie une autre société ne se traite pas comme un associé personne physique. On lit le cas avant d’appliquer le réflexe du particulier.'},
  {question: 'L’associé qui vit en France échappe-t-il au prélèvement marocain ?', answer: 'Non. La société qui paie est ici. Une convention peut plafonner ce qui reste dû. Elle n’autorise pas à ne rien prélever parce que l’associé a une adresse dehors.'},
  {question: 'Le pourcentage de cette année est-il sur cette page ?', answer: 'Non. Il bouge avec le texte, et il dépend de qui reçoit. On le lit l’année du versement, pas sur une note gardée dans le tiroir.'}
];

const gainFaq = [
  {question: 'Vendre les parts, est-ce le même gain que vendre le riad ?', answer: 'Non. Les parts sont celles des associés. Les murs, s’ils sont au nom de la société, sont à elle. L’acheteur des parts reprend la société. L’acheteur des murs achète un bien. Les deux impôts ne se calculent pas dans la même case.'},
  {question: 'Un allègement entendu il y a quelques années s’applique-t-il encore, tout seul ?', answer: 'Non. Certains gains peuvent être allégés si toutes les conditions de l’année de la vente sont réunies. En manquer une retire l’allègement. On ne pose pas un pourcentage appris de mémoire.'},
  {question: 'Une provision déjà passée sur ce bien reste-t-elle en dehors du calcul ?', answer: 'Non. Si le bien part, ce qui avait été retiré peut revenir dans le résultat. On reprend la fiche du bien avant de se réjouir du prix.'},
  {question: 'Une société étrangère qui vend un appartement à Marrakech est-elle hors sujet ?', answer: 'Non. Le bien est ici. Le dossier n’est pas celui d’une SARL locale, mais il ne disparaît pas parce que le vendeur n’a pas d’adresse à Guéliz.'}
];

const gerantFaq = [
  {question: 'Le gérant doit-il être associé ?', answer: 'Non. Une SARL peut nommer un gérant qui n’a pas de parts. Encore faut-il l’écrire, dire comment il est révoqué, et ne pas le laisser signer avec le seul tampon de la famille.'},
  {question: 'Une SARL AU peut-elle avoir un autre gérant que l’associé unique ?', answer: 'Oui, si la décision le nomme. L’associé unique reste celui qui décide. Il ne devient pas invisible parce qu’un proche « gère au quotidien ».'},
  {question: 'La rémunération votée est-elle un salaire ?', answer: 'Pas automatiquement. Le bulletin, la caisse sociale et l’impôt personnel ne suivent que si le lien est celui d’un contrat de travail. On ne copie pas une habitude venue d’un autre pays, où le pourcentage de parts déciderait tout seul.'},
  {question: 'Une limite écrite dans les statuts arrête-t-elle un fournisseur de bonne foi ?', answer: 'Pas toujours. Envers les associés, les statuts comptent. Envers un tiers de bonne foi, la loi sur la SARL ne laisse pas opposer n’importe quelle limite interne. On relit avant de croire qu’une clause protège la société contre sa propre signature.'}
];

const depotFaq = [
  {question: 'Une société en perte doit-elle quand même déposer ?', answer: 'Oui. Le résultat négatif se déclare. L’absence de dépôt n’est pas une façon de dire « il n’y a rien à payer ». La cotisation minimale, quand elle existe cette année-là, ne se devine pas non plus depuis l’étranger.'},
  {question: 'Peut-on déposer en septembre pour une clôture de décembre, parce que le gérant rentre ?', answer: 'Le délai ordinaire est de trois mois après la clôture. Un jour férié peut déplacer la date. Les vacances du gérant, non. On prépare avant le départ, ou on donne un pouvoir réel à quelqu’un qui est là.'},
  {question: 'Corriger une case se fait-il en réécrivant le fichier, sans le dire ?', answer: 'Non. Une erreur se reprend par une déclaration rectificative, avec ce qui change et pourquoi. Écraser le fichier ne laisse pas de trace que l’administration puisse suivre.'},
  {question: 'Le dépôt sur la plateforme dispense-t-il de garder la liasse ?', answer: 'Non. On garde ce qui a été envoyé, les balances et les pièces qui les portent. Un accusé de dépôt sans dossier derrière ne sert à rien le jour d’une question.'}
];

const chargesFaq = [
  {question: 'Le dîner de famille au riad, un soir sans client, est-il une charge ?', answer: 'Non. La dépense doit servir la société, être réelle, et être prouvée au nom de la société. Un repas privé, même dans la cour, reste privé.'},
  {question: 'Une amende de stationnement se retire-t-elle du résultat ?', answer: 'Non. Les pénalités et les amendes ne se déduisent pas comme une facture de linge. Les payer n’est pas les transformer en charge fiscale.'},
  {question: 'Les intérêts versés à l’associé se retirent-ils toujours ?', answer: 'Non. Le capital doit être libéré, et le taux doit rester dans la limite que le texte fixe pour l’année. On ne reprend pas le pourcentage de l’exercice passé sans le relire.'},
  {question: 'Une facture de l’année d’avant, retrouvée en mars, se glisse-t-elle dans l’exercice en cours ?', answer: 'Pas en silence. Le texte dit quand une charge tardive peut encore être prise. On le lit. On ne choisit pas l’année la plus commode.'}
];

const minimumFaq = [
  {question: 'Le chiffre écrit l’an dernier sur un groupe WhatsApp est-il encore le bon ?', answer: 'Non. Le minimum est fixé par décret. Il bouge. On lit le décret du mois de la paie. Une capture d’écran n’est pas le texte.'},
  {question: 'Un riad peut-il appliquer le minimum agricole, parce que le jardin est grand ?', answer: 'Non. Le minimum agricole vise l’activité agricole. Un riad qui héberge n’est pas une exploitation. Mélanger les deux décrets est une erreur de paie, pas une astuce.'},
  {question: 'Un temps partiel peut-il être payé au-dessous du mois complet ?', answer: 'Oui, en proportion des heures réellement convenues, sans descendre sous le minimum horaire du décret. Un « petit salaire d’essai » en dessous du plancher n’est pas un temps partiel.'},
  {question: 'Payer « presque » le minimum, à cent dirhams près, passe-t-il ?', answer: 'Non. En dessous reste en dessous. L’écart se voit sur le bulletin et sur la déclaration sociale. Le cabinet ne propose pas d’arrondir vers le bas.'}
];

const fraisFaq = [
  {question: 'Un forfait versé chaque mois, sans déplacement, est-il un frais ?', answer: 'Non. Sans voyage et sans pièce, la somme ressemble à un complément de salaire. L’appeler « frais » sur le virement ne change pas sa nature.'},
  {question: 'Le ticket de péage au nom du salarié ouvre-t-il la déduction de taxe ?', answer: 'Pas par lui-même. La récupération demande une facture au nom de la société, pour une dépense qui la concerne. Un ticket personnel, même pour une course utile, ne se déduit pas comme une facture de fournisseur.'},
  {question: 'Les plafonds qui sortent le forfait du salaire sont-ils sur cette page ?', answer: 'Non. Ils bougent. Au-delà de ce que le texte admet pour l’année, la somme revient dans la paie. On ne garde pas un plafond « parce que l’an dernier cela passait ».'},
  {question: 'Le gérant peut-il se rembourser lui-même sans règle écrite ?', answer: 'Mieux vaut une règle courte : ce qui est remboursé, sur quelle pièce, dans quel délai. Sans elle, chaque note devient une discussion, et le contrôle n’a rien à lire.'}
];

const aeFaq = [
  {question: 'Ajouter la taxe sur la prochaine facture, parce qu’un client SARL le demande, est-ce légal ?', answer: 'Non, tant que l’auto-entrepreneur est hors du champ. Le client ne peut pas déduire une taxe qui n’était pas due. Facturer pour lui faire plaisir crée un problème des deux côtés.'},
  {question: 'Le plafond est-il le même pour vendre des poteries et pour facturer une prestation ?', answer: 'Non. L’activité commande le seuil, et le seuil se lit l’année en cours. Cette page ne le fige pas. Le dépasser ne s’arrange pas par une ligne ajoutée sur la facture : on sort du régime.'},
  {question: 'Peut-on choisir d’entrer dans le champ ?', answer: 'Une option existe, dans les conditions du texte. Elle se décide avant, elle engage, et elle ne se pose pas après coup pour récupérer une taxe déjà facturée à tort.'},
  {question: 'Passer en SARL AU, est-ce la même chose que dépasser le seuil ?', answer: 'Non. Changer de forme est une création de société, avec son impôt et sa caisse. Dépasser le seuil du régime personnel en est une autre sortie. On ne confond pas les deux calendriers.'}
];

const formesFaq = [
  {question: 'Une personne seule peut-elle avoir une société ?', answer: 'Oui. La SARL à associé unique est faite pour cela. L’auto-entrepreneur, lui, n’est pas une société : c’est un régime personnel, avec des plafonds. Le tampon ne transforme pas l’un en l’autre.'},
  {question: 'La SAS est-elle « plus moderne », donc meilleure pour un riad ?', answer: 'Elle est plus souple dans les statuts. Elle n’est pas un trophée. Pour beaucoup de projets à Marrakech, la SARL suffit. On choisit selon les associés, l’argent et la façon de décider, pas selon un mot à la mode.'},
  {question: 'La société anonyme se crée-t-elle avec le même capital qu’une SARL ?', answer: 'Non. La loi qui régit la société anonyme pose un plancher de capital. La SARL n’a pas ce même plancher. On ne copie pas le chiffre de l’une sur l’autre, et on relit le texte avant de promettre un montant à une banque.'},
  {question: 'Peut-on changer de forme deux ans plus tard ?', answer: 'Oui, par une transformation, avec les décisions et les publications qu’elle demande. Ce n’est pas un nouveau cachet sur les anciennes factures. Le guide de la transformation se lit à ce moment-là, pas le jour de la création.'}
];

const prelevementFaq = [
  {question: 'Le prélèvement est-il dû seulement quand l’argent quitte le compte ?', answer: 'Le versement compte. La mise à disposition et l’inscription au compte de la personne aussi, quand le texte les vise. Laisser la somme « chez la société, mais à lui » peut déjà déclencher le geste.'},
  {question: 'Un graphiste payé depuis l’Espagne, pour un logo utilisé ici, est-il hors sujet ?', answer: 'Non. Un paiement vers l’étranger se qualifie avant de partir. Le fait que la facture soit en euros ne dit pas s’il faut prélever. On le vérifie avant le virement, pas au moment de la déclaration annuelle.'},
  {question: 'La société peut-elle laisser le bénéficiaire « se débrouiller avec son impôt » ?', answer: 'Non, quand le texte met le prélèvement à la charge de celui qui paie. Oublier le geste est l’affaire de la société. Le bénéficiaire ne répare pas le calendrier de dépôt.'},
  {question: 'Le prélèvement est-il toujours le dernier mot de l’impôt de la personne ?', answer: 'Pas toujours. Selon le produit et la personne, il peut libérer, ou seulement s’imputer. On ne promet pas au bénéficiaire que « c’est fini » sans avoir lu son cas.'}
];

const ldfFaq = [
  {question: 'Une facture de cette année peut-elle garder les paramètres de 2024 ?', answer: 'Non. La loi de cette année-là a ouvert des mouvements, surtout sur la taxe. Ce qui s’applique aujourd’hui se lit sur le texte en vigueur, pas sur un résumé gardé dans un tiroir.'},
  {question: 'Une fenêtre de régularisation entendue alors est-elle encore ouverte ?', answer: 'Pas par habitude. Elle avait des dates et des conditions. On ne la rouvre pas parce qu’un proche s’en souvient. Si une loi plus récente a repris le sujet, c’est elle qu’on lit.'},
  {question: 'Les taux de l’impôt des sociétés ont-ils été figés par cette seule loi ?', answer: 'Non. Le barème se suit d’une loi à l’autre. La page du calcul renvoie à ce que l’administration indique pour l’année du dépôt. On ne grave pas 2024 sur une liasse actuelle.'},
  {question: 'Faut-il encore relire cette loi si la société a été créée après ?', answer: 'Oui, pour comprendre d’où viennent certaines règles encore en vie, non pour l’appliquer comme si le calendrier s’était arrêté. Une création récente part du texte d’aujourd’hui.'}
];

const embaucheFaq = [
  {question: 'Le cousin qui aide le week-end peut-il rester sans contrat, « en famille » ?', answer: 'Non, s’il travaille pour la société de façon habituelle. La famille ne dispense ni du contrat, ni de la déclaration, ni du minimum du mois. Un coup de main exceptionnel ne se confond pas avec un poste.'},
  {question: 'Un CDD « pour essayer » remplace-t-il la période d’essai ?', answer: 'Non. L’essai est une clause du contrat, dans les durées que le code limite. Le CDD répond à un motif que le code accepte. On n’utilise pas l’un pour éviter l’autre.'},
  {question: 'La déclaration d’entrée peut-elle attendre la fin du mois, le temps de voir ?', answer: 'Non. La caisse fixe un délai court. Le laisser passer parce que le contrat n’est pas encore joli n’est pas une option. On déclare l’entrée réelle, pas la date qui arrange la paperasse.'},
  {question: 'L’assurance des accidents du travail est-elle comprise dans la caisse sociale ?', answer: 'Non. La couverture des accidents du travail et des maladies professionnelles se prend auprès d’un assureur. La caisse sociale ne la remplace pas. On ne découvre pas l’oubli le jour d’un accident à la cuisine.'}
];

export const rewrittenBatch6 = {
  'reforme-tva-maroc-2024-2026': page(
    'Relire le taux de TVA avant d’imprimer la facture',
    'Taux de TVA à relire | Felexia Conseils',
    'Une SARL à Marrakech qui garde d’anciens taux dans sa caisse : qualifier l’opération, le mois, et la déduction, sans figer un barème.',
    `<p>Le gérant d’un riad à Marrakech rentre de France et retrouve, dans la caisse, des pourcentages qu’il avait paramétrés « pour quelques saisons ». Entre-temps, le barème a bougé. Les lois de finances de 2024, de 2025 et de 2026 ont rapproché l’échelle vers moins de taux. Cette page ne recopie pas le calendrier produit par produit. Elle dit quoi vérifier avant d’encaisser la prochaine nuitée, et quoi ne pas figer.</p>
<h2 id="mois">Le mois commande, pas le souvenir</h2>
<p>La taxe due est celle de l’opération, à la date où elle devient exigible. Une facture établie plus tard ne choisit pas un pourcentage plus confortable. Un acompte encaissé sous un ancien paramètre ne contamine pas toute la saison. On sépare les périodes. Le <a href="/fr/guides/tva-au-maroc-champ-dapplication/">champ de la taxe</a> se qualifie d’abord : hors champ, exonéré, ou taxable. Trois mots que l’on mélange encore au comptoir.</p>
<p>Le taux lui-même se lit sur le texte de l’année. Cette page ne le grave pas. Deux activités dans la même société, l’hébergement et une location nue, peuvent ne pas suivre la même ligne. Le guide des <a href="/fr/guides/obligations-declaratives-tva-maroc/">déclarations</a> dit ensuite où le chiffre se dépose.</p>
<h2 id="caisse">Ce que la caisse et les factures doivent montrer</h2>
<ul>
<li>Plus aucun pourcentage retiré du barème sur une opération nouvelle.</li>
<li>Une ligne par nature d’opération, pas un taux unique « maison ».</li>
<li>Le fait qui rend la taxe exigible, écrit à côté du contrat ou du bon.</li>
<li>Les avoirs de l’année, au taux de l’opération d’origine, pas au taux du jour où l’on s’excuse.</li>
</ul>
<p>La <a href="/fr/guides/facturation-electronique-maroc/">facture électronique</a> ne répare pas un mauvais paramètre. Elle le rend plus visible. Les <a href="/fr/guides/sanctions-penalites-tva-maroc/">suites d’une taxe mal déclarée</a> ne se négocient pas par un message au client.</p>
<h2 id="deduction">La déduction ne suit pas toute seule</h2>
<p>Quand une activité ouvre la déduction et qu’une autre la ferme, les dépenses communes ne se récupèrent qu’en partie. Le <a href="/fr/guides/prorata-de-deduction-de-la-tva/">calcul de cette fraction</a> se refait si le mélange a changé avec le nouveau barème. Un crédit qui apparaît après des travaux ne se rembourse pas parce que la trésorerie est tendue : le <a href="/fr/guides/le-remboursement-de-credit-de-tva-au-maroc/">remboursement</a> est une demande, pas un report déguisé.</p>
<p>Le cabinet peut relire les factures d’un trimestre et dire quelles lignes sont encore au mauvais paramètre. Il ne promet pas que l’administration validera un tableur préparé la veille d’un contrôle.</p>
<h2 id="questions">Questions de saison</h2>
${faqBlock(reformeFaq)}
${cabinet('Apportez trois factures récentes et le paramétrage de la caisse. Le cabinet dit ce qui est encore à l’ancien barème. Il ne choisit pas un taux à votre place.')}`,
    reformeFaq
  ),

  'quitus-fiscal-pour-depart-definitif-procedure': page(
    'Préparer le quitus avant un départ définitif',
    'Quitus fiscal de départ | Felexia Conseils',
    'Ce que le fisc regarde avant le quitus d’une personne qui quitte le Maroc, et ce que l’employeur d’un salarié étranger ne doit pas confondre.',
    `<p>Un salarié étranger quitte un riad de Marrakech pour s’installer définitivement ailleurs. Son employeur croit qu’un dernier bulletin et une poignée de main suffisent. La banque, de son côté, demande un quitus du fisc. Ce papier dit que la situation fiscale de la personne, pour le départ, a été regardée. Il ne dit pas que la société est en règle, ni que la caisse sociale a soldé le dossier.</p>
<h2 id="qui">Qui le demande, et qui ne le demande pas</h2>
<p>Il vise la personne qui quitte le Maroc pour ne plus y être établie. Une mission de quelques mois, un été chez la famille, un gérant qui vit déjà à l’étranger et qui rentre deux fois l’an, ce n’est pas ce départ. Le <a href="/fr/guides/residence-fiscale-en-droit-marocain/">cadre de la résidence</a> se lit avant de demander le papier : on ne régularise pas un départ si la personne reste résidente.</p>
<p>L’employeur d’un salarié étranger a ses propres gestes, distincts du quitus personnel. Le guide pour <a href="/fr/guides/recruter-un-salarie-etranger/">recruter un salarié étranger</a> rappelle déjà que l’entrée et la sortie ne s’improvisent pas. Confondre le dossier de la personne et celui de la SARL fait perdre des semaines.</p>
<h2 id="avant">Ce qu’on solde avant de déposer la demande</h2>
<ul>
<li>Les déclarations de revenu encore ouvertes, pour celles et ceux qui doivent une déclaration annuelle.</li>
<li>Les impositions déjà émises et non payées.</li>
<li>Les taxes locales qui concernent encore cette personne, s’il en reste dans son dossier. On ne récite pas une liste apprise : on demande ce que le service a encore au nom de la personne.</li>
<li>L’adresse où le courrier peut encore arriver, ou un pouvoir réel si la personne est déjà partie.</li>
</ul>
<p>Deux files existent en pratique : les personnes tenues à une déclaration annuelle du revenu, et les autres. Le service compétent est celui du lieu d’imposition, pas « le bureau le plus proche de l’aéroport ». Un mandat vague, signé sur un coin de table, ne permet pas à un cousin de Guéliz de tout retirer.</p>
<h2 id="delai">Le délai n’est pas une promesse</h2>
<p>Un dossier complet part plus vite qu’un dossier auquel il manque la dernière déclaration. Aucune durée ne se garantit sur cette page. Recommencer parce qu’une pièce est au nom du conjoint, ou parce que la société a été glissée dans le dossier personnel, est le retard le plus fréquent que le cabinet revoit.</p>
<p>La <a href="/fr/guides/representation-fiscale-au-maroc/">désignation d’un répondant</a> est un autre sujet, celui de certaines opérations taxables. Elle ne remplace pas le quitus d’une personne qui s’en va.</p>
<h2 id="questions">Questions de départ</h2>
${faqBlock(quitusFaq)}
${cabinet('Dites si la personne est déjà partie, et quelles déclarations sont encore ouvertes. Le cabinet prépare la liste. Il ne retire pas le papier à la place du service.')}`,
    quitusFaq
  ),

  'licenciement-disciplinaire-au-maroc': page(
    'Tenir l’entretien avant de rompre pour une faute',
    'Licenciement pour faute | Felexia Conseils',
    'Faute simple et faute grave dans un riad à Marrakech : l’entretien, l’écrit, le préavis, et les sommes qui ne se mélangent pas.',
    `<p>Un maître d’hôtel quitte la caisse du riad avec une somme qui n’est pas la sienne. Le gérant, depuis Lyon, écrit « faute grave » dans une conversation et coupe l’accès au planning. Le code du travail ne fonctionne pas ainsi. Il sépare une faute qui peut justifier une sanction, une faute grave qui peut rompre le contrat, et une procédure qui, si elle manque, rend la rupture contestable même quand le fait est réel.</p>
<h2 id="qualifier">Qualifier avant d’étiqueter</h2>
<p>Un retard, une dispute sur le service, une erreur de réservation, ce n’est pas le même fait qu’un vol, une violence ou un abandon de poste. Le code donne des exemples de faute grave. Il ne donne pas le droit de coller l’étiquette pour éviter le préavis. On écrit ce qui s’est passé, le jour, les témoins, les pièces. On n’écrit pas l’émotion du soir.</p>
<p>Une sanction plus légère, avertissement ou mise à pied quand le texte et le règlement le permettent, se tente avant la rupture si le fait n’est pas de ceux qui rompent. Le <a href="/fr/guides/reglement-interieur-entreprise-maroc/">règlement intérieur</a>, s’il existe, ne crée pas une faute que le code ne connaît pas. Il précise l’échelle interne.</p>
<h2 id="entendre">Entendre, puis écrire</h2>
<p>Avant une rupture pour faute grave, l’employeur laisse le salarié se défendre. Huit jours courent depuis le jour où le fait est connu. L’entretien se tient. Si l’entreprise a un délégué du personnel ou un représentant syndical, le salarié peut vouloir l’avoir à ses côtés : on ne ferme pas la porte.</p>
<p>La convocation laisse une trace. Un message qui disparaît dans une conversation ne suffit pas. Après l’entretien, le code compte quarante-huit heures pour notifier la décision, par un écrit motivé, avec une copie à l’inspecteur du travail. Dépasser ce temps, ou notifier avant d’avoir entendu, n’est pas un détail de forme.</p>
<p>Si la procédure n’a pas été tenue, la rupture est traitée comme abusive, alors même que le fait serait établi. Les dommages-intérêts ne se chiffrent pas sur cette page. Le <a href="/fr/guides/indemnite-de-licenciement-au-maroc/">calcul de l’indemnité d’ancienneté</a> non plus : une faute grave régulièrement qualifiée peut l’écarter, une procédure manquée non.</p>
<h2 id="sommes">Les sommes qui restent</h2>
<p>Le préavis n’est pas automatique dès qu’on parle de discipline. Il tombe dans les cas que le code qualifie de faute grave, pas parce que la lettre le dit. Les congés acquis ne se confondent pas avec l’indemnité. Le reçu pour solde se signe après le décompte, pas avant l’entretien.</p>
<p>Le <a href="/fr/guides/periode-essai-maroc/">temps d’essai</a> est une autre rupture, avec ses propres délais. On ne le rallonge pas en appelant « faute » un simple désaccord de la première semaine.</p>
<h2 id="questions">Questions d’un soir de service</h2>
${faqBlock(fauteFaq)}
${cabinet('Apportez la chronologie et les écrits déjà envoyés. Le cabinet dit si l’entretien peut encore se tenir dans le délai. Il ne licencie pas à votre place.')}`,
    fauteFaq
  ),

  'pieces-justificatives-des-achats-article-146-du-cgi': page(
    'La facture qui permet, ou non, de déduire l’achat',
    'Factures d’achats et déduction | Felexia Conseils',
    'Nom de la société, espèces et classeur : ce qu’un contrôle demande à une SARL de Marrakech qui veut déduire ses achats.',
    `<p>Le fournisseur de linge a livré. Le gérant a payé depuis son compte personnel, pris une photo d’un ticket, et demandé au cabinet de « passer ça ». L’article 146 du code des impôts subordonne la déduction de la dépense à une pièce qui la prouve. Sans cette pièce, l’achat peut revenir dans le résultat, et la taxe d’amont avec lui. La livraison réelle ne répare pas un papier absent.</p>
<h2 id="piece">Ce que la pièce doit permettre de voir</h2>
<p>On doit pouvoir lire qui vend, qui achète, quoi, quand, et pour combien. L’acheteur est la société, pas le gérant, pas le conjoint, pas le riad « en général ». La description distingue le linge des chambres et le linge de la maison. Une ligne « divers » ne décrit rien.</p>
<p>Le paiement en espèces reste possible dans la limite que le texte fixe pour l’année. Cette page ne grave pas le plafond : il bouge. Au-delà, la dépense peut être réintégrée alors même que le fournisseur existe. Payer depuis le compte de la société, avec une trace, évite la discussion.</p>
<h2 id="controle">Ce que le contrôle reprend le plus souvent</h2>
<ul>
<li>Une facture au nom d’une autre personne que la société.</li>
<li>Un avoir sans lien avec la facture d’origine.</li>
<li>Une pièce refaite des mois plus tard, qui ne correspond plus à la livraison.</li>
<li>Un doublon : la même dépense en photo et en facture.</li>
<li>Une fausse facture, établie pour un achat qui n’a pas eu lieu. Le cabinet ne la classe pas.</li>
</ul>
<p>La <a href="/fr/guides/facturation-electronique-maroc/">facture électronique</a> change le support, pas l’exigence. Un fichier illisible, ou un PDF dont on ne sait plus de quel mois il vient, n’est pas une archive.</p>
<h2 id="duree">Garder, plus longtemps qu’une saison</h2>
<p>On conserve les pièces le temps pendant lequel un contrôle peut encore revenir, et au moins aussi longtemps que les livres doivent être gardés. Deux saisons dans un carton humide, puis le vide, est la scène que le cabinet retrouve trop souvent à Marrakech. On date, on range par mois, on sait qui a le classeur quand le gérant est dehors.</p>
<p>Les <a href="/fr/guides/charges-deductibles-i-s-au-maroc/">conditions pour retirer une charge du résultat</a> commencent ici. Une belle ligne dans le livre, sans pièce, ne tient pas.</p>
<h2 id="questions">Questions de classeur</h2>
${faqBlock(factureFaq)}
${cabinet('Apportez dix pièces du dernier trimestre, pas un résumé. Le cabinet dit lesquelles tiennent. Il ne reconstitue pas une facture à la place du fournisseur.')}`,
    factureFaq
  ),

  'operations-de-lotissement-de-terrain-tva': page(
    'Vendre des lots, ce n’est pas vendre un champ',
    'Lotissement et taxe | Felexia Conseils',
    'Un terrain familial près de Marrakech découpé en lots : quand l’opération entre dans la taxe, et quand elle reste une vente privée.',
    `<p>Une famille possède un terrain à l’entrée de Marrakech. Elle veut le couper en lots, tracer un accès, et vendre. Un cousin dit « les particuliers ne paient pas la taxe sur la terre ». Un autre dit « dès qu’on coupe, tout est taxable ». Les deux raccourcis sont faux. On qualifie l’opération avant de parler de pourcentage, et avant de créer une société « pour être tranquille ».</p>
<h2 id="qualifier">Habitude, travaux, vente au public</h2>
<p>Vendre un bien, une fois, en l’état, n’est pas le métier de lotisseur. Découper, viabiliser, recommencer, vendre des lots à des inconnus, c’est une autre histoire. Le droit regarde l’habitude et les travaux, pas le mot que la famille met sur l’acte. Un partage entre enfants, sans mise en vente, ne se traite pas comme un programme.</p>
<p>Le <a href="/fr/guides/tva-sur-les-operations-immobilieres-au-maroc/">cadre des opérations immobilières</a> se lit à côté. Un lot viabilisé n’est pas un appartement, et ce n’est pas non plus un champ nu. Le taux, s’il y en a un, est celui du texte le mois de l’opération. Il n’est pas sur cette page.</p>
<h2 id="qui-fait">Qui vend, qui creuse</h2>
<p>Confier la piste et l’eau à une entreprise ne sort pas le propriétaire de l’opération, s’il reste celui qui vend et qui encaisse. À l’inverse, un propriétaire qui vend le terrain entier à un professionnel, avant travaux, n’a pas fait le lotissement à sa place. On suit les factures et les actes, pas les conversations de famille.</p>
<p>La base, quand la taxe est due, n’est pas « un prix au feeling ». Elle comprend ce que le texte y met : le prix des lots, et parfois les travaux que le vendeur a intégrés. Inventer une base basse pour adoucir la note est le premier point qu’un contrôle reprend.</p>
<h2 id="societe">Faut-il une société pour couper un terrain ?</h2>
<p>Pas pour un acte isolé qui reste civil. Oui, en pratique, quand l’opération devient le métier : une SARL ou une SARL AU clarifie qui vend, qui déduit, qui dépose. La créer après avoir déjà encaissé trois lots ne réécrit pas le passé. Le <a href="/fr/guides/creation-entreprise-maroc/">cadre d’une création</a> se lit avant les premiers compromis, pas après.</p>
<p>Déclarer la taxe « par précaution », sans que l’opération y entre, peut fabriquer une situation taxable que personne ne voulait. On qualifie. On ne coche pas.</p>
<h2 id="questions">Questions de famille et de pelleteuse</h2>
${faqBlock(lotsFaq)}
${cabinet('Décrivez le terrain, le nombre de lots, et si des travaux sont prévus. Le cabinet dit si l’on est encore dans une vente privée. Il ne dépose pas une déclaration à votre place.')}`,
    lotsFaq
  ),

  'cartographie-des-risques': page(
    'Écrire les cinq risques qui peuvent arrêter la saison',
    'Risques d’une petite société | Felexia Conseils',
    'Une page, pas un comité : comment une SARL à Marrakech nomme ses risques d’argent, de délai, de bail et de personne clé.',
    `<p>Un groupe hôtelier a un comité, une matrice et un vocabulaire. Un riad de douze personnes à Marrakech a autre chose : une saison qui paie le reste de l’année, un gérant souvent dehors, un bail, une caisse sociale, et une personne sans qui le service s’arrête. Appeler cela une cartographie ne change pas le geste. Le geste, c’est d’écrire ce qui peut casser, et qui s’en occupe.</p>
<h2 id="page">Une page, cinq lignes</h2>
<p>On ne recopie pas les familles des manuels. On écrit ce qui est vrai ici :</p>
<ul>
<li>L’argent : un mois d’août faible, un crédit de taxe qui ne rentre pas, un associé qui retire trop tôt.</li>
<li>Les délais : une déclaration, une paie, une assemblée, un renouvellement de bail.</li>
<li>Le lieu : incendie, dégât des eaux, travaux imposés, voisinage.</li>
<li>Les personnes : le gérant absent, le chef de cuisine qui part, un salarié étranger dont le titre expire.</li>
<li>Le papier : un contrat oral, une facture au mauvais nom, une procuration qui ne dit rien.</li>
</ul>
<p>Pour chaque ligne : est-ce probable cette saison, que se passe-t-il si cela arrive, qui le voit en premier, quelle pièce existe déjà. Une note « faible » partout est une page inutile.</p>
<h2 id="pas-un-depot">Ce que la page ne dépose pas</h2>
<p>Elle ne remplace ni l’assurance, ni la <a href="/fr/guides/audit-paie-checklist-cnss/">vérification de la paie</a>, ni le dépôt fiscal. Elle montre les trous. Une petite société au Maroc n’a pas, en général, l’obligation d’un comité d’audit. Faire semblant d’en avoir un, sans réunion, rassure les slides et personne d’autre.</p>
<p>Le <a href="/fr/conseil-gestion/">conseil en gestion</a> peut tenir le rendez-vous deux fois l’an : avant la haute saison, et après, quand on sait ce qui a vraiment cassé. Le gérant qui remplit la page depuis l’étranger, sans personne sur place, recopie l’année d’avant.</p>
<h2 id="suite">Quoi faire de la page</h2>
<p>On la date. On enlève ce qui a été traité. On ajoute ce que la saison a révélé. On ne la transforme pas en catalogue de peurs. Trois actions suffisent souvent : un pouvoir écrit pour les dépôts, une copie du bail hors du seul téléphone du gérant, une personne nommée pour la paie du mois.</p>
<h2 id="questions">Questions de bon sens</h2>
${faqBlock(risquesFaq)}
${cabinet('Décrivez l’activité et qui est sur place en votre absence. Le cabinet aide à écrire la page. Il ne devient pas votre assureur ni votre contrôleur interne.')}`,
    risquesFaq
  ),

  'tva-sur-les-operations-de-banque-et-de-credit': page(
    'La ligne de la banque n’est pas une facture fournisseur',
    'Taxe et frais bancaires | Felexia Conseils',
    'Intérêts, commissions, crédit-bail et finance participative : ce qu’une SARL regarde avant de déduire la taxe inscrite par la banque.',
    `<p>La SARL a emprunté pour refaire les toitures du riad. Le relevé mêle l’échéance, une commission, la carte du gérant, et une ligne dont personne ne connaît le libellé. Quelqu’un propose de tout passer en charges, et de récupérer toute la taxe « puisque c’est la banque ». Le champ de la taxe, et le sort des frais financiers, ne marchent pas comme une facture de linge.</p>
<h2 id="lignes">Séparer les lignes</h2>
<p>Un intérêt, une commission de mouvement, une cotisation de carte, un crédit-bail, une garantie, un produit participatif : chaque ligne se qualifie. Le guide de la <a href="/fr/guides/tva-finance-participative-maroc/">finance participative</a> reprend les montages qui ne sont pas un crédit classique. On ne les range pas dans la même case parce qu’ils apparaissent le même jour.</p>
<p>Le pourcentage figurant sur une ligne est celui du mois où la banque facture. Il n’est pas recopié ici. Deux lignes du même relevé peuvent ne pas porter le même traitement. Le <a href="/fr/guides/tva-au-maroc-champ-dapplication/">champ</a> se relit si la société hésite entre une opération taxable et une opération qui n’y entre pas.</p>
<h2 id="deduire">Récupérer, ou non</h2>
<p>La taxe sur un achat ordinaire et la taxe sur un frais financier ne s’ouvrent pas de la même façon. Beaucoup de frais liés à l’argent prêté ne se récupèrent pas comme la facture du maçon. Récupérer par réflexe, parce que le relevé montre un montant, est une erreur que le rapprochement de fin d’année, ou le contrôle, reverse.</p>
<p>Les travaux, eux, suivent leurs propres factures, au nom de la société. Le crédit ne les remplace pas. Une carte utilisée pour la maison du gérant ne devient pas un frais du riad parce qu’elle est prélevée sur le compte de la SARL.</p>
<h2 id="questions-banque">Questions de relevé</h2>
${faqBlock(banqueFaq)}
${cabinet('Envoyez le relevé d’un mois et le contrat de crédit, pas seulement le total des agios. Le cabinet sépare les lignes. Il ne décide pas qu’une taxe est récupérable pour arranger la trésorerie.')}`,
    banqueFaq
  ),

  'directeur-financier': page(
    'Qui lit le mois, dans une société qui n’a pas de DAF',
    'Lecture financière | Felexia Conseils',
    'Le gérant, un rendez-vous mensuel ou un responsable financier : le rôle, et ce qu’il ne remplace pas, pour une activité à Marrakech.',
    `<p>Le mot « directeur financier » évoque un siège, une équipe, des comités. À Marrakech, la question réelle est plus petite : qui, chaque mois, dit si la saison paie les travaux, si la taxe d’amont a un sens, et s’il reste de quoi payer les salaires en janvier. Tant que personne ne le dit, le titre ne manque pas. La lecture manque.</p>
<h2 id="role">Le rôle, sans l’organigramme</h2>
<p>Cette personne, embauchée ou vue une fois par mois, surveille la caisse à venir, les écarts, et le calendrier des dépôts. Elle dit non à une dépense qui est celle du gérant. Elle prépare les questions, elle ne les enterre pas dans un fichier. Le <a href="/fr/conseil-gestion/">conseil en gestion</a> peut tenir cette place tant que le rendez-vous ne déborde pas.</p>
<p>Elle ne remplace pas celui qui a la mission légale sur les comptes, ni le gérant qui signe, ni le <a href="/fr/guides/calcul-de-limpot-sur-les-societes/">calcul de l’impôt de la société</a>. Un pouvoir peut lui permettre de déposer. Le titre, seul, ne le permet pas.</p>
<h2 id="quand">Quand le poste devient un emploi</h2>
<p>Un riad, une SARL de services, une SARL AU dont l’associé est souvent dehors : le rendez-vous mensuel suffit souvent. Le poste à plein temps se justifie quand les décisions d’argent sont hebdomadaires, quand plusieurs activités se mélangent, ou quand personne sur place ne peut expliquer un écart. Recruter parce qu’un voisin l’a fait est une charge, pas une preuve de sérieux.</p>
<p>Les compétences utiles sont concrètes : lire une balance, suivre la paie, connaître le calendrier fiscal marocain, écrire une phrase qu’un associé qui ne tient pas les livres comprend. Un diplôme ne remplace pas ces gestes. L’inverse non plus : un proche « bon en chiffres » sans calendrier fiscal fait des tableaux, pas un pilotage.</p>
<h2 id="dehors">Le gérant qui vit ailleurs</h2>
<p>La lecture doit exister même les mois où le gérant ne vient pas. Sinon, janvier découvre ce qu’août avait déjà montré. On convient de cinq indicateurs, pas de quarante. On les tient. Le <a href="/fr/guides/mre-etranger/">cadre d’une activité suivie depuis l’étranger</a> rappelle que la distance ne suspend pas les dépôts.</p>
<h2 id="questions-lecture">Questions de poste</h2>
${faqBlock(dafFaq)}
${cabinet('Dites qui lit les chiffres aujourd’hui, et ce qui vous a surpris le mois dernier. Le cabinet peut tenir le rendez-vous. Il ne prend pas le titre à votre place.')}`,
    dafFaq
  ),

  'retenue-a-la-source-sur-dividendes-au-maroc': page(
    'Payer un dividende, après avoir prélevé',
    'Dividendes et prélèvement | Felexia Conseils',
    'Associé à Marrakech, société sœur ou MRE à l’étranger : qui prélève, quand, et pourquoi le taux ne se copie pas d’une année sur l’autre.',
    `<p>L’assemblée d’une SARL à Marrakech décide une distribution. Le gérant vire la somme sur son compte personnel le soir même, « on verra le fisc au moment de la déclaration ». Quand un prélèvement est dû, il se fait au moment du paiement, de la mise à disposition, ou de l’inscription au compte de l’associé. Le virement d’abord, le geste ensuite, est déjà un retard.</p>
<h2 id="qui-recoit">Qui reçoit change le geste</h2>
<p>Une personne physique, une autre société marocaine, une personne établie dehors : trois dossiers. On ne leur applique pas le réflexe du particulier. Deux sociétés du même groupe, toutes les deux ici, ne se traitent pas comme un associé qui vit de ses parts. Le texte de l’année dit si un prélèvement reste dû, et à quel niveau. Cette page ne grave pas le pourcentage.</p>
<p>L’associé qui vit en France reste le bénéficiaire d’une société marocaine. Une <a href="/fr/guides/conventions-fiscales-maroc/">convention</a> peut plafonner ce qui est dû ici. Elle n’autorise pas à ne rien prélever. Le <a href="/fr/guides/residence-fiscale-en-droit-marocain/">lieu de résidence</a> se qualifie avant de promettre à l’associé qu’il « paiera chez lui ».</p>
<h2 id="moment">Le moment, et le dépôt</h2>
<p>Décider la distribution n’est pas encore payer. Entre les deux, on prépare le calcul, on identifie le bénéficiaire, on vérifie que le résultat distribuable existe vraiment. Payer sur un compte personnel « en attendant l’associé » peut déjà être une mise à disposition.</p>
<p>Le versement du prélèvement à l’administration a son propre délai. Le confondre avec la déclaration annuelle du résultat est une erreur classique. Une distribution oubliée dans un coin de l’été ne se rattrape pas en la passant en salaire le mois d’après : le salaire et le dividende ne sont pas interchangeables. Le <a href="/fr/guides/gerant-dune-sarl-au-maroc/">statut du gérant</a> se relit si l’on hésite entre les deux.</p>
<h2 id="questions-dividende">Questions d’assemblée</h2>
${faqBlock(dividendesFaq)}
${cabinet('Apportez le procès-verbal et la liste des bénéficiaires, pas seulement le montant. Le cabinet dit si un prélèvement est dû avant le virement. Il ne vote pas la distribution à votre place.')}`,
    dividendesFaq
  ),

  'plus-values-cession-is-maroc': page(
    'Revendre un bien de la société, sans mélanger les gains',
    'Gain de revente et IS | Felexia Conseils',
    'Le mur du riad vendu par la SARL n’est pas la part vendue par l’associé. Comment préparer le gain, sans appliquer un allègement de mémoire.',
    `<p>La SARL possède les murs. Un acheteur propose un prix. L’associé, lui, pense vendre « son riad » et calcule déjà ce qu’il touchera sur son compte. Si les murs sont à la société, le gain est à elle. Si ce sont les parts qui partent, le gain est à l’associé. Les deux scènes ne produisent pas le même impôt, ni le même acte.</p>
<h2 id="deux-ventes">Deux ventes que l’on sépare le premier jour</h2>
<p>Vente d’un élément de l’actif : on part du prix, on retire la valeur nette dans les comptes, on regarde ce qu’une provision avait déjà retiré. Le gain entre dans le résultat de la société. Le <a href="/fr/guides/calcul-de-limpot-sur-les-societes/">calcul de l’impôt de la société</a> vient ensuite, avec le barème de l’année, pas avec un taux retenu d’un vieux tableau.</p>
<p>Vente des parts : l’acheteur reprend la société, dettes comprises. Le prix des parts n’est pas le prix des murs. Le guide de la <a href="/fr/guides/cession-de-parts-actions-comparaison-sa-et-sarl/">cession de parts</a> se lit pour cette scène-là. Signer un compromis « sur le fonds » alors que l’on vend des titres, ou l’inverse, est une confusion que l’acte notarié ne répare pas tout seul. Le <a href="/fr/guides/fonds-commerce-maroc/">fonds</a>, lui, est encore une troisième scène.</p>
<h2 id="allegement">L’allègement ne se souvient pas tout seul</h2>
<p>Certaines années, le texte permet d’alléger une partie du gain si des conditions sont toutes réunies : durée, nature du bien, emploi du prix, selon ce que l’année de la vente exige. En manquer une retire l’allègement. Appliquer un pourcentage entendu il y a quelques années, sans relire, est la façon la plus sûre de se tromper. Cette page ne grave aucun pourcentage.</p>
<p>Une société qui n’est pas marocaine et qui vend un bien situé ici n’est pas hors sujet. Le <a href="/fr/guides/etablissements-stables-au-maroc/">cadre de l’établissement</a> et la <a href="/fr/guides/representation-fiscale-au-maroc/">désignation d’un répondant</a> se lisent avant de croire que l’adresse étrangère suffit à sortir le bien du dossier.</p>
<h2 id="questions-vente">Questions avant le compromis</h2>
${faqBlock(gainFaq)}
${cabinet('Dites ce qui est vendu : les murs, les parts, ou le fonds. Le cabinet prépare le gain sur les comptes. Il ne négocie pas le prix à votre place.')}`,
    gainFaq
  ),

  'gerant-dune-sarl-au-maroc': page(
    'Nommer le gérant, et dire ce qu’il peut signer',
    'Gérant de SARL | Felexia Conseils',
    'Associé ou non, à Marrakech ou depuis l’étranger : nomination, pouvoirs, rémunération et caisse sociale du gérant d’une SARL ou d’une SARL AU.',
    `<p>Dans beaucoup de SARL de Marrakech, « le gérant » est le cousin qui a le tampon, pendant que l’associé qui a mis l’argent vit ailleurs. Le jour d’un litige, d’un chèque ou d’une embauche, cette commodité ne dit plus qui avait le droit de signer. La loi sur la SARL permet de nommer un gérant associé ou non. Elle demande que la nomination, les pouvoirs et la révocation soient lisibles.</p>
<h2 id="nommer">Nommer, et pouvoir révoquer</h2>
<p>La nomination est dans les statuts ou dans une décision d’associés, selon ce que la loi et les statuts organisent. Une SARL AU peut confier la gérance à quelqu’un d’autre que l’associé unique : l’associé reste celui qui décide. Un message « tu signes pour moi » n’est pas une nomination.</p>
<p>La révocation se prévoit en même temps que la nomination. Attendre la dispute pour découvrir que les statuts ne disent rien, c’est découvrir trop tard. La <a href="/fr/creation-entreprise/">création</a> est le moment d’écrire cela, pas le troisième été.</p>
<h2 id="pouvoirs">Envers les associés, envers les tiers</h2>
<p>Entre associés, les limites du mandat comptent : un plafond d’engagement, une interdiction de vendre les murs, une obligation de rendre des comptes. Envers un fournisseur de bonne foi, la loi sur la SARL ne permet pas d’opposer n’importe quelle limite restée dans un tiroir. Avant de croire qu’une clause protège la société contre sa propre signature, on la relit avec le texte, pas avec le souvenir d’un modèle étranger.</p>
<p>Le gérant qui vit dehors doit un pouvoir réel à quelqu’un sur place pour les gestes du quotidien, et garder les gestes graves. Le <a href="/fr/guides/mre-etranger/">suivi depuis l’étranger</a> ne se délègue pas en bloc.</p>
<h2 id="argent">Rémunération, bulletin, caisse</h2>
<p>Une somme votée par les associés n’est pas automatiquement un salaire. Le bulletin, la caisse sociale et l’impôt de la personne ne suivent que s’il y a un contrat de travail. On ne copie pas la règle d’un autre pays, où le pourcentage de parts déciderait seul du régime social. Un gérant sans contrat ne se déclare pas « comme les salariés » pour faire propre, et un gérant qui travaille comme un salarié ne reste pas sans bulletin pour « simplifier ».</p>
<p>La <a href="/fr/guides/responsabilite-penale-des-dirigeants-maroc/">responsabilité personnelle</a> ne disparaît pas parce que la SARL limite les dettes civiles. Signer, c’est encore signer.</p>
<h2 id="questions-gerant">Questions de tampon</h2>
${faqBlock(gerantFaq)}
${cabinet('Apportez les statuts et dites qui signe vraiment au quotidien. Le cabinet prépare la nomination ou la limite de pouvoirs. Il ne devient pas gérant.')}`,
    gerantFaq
  ),

  'declaration-is-maroc': page(
    'Déposer le résultat, dans les trois mois',
    'Déclaration d’IS | Felexia Conseils',
    'Clôture, liasse et société déficitaire : le dépôt de l’impôt de la société pour une SARL de Marrakech, sans attendre le retour du gérant.',
    `<p>La SARL clôture au 31 décembre. En mars, le gérant est encore dehors. Il pense déposer « en rentrant, au calme ». Le délai ordinaire court trois mois après la clôture. Un jour férié peut déplacer la date du dépôt. Le billet d’avion, non. La plateforme de télédéclaration ne prolonge pas le délai parce que le mot de passe a été perdu.</p>
<h2 id="trois-mois">Ce que le délai couvre</h2>
<p>Le dépôt comprend le résultat et la liasse, pas une case unique. Une société en perte dépose aussi. Dire « il n’y a rien à payer » n’est pas une déclaration. La cotisation minimale, les acomptes déjà versés, le sort d’un déficit : tout cela se lit sur les tableaux de l’année, pas dans une conversation. Le <a href="/fr/guides/calcul-de-limpot-sur-les-societes/">calcul</a> se prépare avant le dernier soir.</p>
<p>Changer la date de clôture pour coller aux vacances est une modification de statuts, pas une option de dernière minute. Le <a href="/fr/guides/transfert-de-siege-social-au-maroc/">siège</a> et l’identifiant fiscal doivent déjà être à jour, sinon le dépôt part au mauvais service.</p>
<h2 id="pieces">Ce qu’on a sous la main le jour du dépôt</h2>
<ul>
<li>La balance et les pièces qui portent les charges sensibles : associés, espèces, avoirs.</li>
<li>Les procès-verbaux de l’exercice, s’ils existent déjà, sans confondre l’assemblée et le dépôt.</li>
<li>Le souvenir des acomptes versés, rapproché des paiements réels.</li>
<li>Un pouvoir, si ce n’est pas le gérant qui valide l’envoi.</li>
</ul>
<p>Corriger une erreur se fait par une déclaration rectificative, qui dit ce qui change. Réécrire le fichier en silence ne laisse pas de trace propre. Les <a href="/fr/guides/sanctions-penalites-tva-maroc/">pénalités</a> d’un autre impôt ne se recopient pas ici : chaque texte a les siennes. On ne les négocie pas par un message.</p>
<h2 id="questions-depot">Questions de mars</h2>
${faqBlock(depotFaq)}
${cabinet('Dites la date de clôture et si la balance est arrêtée. Le cabinet prépare le dépôt avec vous. Il n’invente pas un résultat pour tenir le délai.')}`,
    depotFaq
  ),

  'charges-deductibles-i-s-au-maroc': page(
    'Ce que la société peut enlever de son résultat',
    'Charges déductibles | Felexia Conseils',
    'Intérêt de la société, charge réelle, pièce au nom de la SARL : le tri des dépenses d’un riad avant de les retirer du résultat.',
    `<p>Tout ce qui sort du compte n’est pas une charge. Le résultat fiscal d’une SARL à Marrakech se construit en retirant ce qui sert la société, ce qui est réel, et ce qui est prouvé. Le dîner de famille dans la cour, l’amende, le virement « divers » vers le gérant : trois sorties d’argent, trois refus possibles.</p>
<h2 id="trois">Trois filtres, dans cet ordre</h2>
<p>L’intérêt de la société d’abord. Une dépense privée, même payée avec la carte de la SARL, reste privée. La réalité ensuite : un avoir fictif, une facture pour un achat qui n’a pas eu lieu, ne deviennent pas réels parce qu’ils sont saisis. La preuve enfin : la <a href="/fr/guides/pieces-justificatives-des-achats-article-146-du-cgi/">pièce au nom de la société</a>. Sans elle, l’écriture ne tient pas.</p>
<p>Les achats revendus, le linge, l’énergie, les salaires, les loyers du bail professionnel : ce sont les familles ordinaires. Les classer ne suffit pas. Chacune passe les trois filtres.</p>
<h2 id="souvent-repris">Ce que le contrôle reprend sans discuter longtemps</h2>
<ul>
<li>Les amendes et les pénalités.</li>
<li>Les espèces au-delà du plafond de l’année. Le plafond n’est pas gravé ici.</li>
<li>Les intérêts versés aux associés si le capital n’est pas libéré, ou si le taux dépasse la limite du texte de l’année.</li>
<li>Une charge d’un exercice ancien, glissée dans l’année commode, sans regarder la règle des charges tardives.</li>
<li>La rémunération du gérant, quand personne ne sait si c’est un salaire ou une somme votée. Le <a href="/fr/guides/gerant-dune-sarl-au-maroc/">statut du gérant</a> se qualifie avant l’écriture.</li>
</ul>
<p>Les <a href="/fr/guides/notes-de-frais/">remboursements de frais</a> suivent la même logique. Un forfait sans déplacement n’est pas une charge miracle. Le <a href="/fr/guides/calcul-de-limpot-sur-les-societes/">calcul de l’impôt</a> vient après ce tri, pas avant.</p>
<h2 id="questions-charges">Questions de carte bancaire</h2>
${faqBlock(chargesFaq)}
${cabinet('Apportez le grand livre des charges, pas le seul total. Le cabinet marque ce qui ne passe pas les trois filtres. Il ne retire pas une dépense privée pour alléger l’impôt.')}`,
    chargesFaq
  ),

  'smig-smag-salaire-minimum-au-maroc': page(
    'Le minimum du mois, lu sur le décret',
    'Salaire minimum | Felexia Conseils',
    'SMIG et SMAG ne sont pas le même plancher. Comment une paie à Marrakech reste au-dessus du décret du mois, sans figer un chiffre.',
    `<p>Le groupe de gérants a fait circuler un chiffre, l’an dernier. La paie du riad est encore calée dessus. Le minimum légal n’est pas une rumeur. Il est fixé par décret, il distingue l’activité agricole et les autres, et il se lit le mois du bulletin. Un riad qui héberge n’est pas une ferme. Lui appliquer l’autre décret est une erreur, pas une souplesse.</p>
<h2 id="deux">Deux planchers, deux activités</h2>
<p>Le SMIG vise les activités non agricoles. Le SMAG vise l’agriculture. On ne picore pas le plus bas. Le montant du mois n’est pas sur cette page : le graver serait faux dès le prochain décret. Le cabinet le vérifie au moment de la paie, sur le texte en vigueur, puis il l’oublie comme chiffre permanent.</p>
<p>Le code du travail rattache ce minimum à la durée légale. Un temps partiel se paie en proportion des heures convenues, sans descendre sous le minimum horaire. Un « petit salaire le temps de voir » est en dessous, donc illégal. La <a href="/fr/guides/periode-essai-maroc/">période d’essai</a> ne donne pas le droit de payer moins.</p>
<h2 id="bulletin">Ce que le bulletin doit montrer</h2>
<p>Le salaire de base, les heures, les primes qui entrent dans la comparaison : on doit pouvoir refaire le calcul. Payer une partie en espèces, hors bulletin, pour « atteindre le minimum », ne l’atteint pas. La déclaration à la caisse sociale doit raconter la même histoire que le bulletin. Le <a href="/fr/guides/audit-paie-checklist-cnss/">contrôle de paie</a> commence par ce rapprochement.</p>
<p>Rester légèrement en dessous, « à cent dirhams », reste en dessous. L’écart se cumule. Les suites, pour l’employeur, ne se chiffrent pas ici : elles existent, et elles ne se négocient pas par un arrangement oral avec le salarié.</p>
<h2 id="questions-minimum">Questions de paie</h2>
${faqBlock(minimumFaq)}
${cabinet('Apportez trois bulletins et la durée écrite au contrat. Le cabinet dit si le mois est sous le décret. Il ne fixe pas un chiffre à la place du texte.')}`,
    minimumFaq
  ),

  'notes-de-frais': page(
    'Rembourser un déplacement, sans en faire un salaire',
    'Notes de frais | Felexia Conseils',
    'Facture au nom de la société, forfait ou ticket de caisse : le tri des frais d’un gérant et d’une équipe à Marrakech.',
    `<p>Le gérant a payé l’essence, deux péages et un déjeuner sur la route d’Agadir, avec sa carte personnelle. Il veut se rembourser, récupérer la taxe, et ne pas voir la somme sur le bulletin. Trois demandes, trois réponses différentes. Une note de frais n’est ni un salaire déguisé, ni une facture fournisseur, ni un forfait que l’on verse parce que « tout le monde le fait ».</p>
<h2 id="trois-gestes">Trois gestes que l’on cesse de mélanger</h2>
<p>Le remboursement du réel : la société rend ce que la personne a avancé pour elle, sur pièces. Le forfait : une somme fixée à l’avance, qui ne sort du salaire que dans les limites du texte de l’année. Ces limites bougent. Elles ne sont pas sur cette page. Le complément habituel, versé chaque mois sans voyage : c’est en général un salaire, quel que soit le libellé du virement.</p>
<p>Pour retirer la dépense du résultat, les <a href="/fr/guides/charges-deductibles-i-s-au-maroc/">trois filtres des charges</a> s’appliquent. Pour la taxe, il faut une facture au nom de la société. Un ticket de péage au nom du salarié prouve le trajet. Il n’ouvre pas, à lui seul, la déduction de taxe. La <a href="/fr/guides/pieces-justificatives-des-achats-article-146-du-cgi/">pièce d’achat</a> reste la référence.</p>
<h2 id="regle">Une règle d’une page</h2>
<ul>
<li>Quels déplacements sont remboursés, et lesquels restent personnels.</li>
<li>Quel justificatif, déposé dans quel délai.</li>
<li>Qui valide, surtout quand c’est le gérant qui se rembourse lui-même.</li>
<li>Ce qui est interdit : le doublon entre forfait et réel, la note sans date, la dépense de la maison.</li>
</ul>
<p>Un outil qui photographie les tickets accélère le rangement. Il ne décide pas si le dîner était celui d’un client ou celui de la famille. La <a href="/fr/guides/audit-paie-checklist-cnss/">paie</a> doit connaître les sommes qui y reviennent, sinon le bulletin et la déclaration sociale divergent.</p>
<h2 id="questions-frais">Questions de route</h2>
${faqBlock(fraisFaq)}
${cabinet('Apportez dix notes du dernier mois et dites s’il existe une règle écrite. Le cabinet sépare le salaire, le forfait et le réel. Il n’invente pas un plafond.')}`,
    fraisFaq
  ),

  'tva-auto-entrepreneur-maroc': page(
    'L’auto-entrepreneur qui ajoute une taxe sur sa facture',
    'Auto-entrepreneur et taxe | Felexia Conseils',
    'Hors champ, seuils et option : pourquoi un auto-entrepreneur à Marrakech ne facture pas la taxe par habitude, et ce que son client peut déduire.',
    `<p>Un client, SARL à Guéliz, demande à un auto-entrepreneur de « mettre la TVA, pour qu’on puisse la récupérer ». L’auto-entrepreneur ajoute une ligne. Les deux croient avoir bien fait. Tant que le régime personnel laisse l’activité hors du champ, cette ligne n’est pas une taxe due. Le client qui la déduit déduit quelque chose qui n’existait pas. L’auto-entrepreneur, lui, a facturé un impôt qu’il n’avait pas à collecter.</p>
<h2 id="hors-champ">Hors champ n’est pas une exonération décorative</h2>
<p>Le régime de l’auto-entrepreneur est personnel. Ce n’est pas une société. Dans les limites du texte, l’activité ne facture pas la taxe, ne la déduit pas, et ne la déclare pas. Le plafond n’est pas le même pour une vente et pour une prestation, et il se lit l’année en cours. Cette page ne le grave pas. Le dépasser ne se répare pas en ajoutant une ligne : on sort du régime, avec les conséquences que le texte attache à cette sortie.</p>
<p>Le <a href="/fr/guides/tva-au-maroc-champ-dapplication/">champ</a> se qualifie avant de promettre au client une facture « comme une SARL ». Une SARL AU, elle, n’est pas un auto-entrepreneur avec un autre tampon. Le <a href="/fr/guides/creation-entreprise-maroc/">passage à une société</a> est une création, pas une case cochée.</p>
<h2 id="option">L’option, avant, pas après</h2>
<p>Le texte ouvre une <a href="/fr/guides/option-assujettissement-tva-article-90/">option</a> pour entrer dans le champ, à des conditions, et pour une durée. Elle se décide parce que l’activité et les clients le justifient, pas parce qu’une facture mal faite est déjà partie. Une fois l’option posée, on facture, on déclare, on déduit selon les règles ordinaires. On ne garde pas la simplicité du régime personnel avec la taxe en plus.</p>
<p>Le client assujetti qui veut déduire doit une facture régulière, émise par quelqu’un qui était bien dans le champ. Le <a href="/fr/guides/pieces-justificatives-des-achats-article-146-du-cgi/">dossier d’achat</a> du client commence par cette vérification, pas par la demande orale « mets-la quand même ».</p>
<h2 id="questions-ae">Questions de facture</h2>
${faqBlock(aeFaq)}
${cabinet('Dites l’activité et le niveau d’affaires de l’année, sans arrondir pour rester sous un souvenir de plafond. Le cabinet dit si vous êtes encore hors champ. Il n’ajoute pas une ligne de taxe pour faire plaisir à un client.')}`,
    aeFaq
  ),

  'formes-juridiques-societes-maroc': page(
    'Choisir la forme avant de choisir le tampon',
    'Formes de société | Felexia Conseils',
    'SARL, SARL AU, auto-entrepreneur, SAS ou SA : le tri pour un projet à Marrakech, un MRE, et une activité qui veut grandir.',
    `<p>Un porteur de projet, souvent un MRE, arrive avec trois mots : « le plus simple », « le plus protecteur », « ce que la banque préfère ». Ces trois demandes ne désignent pas la même forme. On part de l’activité, du nombre de personnes, de l’argent, et du lieu de vie. Le comparatif du site, sur la page des <a href="/fr/formes-juridiques/">formes juridiques</a>, donne le cadre. Cette page dit comment trancher à Marrakech, sans recopier un tableau de capitaux qui bougerait.</p>
<h2 id="quatre">Quatre départs, pas dix</h2>
<p>L’auto-entrepreneur est un régime personnel, avec des plafonds. Ce n’est pas une société. Il convient à une activité seule, modeste, qui accepte de ne pas facturer la taxe. Dès que l’on veut des associés, un local au nom d’une personne morale, ou des clients qui exigent une société, on en sort. Le guide de la <a href="/fr/guides/tva-auto-entrepreneur-maroc/">taxe et de ce régime</a> évite la facture bricolée.</p>
<p>La SARL à associé unique tient quand une seule personne veut une société, et une limite sur les dettes civiles. La SARL à plusieurs tient quand on est deux ou plus, avec des parts et un gérant nommé. C’est le départ le plus fréquent pour un riad, un commerce, une activité de services. La <a href="/fr/creation-entreprise/">création</a> se prépare sur cette base tant qu’un besoin précis n’en exige pas une autre.</p>
<p>La <a href="/fr/guides/societe-par-actions-simplifiee-s-a-s/">société par actions simplifiée</a> sert quand les statuts doivent organiser une liberté que la SARL ne donne pas, par exemple une entrée d’investisseurs déjà écrite. Elle n’est pas « plus moderne » pour un riad de famille. La société anonyme est plus lourde. La loi qui la régit pose un plancher de capital, que l’on relit et que l’on ne confond pas avec celui, absent au même niveau, de la SARL. On ne la crée pas pour un premier été.</p>
<h2 id="dehors">Depuis l’étranger, et plus tard</h2>
<p>Une <a href="/fr/guides/succursale-au-maroc/">succursale</a> n’est pas une société marocaine. Elle laisse la maison mère engagée. Un MRE qui veut un véhicule local choisit en général une société de droit marocain, pas un simple bureau. La <a href="/fr/domiciliation/">domiciliation</a> peut donner l’adresse, dans un contrat qui le dit. Elle ne choisit pas la forme.</p>
<p>Changer plus tard se fait par une <a href="/fr/guides/transformation-sarl-en-sa/">transformation</a>, avec un dossier, pas avec un nouveau cachet. Le <a href="/fr/guides/fiscalite-au-maroc/">cadre fiscal</a> dépend ensuite de la forme et de l’activité : on ne promet pas le même impôt à un auto-entrepreneur et à une SARL.</p>
<h2 id="questions-forme">Questions de premier rendez-vous</h2>
${faqBlock(formesFaq)}
${cabinet('Dites l’activité, le nombre de personnes, et si vous vivez ici. Le cabinet oriente la forme. Il ne dépose pas les statuts à votre place.')}`,
    formesFaq
  ),

  'retenue-a-la-source-quels-sont-les-produits-soumis': page(
    'Avant de payer, demander si un prélèvement est dû',
    'Prélèvements sur paiements | Felexia Conseils',
    'Dividende, intérêt, honoraire versé à l’étranger : la société qui paie vérifie le prélèvement, le moment, et le dépôt.',
    `<p>La SARL s’apprête à payer trois choses le même vendredi : un dividende à l’associé, un intérêt à un prêteur, et un logo dessiné depuis l’Espagne. Trois virements, trois questions. Le prélèvement, quand le texte le met à la charge de celui qui paie, se vérifie avant que l’argent parte. Le découvrir à la déclaration annuelle est déjà tard.</p>
<h2 id="trois-paiements">Trois paiements, trois lectures</h2>
<p>Les sommes liées aux parts, dont le <a href="/fr/guides/retenue-a-la-source-sur-dividendes-au-maroc/">dividende</a>, ne se lisent pas comme un intérêt, ni comme un honoraire. Les produits de placements à revenu fixe ont leur propre geste. Les paiements vers une personne établie dehors, pour un service utilisé ici, aussi. Un tableau de pourcentages recopié d’une année sur l’autre est faux dès que le texte bouge. Cette page n’en grave aucun.</p>
<p>Le moment n’est pas seulement le jour où la banque débite. La mise à disposition, et parfois l’inscription au compte de la personne, suffisent à déclencher le geste. Laisser l’argent « à disposition » dans la société, tout en disant qu’il appartient déjà à l’associé, ne gèle pas le calendrier.</p>
<h2 id="qui-depose">Qui dépose, et ce que le bénéficiaire croit</h2>
<p>C’est la société qui paie qui retient et qui reverse, dans le délai du texte. Le bénéficiaire ne « se débrouille » pas à sa place. Selon le produit, le prélèvement peut libérer l’impôt de la personne, ou seulement s’imputer sur celui qu’elle devra encore. Promettre que « c’est fini pour lui » sans lire le cas est une phrase de trop.</p>
<p>Une <a href="/fr/guides/conventions-fiscales-maroc/">convention</a> peut réduire ce qui est dû à un résident d’un autre pays. Elle ne supprime pas le devoir de vérifier, ni le dépôt. Le <a href="/fr/guides/residence-fiscale-en-droit-marocain/">lieu où la personne est établie</a> se qualifie avec des faits, pas avec l’adresse inscrite sur la facture.</p>
<h2 id="questions-payer">Questions du vendredi</h2>
${faqBlock(prelevementFaq)}
${cabinet('Listez les paiements prévus ce mois-ci et le pays du bénéficiaire. Le cabinet dit lesquels demandent un geste avant le virement. Il ne reverse pas à votre place.')}`,
    prelevementFaq
  ),

  'loi-de-finance-2024': page(
    'Lire la loi de finances de 2024 sans l’appliquer en 2026',
    'Loi de finances 2024 | Felexia Conseils',
    'Ce qu’une SARL de Marrakech retient encore de cette loi, ce que les textes suivants ont déplacé, et pourquoi une facture actuelle ne garde pas les paramètres de 2024.',
    `<p>Une note circule encore dans les téléphones : « la loi de finances 2024 a tout changé ». Elle a ouvert des mouvements, surtout sur la taxe sur la valeur ajoutée, et elle a touché d’autres impôts. Elle n’est pas le texte de cette année. L’appliquer telle quelle sur une facture ou une liasse actuelle, c’est travailler avec un calendrier arrêté. On s’en sert pour comprendre d’où viennent certaines règles encore vivantes. On ne s’en sert pas comme mode d’emploi du mois en cours.</p>
<h2 id="taxe">Ce qui a été engagé sur la taxe</h2>
<p>Cette loi a lancé le rapprochement du barème, poursuivi ensuite. Le détail utile aujourd’hui est sur la page qui dit de <a href="/fr/guides/reforme-tva-maroc-2024-2026/">relire le taux avant d’imprimer la facture</a>. On n’y cherche pas un pourcentage de 2024 pour l’appliquer maintenant. Le <a href="/fr/guides/tva-au-maroc-champ-dapplication/">champ</a> et les <a href="/fr/guides/obligations-declaratives-tva-maroc/">déclarations</a> comptent davantage qu’un résumé de mesures.</p>
<h2 id="autres">L’impôt des sociétés, le revenu, les fenêtres closes</h2>
<p>Le barème de l’impôt des sociétés s’est suivi d’une loi à l’autre. Le <a href="/fr/guides/calcul-de-limpot-sur-les-societes/">calcul</a> renvoie à ce que l’administration indique pour l’année du dépôt. Graver un taux de 2024 sur une liasse récente est une erreur de millésime.</p>
<p>Des personnes ont entendu, alors, qu’une fenêtre permettait de régulariser une situation ou des avoirs détenus dehors. Cette fenêtre avait des dates et des conditions. On ne la rouvre pas parce qu’un proche s’en souvient. Si un texte plus récent a repris le sujet, c’est lui qu’on lit. Le cabinet ne promet pas qu’une démarche close est encore offerte.</p>
<h2 id="usage">À quoi sert encore cette lecture</h2>
<p>Elle sert à expliquer un contrat signé cette année-là, un paramètre de caisse jamais remis à jour, une note d’un conseiller de l’époque. Elle ne sert pas à optimiser l’année en cours. Une société créée récemment part du texte d’aujourd’hui. Une société déjà là vérifie ce qui, dans ses habitudes, date encore de ce millésime.</p>
<p>Le <a href="/fr/conseil-fiscal/">conseil fiscal</a> consiste à faire ce tri sur le dossier réel, pas à réciter les mesures d’une loi ancienne.</p>
<h2 id="questions-loi">Questions de millésime</h2>
${faqBlock(ldfFaq)}
${cabinet('Dites ce que vous appliquez encore « parce que 2024 ». Le cabinet vérifie si le texte d’aujourd’hui dit autre chose. Il ne réécrit pas la loi.')}`,
    ldfFaq
  ),

  'embaucher-premier-salarie-maroc': page(
    'Passer de « on se débrouille » au premier bulletin',
    'Premier salarié | Felexia Conseils',
    'Caisse sociale, contrat, déclaration et paie : l’ordre des gestes pour une SARL ou une SARL AU de Marrakech qui embauche pour la première fois.',
    `<p>Jusqu’ici, le gérant et un proche tiennent le riad. La saison déborde. On veut « quelqu’un ». Le premier réflexe est de faire commencer lundi et de voir les papiers après. L’ordre est l’inverse. Une SARL qui n’a jamais eu de salarié n’est pas encore employeur auprès de la caisse. Un bulletin ne se fabrique pas le vendredi soir sur un modèle trouvé en ligne.</p>
<h2 id="ordre">L’ordre des gestes</h2>
<ul>
<li>Immatriculer la société comme employeur, avant de parler d’un premier jour de travail.</li>
<li>Écrire le contrat : CDI ou CDD, avec un motif que le code accepte pour le second. L’essai n’est pas un CDD déguisé. Le <a href="/fr/guides/periode-essai-maroc/">temps d’essai</a> a ses durées.</li>
<li>Déclarer l’entrée de la personne dans le délai que la caisse indique. Le mois « pour voir » n’existe pas.</li>
<li>Mettre en place la paie : minimum du décret du mois, retenue d’impôt sur le revenu, déclaration sociale. Le <a href="/fr/guides/smig-smag-salaire-minimum-au-maroc/">minimum</a> et la <a href="/fr/guides/audit-paie-checklist-cnss/">liste de paie</a> se lisent ensemble.</li>
<li>Couvrir les accidents du travail et les maladies professionnelles auprès d’un assureur. La caisse sociale ne tient pas lieu de cette assurance.</li>
</ul>
<p>Le <a href="/fr/guides/contrat-de-travail-au-maroc/">contrat</a> et la <a href="/fr/guides/declaration-cnss-maroc/">déclaration sociale</a> sont deux pages distinctes. Les remplir à moitié, l’une sans l’autre, est le dossier que l’inspection retrouve.</p>
<h2 id="famille">Le proche, le salarié étranger, le gérant</h2>
<p>Un cousin qui tient le service chaque semaine n’est pas « de la famille, donc hors cadre ». S’il travaille de façon habituelle, il a un contrat, un minimum, une déclaration. Un coup de main vraiment exceptionnel ne se confond pas avec un poste.</p>
<p>Un salarié qui n’est pas marocain suit le guide pour <a href="/fr/guides/recruter-un-salarie-etranger/">recruter un salarié étranger</a>, avant le premier jour, pas après. Le gérant lui-même n’est pas automatiquement le premier salarié : son <a href="/fr/guides/gerant-dune-sarl-au-maroc/">statut</a> se qualifie à part.</p>
<h2 id="questions-embauche">Questions du premier lundi</h2>
${faqBlock(embaucheFaq)}
${cabinet('Dites si la société a déjà un numéro d’employeur, et qui doit commencer. Le cabinet met les gestes dans l’ordre. Il n’embauche pas à votre place et ne dépose pas l’accident du travail.')}`,
    embaucheFaq
  )
};
