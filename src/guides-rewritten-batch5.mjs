// Fifth batch. Stable rules of company and tax law are named.
// Rates that move with the finance law, a decree or a circular are not copied.
const phone = 'Téléphone/WhatsApp : 06 61 40 03 52';

function page(title, seoTitle, description, html, faq) {
  return {title, seoTitle, excerpt: description, metaTitle: title, metaDescription: description, html, faq, modifiedDate: '2026-12-17'};
}

function faqBlock(items) {
  return items.map(item => `<details><summary>${item.question}</summary><p>${item.answer}</p></details>`).join('\n');
}

const cabinet = extra => `<h2 id="cabinet">Ce que le cabinet prépare, et où il s’arrête</h2><p>${extra} Felexia Conseils est un cabinet privé à Marrakech, expérience depuis 2013. Il range les pièces et les questions. Il ne signe pas à la place du gérant, il ne dépose pas à la place de l’administration, et il ne fixe pas un impôt à la place du texte. ${phone}</p><p><a href="/fr/contact/">Écrire au cabinet</a> avec l’activité, la forme déjà choisie ou encore ouverte, et les pièces déjà réunies.</p>`;

const controleurFaq = [
  {question: 'Le gérant qui tient lui-même le tableur a-t-il déjà ce métier ?', answer: 'Il a une lecture. Le métier commence quand quelqu’un compare, chaque mois, ce qui était prévu et ce qui s’est passé, puis dit quelle décision en sort. Un fichier ouvert seulement en décembre ne fait pas ce travail.'},
  {question: 'Faut-il un diplôme d’expert pour occuper le poste ?', answer: 'Non. L’expert a un titre et une mission légale sur les comptes. Le contrôleur lit la marche de l’activité. Les deux se parlent. L’un ne remplace pas l’autre.'},
  {question: 'Un riad de douze personnes doit-il embaucher tout de suite ?', answer: 'Pas forcément. Beaucoup commencent par un rendez-vous mensuel, avec les mêmes cinq indicateurs. Le poste se justifie quand ce rendez-vous déborde, pas parce qu’un voisin a recruté.'},
  {question: 'Un logiciel de caisse dispense-t-il de la lecture ?', answer: 'Non. La caisse dit ce qui a été encaissé. Elle ne dit pas si août paie janvier, ni si le linge coûte plus que prévu. Quelqu’un doit encore lire.'}
];

const fondsFaq = [
  {question: 'Vendre les parts de la SARL, est-ce vendre le commerce ?', answer: 'Non. Les parts sont des titres. Le commerce est l’outil avec lequel la société travaille. L’acheteur des parts reprend la société, ses dettes comprises. L’acheteur du commerce reprend ce que l’acte énumère, pas automatiquement la personne morale.'},
  {question: 'Le matériel de la cuisine part-il toujours avec la clientèle ?', answer: 'Seulement s’il est dans l’acte. Un four loué, un stock déjà vendu, ou un véhicule au nom du gérant, ne suivent pas par habitude. On dresse la liste avant de parler de prix.'},
  {question: 'Peut-on payer le vendeur le jour de la signature ?', answer: 'Le prix attend que les créanciers aient pu se manifester, et que les inscriptions prises sur le commerce aient été purgées. Payer trop tôt, sur un compte personnel, laisse le repreneur seul face à une opposition.'},
  {question: 'Un MRE peut-il signer depuis l’étranger ?', answer: 'Oui, si le pouvoir est réel et si l’acte est celui qu’on dépose ici. Une procuration floue, envoyée la veille, ne décrit ni le bail ni les inscriptions. Le cabinet prépare la liste. Il ne signe pas à la place de l’acheteur.'}
];

const teletravailFaq = [
  {question: 'Un message qui dit « tu peux travailler de chez toi » suffit-il ?', answer: 'Non. On écrit le lieu, les horaires de joignabilité, le matériel, et ce qui reste dû comme pour un poste dans le riad. Une phrase dans une conversation ne fixe rien de tout cela.'},
  {question: 'Le salarié à la maison sort-il de la caisse sociale ?', answer: 'Non, tant qu’il reste salarié. Le lieu ne change pas l’affiliation. On déclare l’entrée, la paie et la sortie comme pour l’équipe qui est sur place.'},
  {question: 'Doit-on verser une somme fixe parce que la personne est chez elle ?', answer: 'Aucune somme automatique n’est due par le seul fait du lieu. Si l’employeur indemnise le connexion ou l’espace, on le dit, on le justifie, et on vérifie comment cette somme se traite. On n’invente pas un forfait pour faire moderne.'},
  {question: 'La personne peut-elle s’installer dans un autre pays sans rien changer ?', answer: 'Non. Le contrat a été pensé ici. Travailler depuis l’étranger pose une autre question, fiscale et sociale, que le confort du wifi ne règle pas. On en parle avant le départ, pas au retour.'}
];

const representantFaq = [
  {question: 'Le cousin qui habite Guéliz peut-il « faire office » sans papier ?', answer: 'Non. Le répondant est désigné, domicilié ici, et accepté par l’administration. Une adresse de complaisance, sans mandat et sans dépôt, ne crée pas la désignation.'},
  {question: 'Le répondant paie-t-il la taxe à la place du fournisseur, de sa poche ?', answer: 'Il déclare et il verse ce que l’opération doit. Sa responsabilité est solidaire envers le Trésor. Ce n’est pas un prête-nom qu’on oublie après la facture. On écrit qui avance les fonds.'},
  {question: 'Une facture étrangère sans taxe, pour un logo dessiné en Espagne, est-elle close ?', answer: 'Non, si le service est utilisé ici. L’absence de taxe sur le PDF ne décide pas. On qualifie l’usage, puis on voit si la taxe se calcule côté marocain.'},
  {question: 'Le cabinet peut-il être nommé sans que la société comprenne le mandat ?', answer: 'Il peut aider à constituer le dossier. Il n’accepte un mandat que si la société sait ce qui sera déclaré en son nom. Un mandat signé sans lecture est un mauvais départ.'}
];

const vbaFaq = [
  {question: 'Une macro peut-elle remplacer la déclaration ?', answer: 'Non. Elle peut préparer un tableau. La déclaration se relit, se signe et se dépose. Une macro qui « envoie toute seule » sans que personne ne comprenne le chiffre est un risque, pas un gain.'},
  {question: 'Faut-il savoir programmer pour ranger trois fichiers ?', answer: 'Pas pour décider quoi ranger. Il faut savoir quelle colonne est fiable, et qui vérifiera le résultat. Le geste technique vient après ce tri, pas avant.'},
  {question: 'Le fichier des déclarations et le fichier du gérant doivent-ils rester deux ?', answer: 'Ils peuvent se parler. Ils ne se confondent pas. Le fichier qui sert à suivre les nuitées n’est pas le livre. On n’écrase pas l’un avec l’autre.'},
  {question: 'Un outil qui écrit la macro à votre place règle-t-il la question ?', answer: 'Il accélère la frappe. Il ne sait pas si la colonne « arrhes » est un acompte client ou un revenu. Quelqu’un qui connaît le riad relit avant qu’on s’habitue au bouton.'}
];

const impotFaq = [
  {question: 'La SARL et l’auto-entrepreneur paient-ils la même chose ?', answer: 'Non. L’auto-entrepreneur a un régime personnel, avec ses seuils. La société paie l’impôt de la société, et le gérant paie le sien sur ce qu’il retire. Passer de l’un à l’autre ne se fait pas en changeant le tampon.'},
  {question: 'Un MRE qui ne vit pas ici échappe-t-il à l’impôt de sa SARL ?', answer: 'Non. La société est ici. Son résultat se déclare ici. Le lieu de vie du gérant change son impôt personnel, pas celui de la personne morale.'},
  {question: 'Les taxes de la commune sont-elles comprises dans l’impôt de la société ?', answer: 'Non. La taxe professionnelle et la taxe des services communaux vivent à côté. Les payer, ou les oublier, ne se voit pas dans la seule ligne de l’IS.'},
  {question: 'Le taux de cette année est-il écrit sur cette page ?', answer: 'Non. Les taux bougent avec la loi de finances. On les lit l’année du dépôt, sur le texte et sur la page du site qui reprend ce que l’administration publie pour l’impôt des sociétés.'}
];

const champFaq = [
  {question: 'Une activité civile, sans clientèle commerciale, entre-t-elle d’elle-même ?', answer: 'Non. Le champ vise des personnes et des opérations que le texte désigne. Un acte civil isolé ne se déclare pas « pour être tranquille ». On qualifie d’abord.'},
  {question: 'Le taux se choisit-il au plus confortable ?', answer: 'Non. Le taux est celui de l’opération, le mois où elle est faite. Cette page ne le fige pas. Deux activités dans la même SARL peuvent ne pas porter le même taux.'},
  {question: 'Être dehors du champ et être exonéré, est-ce pareil ?', answer: 'Non. Dehors, l’opération n’entre pas. Exonéré, elle entre, et la taxe n’est pas due, avec les conséquences que le texte attache à cette exonération, parfois sur la déduction.'},
  {question: 'Le riad déclare-t-il chaque mois par principe ?', answer: 'Non. Le rythme, mois ou trimestre, dépend du volume et du texte de l’année. On ne garde pas un rythme « parce que l’an dernier c’était ainsi » sans relire.'}
];

const succursaleFaq = [
  {question: 'La succursale a-t-elle son propre capital ?', answer: 'Non. Elle n’est pas une personne morale. L’argent qu’on y met est celui de la société étrangère. On ne rédige pas des statuts de SARL en les appelant succursale.'},
  {question: 'La maison mère reste-t-elle débitrice ?', answer: 'Oui. Les dettes de l’établissement sont les siennes. Une enseigne à Marrakech ne crée pas un écran. C’est précisément ce qui la distingue d’une filiale.'},
  {question: 'Peut-on vendre des nuitées avec un simple bureau de liaison ?', answer: 'Non. Le bureau de liaison ne fait pas de commerce. Dès qu’on facture, on n’est plus dans ce bureau. On choisit une succursale ou une société de droit marocain.'},
  {question: 'L’adresse peut-elle être la boîte d’un ami, le temps du dépôt ?', answer: 'Non. Il faut un bail, un local, ou une domiciliation où le courrier est lu. L’administration et la banque écrivent là. Personne ne les « récupère un jour ».'}
];

const prixFaq = [
  {question: 'Deux sociétés du même propriétaire, toutes les deux à Marrakech, sont-elles hors sujet ?', answer: 'Pas forcément. Dès qu’il y a contrôle et des prix entre elles, la question se pose. Le fait que les deux soient marocaines ne dispense pas de pouvoir expliquer le prix. Le dossier le plus lourd vise en pratique les groupes qui dépassent le seuil, lu l’année du contrôle.'},
  {question: 'Un prix « comme l’an dernier » suffit-il ?', answer: 'Non. On dit pourquoi ce prix, par rapport à quoi, et qui décide. Reprendre le chiffre de l’exercice passé sans regarder le service rendu est le premier trou qu’un contrôle ouvre.'},
  {question: 'Le cabinet peut-il garantir que la méthode sera acceptée ?', answer: 'Non. Il peut décrire l’activité, ranger les comparables que la société possède, et dire ce qui manque. L’administration apprécie. Le cabinet ne négocie pas un accord à sa place.'},
  {question: 'Faut-il attendre la lettre de contrôle pour écrire le dossier ?', answer: 'Non. Le dossier se tient pendant que les prix sont pratiqués. Le reconstituer trois ans après, de mémoire, produit des phrases, pas des preuves.'}
];

const clotureFaq = [
  {question: 'La déclaration du résultat suffit-elle à clore l’année ?', answer: 'Non. À côté, il y a souvent les sommes versées à des tiers, les revenus de titres, et les paiements vers l’étranger. Chacune a son intercalaire. Oublier le petit feuillet ne se rattrape pas en disant que le résultat, lui, était juste.'},
  {question: 'Peut-on déposer quand le gérant rentre, en septembre, pour une clôture de décembre ?', answer: 'Le délai court après la clôture. Il ne s’aligne pas sur les vacances. On prépare avant le départ, ou on donne un pouvoir réel à quelqu’un qui est là. Le retard ne se négocie pas par un message.'},
  {question: 'Un résultat négatif dispense-t-il du dépôt ?', answer: 'Non. La perte se déclare, et elle s’explique. Le guide sur l’origine du déficit dit ce que la note doit montrer. Le silence n’est pas une case à zéro.'},
  {question: 'Le papier envoyé par porteur vaut-il encore dépôt ?', answer: 'Le chemin normal est désormais électronique. Un double dans un tiroir ne prouve pas que l’administration a reçu. On garde l’accusé, pas seulement le fichier.'}
];

const capitalFaq = [
  {question: 'Le gérant seul, dans une SARL à associé unique, vote-t-il quand même ?', answer: 'Oui. La décision est la sienne, mais elle se rédige, elle modifie les statuts, et elle se dépose. « J’ai viré sur le compte » ne suffit pas à augmenter le capital.'},
  {question: 'Un associé peut-il être écarté de la souscription ?', answer: 'Les associés déjà là ont, en principe, la priorité pour souscrire. Y renoncer se fait clairement. Décider dans un coin, puis présenter le fait accompli, se retourne le jour où l’écarté lit le registre.'},
  {question: 'Compenser une créance du gérant, est-ce apporter de l’argent ?', answer: 'C’est un mode prévu, si la créance est certaine, liquide et exigible. Une note de frais floue, ou une avance jamais comptée, ne se transforme pas en capital par un avenant d’une ligne.'},
  {question: 'L’apport d’un local exige-t-il un regard extérieur ?', answer: 'Souvent oui. La loi permet parfois aux associés d’écarter ce regard, à des conditions de montant et d’unanimité qu’on relit, qu’on n’improvise pas. Sans ce regard quand il est dû, l’augmentation est fragile.'}
];

const minimaleFaq = [
  {question: 'Une année en perte efface-t-elle tout paiement ?', answer: 'Non. Le plancher se compare à l’impôt calculé sur le résultat. On verse le plus élevé des deux. La perte n’éteint le plancher que si une exemption du texte s’applique vraiment.'},
  {question: 'Le surplus versé à cause du plancher se récupère-t-il l’année d’après ?', answer: 'Non. Ce qui dépasse l’impôt du résultat est définitif. Ce n’est pas un acompte qu’on se fait rendre. Le confondre avec les acomptes fausse la trésorerie de l’année suivante.'},
  {question: 'Une SARL ouverte en juin paie-t-elle ce plancher dès le premier mois ?', answer: 'Les premiers exercices d’une société nouvelle peuvent être écartés, si les conditions du texte sont réunies. On lit la durée et les activités exclues. On ne plaque pas un souvenir.'},
  {question: 'La base est-elle le bénéfice ?', answer: 'Non. Le plancher part d’une assiette de chiffre, pas du bénéfice. Les produits qui entrent et ceux qui sortent se lisent dans le texte de l’année. Un bénéfice faible avec un gros volume de ventes ne met pas le plancher à zéro.'}
];

const provisionsFaq = [
  {question: 'Décider en décembre qu’« on met 100 000 de côté » suffit-il ?', answer: 'Non. On nomme le risque, on dit pourquoi il est probable, et on estime le montant avec les pièces. Une somme ronde, sans dossier, se réintègre.'},
  {question: 'Un client qui ne paie plus ouvre-t-il la provision le mois du retard ?', answer: 'Le retard ne suffit pas. Pour une créance douteuse, le texte demande en pratique qu’une action soit engagée, pas seulement une relance polie. On date l’action. On ne date pas l’humeur.'},
  {question: 'La provision devient sans objet. Que fait-on ?', answer: 'On la reprend. La laisser dans les comptes après la fin du risque est une charge qui n’existe plus. La reprise entre dans le résultat de l’année où le risque tombe.'},
  {question: 'Le stock de linge abîmé se traite-t-il comme un litige client ?', answer: 'Non. L’un est une dépréciation de bien. L’autre est un risque sur un tiers. Les deux peuvent être légitimes. Les pièces ne sont pas les mêmes, et on ne les additionne pas dans une seule ligne.'}
];

const stableFaq = [
  {question: 'Une société étrangère sans bureau ici est-elle toujours hors d’impôt ?', answer: 'Non. L’absence d’enseigne ne suffit pas. Une activité habituelle, un lieu fixe, ou une personne qui engage la société ici, peuvent suffire. On décrit les faits avant de conclure.'},
  {question: 'Un chantier de trois semaines est-il le même dossier qu’une agence ouverte à l’année ?', answer: 'Non. L’occasion isolée et l’établissement durable ne se traitent pas ensemble. On dit la durée, le contrat, et qui signe sur place.'},
  {question: 'La convention avec le pays de la maison mère efface-t-elle le texte marocain ?', answer: 'Elle l’emporte quand elle s’applique, sur les points qu’elle règle. Sans convention, ou hors de son champ, on reste au texte interne. On ne cite pas « la convention » sans l’avoir ouverte.'},
  {question: 'Ouvrir une succursale et avoir un établissement stable, est-ce le même mot ?', answer: 'Souvent les faits coïncident, pas le vocabulaire. La succursale est une forme d’immatriculation. L’établissement stable est une question d’impôt. On peut avoir à traiter les deux, chacun avec ses papiers.'}
];

const residenceFaq = [
  {question: 'Garder une maison à la palmeraie rend-il résident, même si l’emploi est en France ?', answer: 'Un foyer permanent ici est un critère. L’emploi ailleurs est un autre fait. Quand les deux pays revendiquent, la convention départage. On ne choisit pas le pays le plus doux sur un tableur.'},
  {question: 'Compter les nuits au riad de la famille, est-ce compter une présence ?', answer: 'On compte les jours réellement passés au Maroc, pas les jours « où l’on aurait pu venir ». Le seuil est celui du texte. Un agenda incomplet se retourne contre celui qui l’invoque.'},
  {question: 'Le résident est-il imposé sur ce qu’il gagne dehors ?', answer: 'En principe, oui, sur l’ensemble de ses revenus, sous réserve de la convention qui évite de payer deux fois la même somme. Le non-résident, lui, est concerné par ce qui trouve sa source ici.'},
  {question: 'Le gérant de la SARL et la personne physique se qualifient-ils ensemble ?', answer: 'Non. La société a son propre dossier. La personne a le sien. Être gérant ne dit pas, à lui seul, où la personne a son foyer.'}
];

const commissaireFaq = [
  {question: 'L’associé qui apporte le riad peut-il évaluer son bien lui-même ?', answer: 'Il propose une valeur. Quand la loi demande un commissaire, c’est une autre personne qui écrit le rapport. L’apporteur ne se contrôle pas.'},
  {question: 'Les associés peuvent-ils écarter ce rapport ?', answer: 'Parfois, dans la SARL, s’ils sont unanimes et si les apports restent sous les plafonds que la loi écrit. On vérifie les deux. L’unanimité seule, sur un immeuble, ne suffit pas.'},
  {question: 'Le cabinet signe-t-il comme commissaire ?', answer: 'Non. Il prépare les pièces que le commissaire lira. La mission, la responsabilité et la signature sont celles du commissaire nommé.'},
  {question: 'Changer la SARL en société anonyme se fait-il sans regard sur l’actif net ?', answer: 'Non. La transformation vérifie que l’actif net couvre le capital. Le guide sur le passage d’une SARL à une société anonyme reprend ce moment. On ne change pas l’en-tête avant ce contrôle.'}
];

const prorataFaq = [
  {question: 'Le riad qui mélange nuitées et location nue déduit-il tout ?', answer: 'Non. Les nuitées et un bail nu ne donnent pas le même droit. Les dépenses communes se déduisent pour la fraction que le texte retient. Le reste est une charge, pas une taxe récupérable.'},
  {question: 'Le pourcentage de janvier s’applique-t-il sans retour en fin d’année ?', answer: 'On part d’une fraction provisoire, puis on la compare à l’année réelle. L’écart se régularise. Garder le pourcentage « du business plan » toute l’année est une erreur classique.'},
  {question: 'Un four acheté en mars se régularise-t-il seulement l’année de l’achat ?', answer: 'Non. Une immobilisation se suit pendant la durée que le texte fixe, plus longue pour un bâtiment que pour un matériel. On garde la fiche. On ne solde pas le sujet à la clôture suivante.'},
  {question: 'Arrondir à 100 % parce que la location nue est petite, est-ce acceptable ?', answer: 'Non. La petite activité compte dans le dénominateur. La faire disparaître pour récupérer toute la taxe d’amont est le geste qu’un contrôle reconstitue facilement.'}
];

const creditFaq = [
  {question: 'Un crédit qui apparaît en mars est-il viré tout seul ?', answer: 'Non. Le réflexe ordinaire est de le reporter sur la période suivante. Le remboursement est une demande, dans les cas que le texte ouvre, avec un dossier. Personne ne verse parce que la case est négative.'},
  {question: 'L’exportateur et le riad qui investit sont-ils le même cas ?', answer: 'Non. L’un a des ventes qui n’ont pas collecté de taxe. L’autre a déduit sur des travaux alors que les recettes ne sont pas encore là. Les pièces demandées ne se copient pas d’un dossier à l’autre.'},
  {question: 'Déposer six mois après la fin du délai « pour compléter » sauve-t-il la demande ?', answer: 'Non. Le hors délai est un motif de refus à lui seul. On date la demande avant de chercher la dernière facture manquante, ou on assume le report.'},
  {question: 'Une facture au nom du gérant, payée par la société, entre-t-elle dans le crédit ?', answer: 'Non. La taxe déductible est celle des achats de la société, sur une pièce à son nom, pour son activité. Le mélange des portefeuilles est un motif classique de rejet.'}
];

const bourseFaq = [
  {question: 'Entrer en bourse baisse-t-il l’impôt dès l’année de la cotation ?', answer: 'Le texte fait partir l’avantage sur une série d’exercices qui commence après celui de l’introduction. On lit le point de départ dans l’article, on ne l’avance pas « pour l’annonce ».'},
  {question: 'Le pourcentage de réduction est-il le même pour tout le monde ?', answer: 'Non. L’article distingue selon la part du capital réellement ouverte au public. Cette page ne fige pas les pourcentages : ils se lisent l’année de l’opération.'},
  {question: 'Quitter la cote trois ans plus tard laisse-t-il l’avantage acquis ?', answer: 'Non, si le départ intervient avant la durée que l’article impose. L’avantage peut être repris. On ne traite pas la radiation comme un détail de communication.'},
  {question: 'L’actionnaire est-il concerné par la même réduction ?', answer: 'Non. La réduction vise l’impôt de la société. Les dividendes et les gains de cession de l’actionnaire suivent leurs propres règles.'}
];

const autoLiqFaq = [
  {question: 'Le prestataire étranger n’a pas facturé de taxe. Rien n’est dû ?', answer: 'Pas pour autant. Si le service est utilisé ici, l’acheteur peut avoir à calculer la taxe lui-même. L’oubli sur la facture étrangère ne ferme pas la déclaration marocaine.'},
  {question: 'L’opération est-elle neutre pour un riad qui déduit toute sa taxe ?', answer: 'Souvent oui : la taxe calculée et la taxe déduite se compensent, si le droit à déduction est entier. Dès que la déduction n’est que partielle, ou fermée, l’autoliquidation coûte.'},
  {question: 'Est-ce la même chose que la retenue sur un paiement à l’étranger ?', answer: 'Non. La retenue porte sur le revenu du prestataire. Ici, on parle de la taxe sur l’opération. Les deux peuvent coexister. Les annuler l’une par l’autre est une erreur de colonne.'},
  {question: 'Un abonnement logiciel payé par carte, sans contrat, sort-il du sujet ?', answer: 'Non. Le mode de paiement ne qualifie pas le service. On dit qui utilise l’outil, et où. Puis on voit si la taxe se calcule ici.'}
];

export const rewrittenBatch5 = {
  'controleur-gestion-maroc': page(
    'Lire les chiffres du riad avant la fin du mois',
    'Contrôle de gestion à Marrakech | Felexia',
    'Ce qu’un gérant de SARL à Marrakech peut demander à un contrôleur de gestion, sans embaucher pour imiter un grand groupe.',
    `<p>Le gérant d’un riad de la médina découvre en novembre que l’été a payé les salaires, et que l’automne ne paie plus le linge. Le tableur existe. Personne ne l’a ouvert depuis la haute saison. Le contrôle de gestion, dans une petite SARL, n’est pas un service décoratif. C’est le rendez-vous où l’on compare ce qui était prévu et ce qui s’est passé, pendant qu’il est encore temps de décider.</p>
<h2 id="lecture">Cinq lignes, pas un tableau de quarante</h2>
<p>On tient peu de choses, mais on les tient vraiment. Pour un hébergement à Marrakech, cinq lignes suffisent souvent à commencer : nuitées prévues et nuitées faites, prix moyen encaissé, masse payée à l’équipe, achats de linge et de cuisine, trésorerie à trente jours. Une société de services n’aura pas les nuitées. Elle aura les jours vendus, les jours passés chez le client, et les factures encore ouvertes.</p>
<p>Le <a href="/fr/guides/elaborer-1-budget-au-maroc/">budget de l’année</a> est la première colonne. Sans elle, le contrôleur ne contrôle rien : il raconte. Avec elle, l’écart a un sens. Août au-dessus du budget n’est pas « une bonne nouvelle » si le budget ignorait déjà la haute saison.</p>
<h2 id="personne">Qui fait cette lecture</h2>
<p>Dans beaucoup de dossiers, personne n’a le titre. Le gérant la fait, ou un proche, ou le cabinet une fois par mois. Le poste salarié se justifie quand le volume déborde ce rendez-vous : plusieurs activités, une équipe qui change chaque semaine, des chantiers en parallèle. Recruter pour « avoir un contrôleur comme les grands » avant d’avoir cinq lignes fiables produit un recrutement, pas une lecture.</p>
<p>Ce métier n’est pas celui de l’expert qui certifie les comptes, ni celui du fiscaliste qui qualifie une déclaration. Les trois peuvent travailler ensemble. Les confondre fait signer au contrôleur une déclaration qu’il ne porte pas, ou demander au cabinet de « surveiller la caisse » sans lui donner les pièces.</p>
<h2 id="outils">Les outils, après les questions</h2>
<p>Un cahier tenu peut suffire au début. Un tableur aussi, s’il a un propriétaire et une date de mise à jour. Un logiciel de caisse ou un outil de réservation aide s’il dit la vérité sur les encaissements. Il ne décide pas à la place du gérant. Changer d’outil chaque saison, parce qu’un commercial est passé, empêche de comparer janvier avec janvier.</p>
<p>Les tâches répétitives du tableur peuvent s’alléger. Le guide sur les <a href="/fr/guides/automatisation-vba/">fichiers que le gérant répète à la main</a> dit où s’arrêter. Une macro n’est pas une embauche, et une embauche n’est pas une macro.</p>
<h2 id="questions">Ce que les gérants demandent</h2>
${faqBlock(controleurFaq)}
${cabinet('Apportez le dernier budget, même incomplet, et deux mois de caisse. Le cabinet dit si un rendez-vous mensuel suffit, ou si un poste se justifie. Il ne recrute pas à votre place.')}`,
    controleurFaq
  ),

  'fonds-commerce-maroc': page(
    'Vendre le commerce, ce n’est pas vendre les parts',
    'Vendre un fonds de commerce | Felexia',
    'Clientèle, bail, matériel : ce qu’un repreneur à Marrakech met dans l’acte, et pourquoi le prix ne se verse pas le jour de la signature.',
    `<p>Deux cousins veulent reprendre un café sur la place. L’un parle d’acheter « la société ». L’autre parle d’acheter « le fonds ». Le vendeur, lui, veut un chèque le vendredi. Les trois phrases ne décrivent pas la même opération. Le commerce, au sens de la loi commerciale, est l’ensemble avec lequel on sert la clientèle. Les parts sont autre chose : elles donnent la société, avec son passé fiscal et ses dettes.</p>
<h2 id="liste">Ce qui se vend, écrit noir sur blanc</h2>
<p>On sépare ce qui ne se touche pas et ce qui est dans le local. D’un côté, la clientèle, l’enseigne, le nom, le droit au bail, parfois une marque ou une autorisation qui ne se transporte pas toute seule. De l’autre, le matériel, l’outillage, les marchandises, si l’acte les vise. Un véhicule immatriculé au nom du gérant, un four sous contrat de location, un stock déjà livré à un traiteur, ne suivent pas parce que « tout le monde le sait ».</p>
<p>Le <a href="/fr/guides/bail-commercial-maroc/">bail</a> est souvent la pièce que la banque regarde avant le chiffre. Sans droit au local, la clientèle du café ne se déplace pas avec le repreneur. On lit la cession du bail dans le contrat, on ne la suppose pas.</p>
<h2 id="prix">Le prix attend les créanciers</h2>
<p>L’acte se fait par écrit. Il se publie. Les créanciers du vendeur peuvent s’opposer, et les garanties déjà prises sur le commerce se purgent avant que le vendeur encaisse tranquillement. Le prix reste en sécurité pendant ce temps. Le verser sur un compte personnel, le jour de la poignée de main, laisse l’acheteur face à une opposition qu’il ne pourra plus payer avec l’argent déjà parti.</p>
<p>La valeur, elle, ne sort pas d’un barème collé au mur. On regarde ce que le commerce gagne vraiment, ce que le bail pèse, et ce que le matériel vaut encore. Un multiple recopié d’une conversation de souk n’est pas une évaluation. Le cabinet peut mettre les chiffres en ordre. Il ne promet pas le prix « du marché ».</p>
<h2 id="autres">Trois opérations qu’on cesse de mélanger</h2>
<ul>
<li>La vente du commerce, décrite ici.</li>
<li>La vente des parts, qui emporte la société entière.</li>
<li>La mise en location de l’exploitation, qui laisse le propriétaire du commerce en place et confie la marche à un autre. Ce n’est pas une vente.</li>
</ul>
<p>Donner le commerce en garantie à la banque est encore un autre geste. Le guide sur le <a href="/fr/guides/nantissement-fonds-commerce-maroc/">nantissement</a> le reprend. On ne signe pas cette garantie dans la même hâte que la promesse de vente.</p>
<h2 id="questions">Questions de repreneurs</h2>
${faqBlock(fondsFaq)}
${cabinet('Apportez le projet d’acte, le bail et la liste du matériel. Le cabinet dit ce qui est vraiment vendu, et ce qui doit attendre. Il ne négocie pas le prix à votre place.')}`,
    fondsFaq
  ),

  'teletravail-au-maroc': page(
    'Faire travailler depuis la maison sans improviser le contrat',
    'Télétravail et contrat au Maroc | Felexia',
    'Lieu, matériel, caisse sociale et données : ce qu’une SARL à Marrakech écrit quand un salarié ne vient plus au riad.',
    `<p>La responsable des réservations habite à l’Agdal. Le gérant, qui vit une partie de l’année en France, trouve pratique qu’elle réponde de chez elle. Rien n’est écrit. Le premier incident arrive un jour de panne : qui doit le matériel, qui répond au client, et le bulletin de paie change-t-il ? Le code qui régit le travail n’a pas fait du lieu un détail. Il n’a pas non plus créé, à lui seul, un régime spécial qu’on pourrait recopier d’un autre pays.</p>
<h2 id="ecrit">Ce qu’on écrit, parce que le code ne le devine pas</h2>
<p>Le contrat ou l’avenant dit où la personne travaille, quels jours elle est joignable, et comment on mesure le travail quand on ne la voit pas passer la porte. Il dit aussi ce qui ne change pas : le salaire, la durée, le lien de subordination. Appeler l’arrangement « freelance » pour éviter un avenant, alors que les horaires et les outils restent ceux du riad, ne change pas la réalité.</p>
<p>Le <a href="/fr/guides/contrat-de-travail-au-maroc/">contrat de travail</a> reste le bon support. Une charte d’équipe peut préciser les usages. Elle ne retire pas un droit, et elle ne remplace pas l’avenant si le lieu convenu change pour de bon.</p>
<h2 id="materiel">Le matériel, la sécurité, les données</h2>
<p>On dit qui fournit l’ordinateur, qui paie la connexion, et qui reprend l’appareil si la personne part. L’employeur ne se décharge pas de la sécurité en disant que l’accident aurait eu lieu « à la maison ». Il organise ce qu’il peut organiser : des horaires tenables, un outil qui fonctionne, une consigne claire. Il ne surveille pas le salon par une caméra.</p>
<p>Les fichiers clients qui partent sur l’ordinateur personnel, ou sur une messagerie ouverte, posent la question des données. Le guide sur la <a href="/fr/guides/sanctions-cndp-risques-penaux-amendes/">loi 09-08 dans une entreprise</a> rappelle qu’un téléphone professionnel qui reçoit des noms est déjà un fichier. Le lieu du travail ne le fait pas disparaître.</p>
<h2 id="social">La paie et la caisse ne déménagent pas</h2>
<p>Tant que la personne est salariée, elle reste déclarée. Le <a href="/fr/guides/declaration-cnss-maroc/">dépôt auprès de la caisse</a> suit l’entrée, la paie et la sortie. Une indemnité versée parce que la personne travaille chez elle n’est pas automatique. Si on en verse une, on la nomme, on la justifie, et on vérifie son traitement. On ne l’appelle pas « prime de panier » pour la faire passer.</p>
<p>Travailler depuis un autre pays est une autre affaire. Le wifi de la famille à l’étranger ne déplace ni l’impôt ni la protection sociale. On qualifie avant le billet d’avion.</p>
<h2 id="questions">Questions d’employeurs</h2>
${faqBlock(teletravailFaq)}
${cabinet('Décrivez le poste, le lieu réel et le matériel déjà donné. Le cabinet prépare l’avenant. Il ne transforme pas un salarié en prestataire par un changement de mot.')}`,
    teletravailFaq
  ),

  'representation-fiscale-au-maroc': page(
    'Quand un fournisseur étranger a besoin d’un répondant fiscal',
    'Représentant fiscal au Maroc | Felexia',
    'Désigner, ici, la personne qui déclare la taxe d’un opérateur établi dehors, et ce que ce mandat engage vraiment.',
    `<p>Un riad paie un architecte installé à Barcelone et une plateforme qui envoie les réservations. Les deux factures arrivent sans taxe marocaine. Le gérant range les PDF et croit le sujet clos. Pour certaines opérations faites par quelqu’un qui n’est pas établi ici, le texte fiscal demande un répondant domicilié au Maroc, solidaire du paiement. Ce répondant n’est ni un traducteur, ni une boîte aux lettres.</p>
<h2 id="quand">Quand la question se pose</h2>
<p>Elle se pose quand l’opération entre dans la taxe et que le fournisseur n’est pas en mesure de la déclarer lui-même ici. Un service utilisé au Maroc, rendu par une société sans établissement sur place, est le cas le plus fréquent dans les dossiers du cabinet. Une livraison de biens à l’importation suit, elle, la douane : on ne copie pas le même papier.</p>
<p>Le guide sur l’<a href="/fr/guides/autoliquidation-tva-maroc/">autoliquidation</a> décrit le geste voisin, celui où l’acheteur calcule la taxe lui-même. Les deux ne se remplacent pas. Parfois le fournisseur désigne un répondant. Parfois l’acheteur autoliquide. On qualifie l’opération avant de choisir le réflexe du voisin.</p>
<h2 id="qui">Qui peut tenir ce rôle</h2>
<p>Une personne établie ici, qui accepte le mandat et que l’administration agrée. Un proche « qui a une adresse » ne suffit pas. Le répondant déclare, verse, et répond avec le fournisseur envers le Trésor. On écrit qui lui donne l’argent de la taxe, et à quelle date. Sans cette ligne, le mandat devient une dispute au premier contrôle.</p>
<p>Le cabinet peut monter le dossier et dire si le mandat a un sens. Il ne se fait pas désigner en silence, et il ne promet pas l’agrément. L’<a href="/fr/guides/etablissements-stables-au-maroc/">établissement stable</a> est une question différente : si le fournisseur a déjà une présence imposable ici, le répondant n’est pas le bon outil pour faire comme s’il n’en avait pas.</p>
<h2 id="dossier">Le dossier, avant les factures suivantes</h2>
<ul>
<li>Le contrat et une phrase sur le lieu où le service est vraiment utilisé.</li>
<li>L’identité du fournisseur et la preuve qu’il n’est pas établi ici.</li>
<li>Le mandat, la domiciliation du répondant, et le dépôt demandé.</li>
<li>Le circuit d’argent : qui avance la taxe, sur quel compte, avec quel justificatif.</li>
</ul>
<p>Les outils numériques qui servent des clients au Maroc ont leur propre régime d’enregistrement. On ne les traite pas comme l’architecte de Barcelone. Le guide des <a href="/fr/guides/tva-services-numeriques-maroc/">services numériques</a> sert à ne pas mélanger les deux files.</p>
<h2 id="questions">Questions de gérants</h2>
${faqBlock(representantFaq)}
${cabinet('Apportez deux factures étrangères et dites où le service est utilisé. Le cabinet dit si un répondant est le bon geste. Il ne dépose pas l’agrément à la place de l’administration.')}`,
    representantFaq
  ),

  'automatisation-vba': page(
    'Les tableurs du gérant, avant de parler d’un logiciel',
    'Tableurs et tâches répétées | Felexia',
    'Ce qu’une petite SARL à Marrakech peut faire calculer tout seul, et ce qui doit rester lu par quelqu’un.',
    `<p>Chaque lundi, quelqu’un recopie les nuitées de trois sites vers un tableur, puis vers un autre fichier « pour le cabinet ». L’été, la copie prend une matinée et contient deux erreurs que personne ne voit. On parle alors d’automatiser. Le mot est trop grand pour le geste. Le geste, lui, est simple : cesser de retaper ce qui existe déjà, sans cesser de comprendre le chiffre.</p>
<h2 id="tri">Ce qui mérite une macro, et ce qui n’en mérite pas</h2>
<p>On automatise une recopie, un rapprochement, un formatage, quand la règle est stable et que la source est identifiable. On n’automatise pas la qualification. Savoir si une arrhe est un acompte client ou déjà un revenu, si une note de restaurant est une charge du riad ou un repas du gérant, si une facture étrangère appelle la taxe : cela se décide. Une macro qui « range tout » sans cette décision accélère l’erreur.</p>
<p>Le <a href="/fr/guides/controleur-gestion-maroc/">rendez-vous de gestion</a> a besoin de cinq lignes justes, pas de quarante feuilles qui se mettent à jour seules. On commence par dire quelle colonne est la source, et qui a le droit de la modifier.</p>
<h2 id="risque">Le fichier que plus personne ne sait lire</h2>
<p>Le risque habituel n’est pas le temps gagné. C’est le fichier dont l’auteur est parti, dont le mot de passe est perdu, et dont le gérant n’ose plus changer une formule avant la déclaration. On documente en trois lignes ce que le bouton fait. On garde une copie du fichier d’avant. On ne branche pas l’envoi d’une déclaration sur un bouton que le stagiaire a écrit en août.</p>
<p>Un outil qui propose la formule à votre place ne signe rien. Il ne connaît pas la saison ni le bail. Quelqu’un du riad relit le premier mois, ligne à ligne. Si la relecture est impossible, on n’automatise pas encore.</p>
<h2 id="limite">Le logiciel viendra après, s’il doit venir</h2>
<p>Un outil de caisse ou de réservation a du sens quand les canaux se multiplient et que le tableur casse. Le choisir parce qu’une macro fait peur est un mauvais critère. Le choisir sans avoir décidé des cinq lignes l’est aussi. Le <a href="/fr/guides/elaborer-1-budget-au-maroc/">budget</a> et le tableur de suivi peuvent vivre longtemps avant un changement d’outil. Le livre, lui, n’est pas ce tableur. On ne le remplace pas par une feuille bien présentée.</p>
<h2 id="questions">Questions pratiques</h2>
${faqBlock(vbaFaq)}
${cabinet('Montrez le fichier réel, pas une maquette. Le cabinet dit quelles recopies peuvent sauter, et quelles colonnes quelqu’un doit continuer à lire. Il ne vend pas un logiciel.')}`,
    vbaFaq
  ),

  'impot-au-maroc': page(
    'Quatre impôts qu’une SARL à Marrakech ne mélange plus',
    'Impôts d’une société au Maroc | Felexia',
    'IS, impôt de la personne, taxe sur le chiffre, taxes locales : la carte pour une SARL, une SARL AU ou un auto-entrepreneur.',
    `<p>Un porteur de projet demande « l’impôt au Maroc », comme s’il y en avait un. Le premier rendez-vous sert à déplier la phrase. Une SARL, une SARL à associé unique et un auto-entrepreneur ne sont pas dans la même case. Un MRE qui crée depuis l’étranger non plus, dès que la société existe ici. Cette page est une carte. Les taux, eux, se lisent l’année du dépôt : ils bougent, et les figer ici vieillirait mal.</p>
<h2 id="quatre">Quatre familles, quatre dossiers</h2>
<ul>
<li>L’impôt de la société, sur son résultat. Le calcul et les taux publiés par l’administration sont repris dans le guide du <a href="/fr/guides/calcul-de-limpot-sur-les-societes/">calcul de l’IS</a>. Le plancher, même en perte, est un autre sujet.</li>
<li>L’impôt de la personne, sur le salaire, la gérance ou les bénéfices d’une activité non mise en société. Le gérant ne le confond pas avec celui de la SARL.</li>
<li>La taxe sur le chiffre, quand l’activité entre dans le champ. On qualifie l’opération avant de parler de taux.</li>
<li>Les taxes locales, dont la <a href="/fr/guides/taxe-professionnelle-au-maroc/">taxe professionnelle</a> et la taxe des services communaux. Elles ne sont pas une ligne de l’IS.</li>
</ul>
<p>Les <a href="/fr/guides/droits-enregistrement-maroc-2026/">droits d’enregistrement</a> s’ajoutent quand un acte le prévoit : création, apport, cession. Ce n’est pas un impôt annuel de fonctionnement.</p>
<h2 id="forme">La forme d’abord</h2>
<p>L’<a href="/fr/guides/auto-entrepreneur/">auto-entrepreneur</a> reste une personne, avec un régime et des seuils qui lui sont propres. Créer une SARL fait entrer dans l’impôt de la société. Le passage ne se décide pas le jour où le chiffre approche un plafond, sans regarder la CNSS, la taxe et la façon dont le gérant se rémunère. Le guide de la <a href="/fr/guides/creation-entreprise-maroc/">création</a> pose ce choix avant les formulaires.</p>
<p>Un MRE qui ne vit pas à Marrakech n’efface pas l’impôt de la société qu’il a créée ici. Son propre foyer fiscal est une question à part, traitée avec les conventions. On ne « optimise » pas en mélangeant les deux déclarations dans un seul fichier.</p>
<h2 id="calendrier">Le calendrier se lit, il ne se récite pas</h2>
<p>Acomptes, déclaration de clôture, taxe du mois ou du trimestre, dépôt social : chacune a sa date. La date se vérifie sur l’échéancier de l’année, pas sur un souvenir d’associé. Le cabinet peut dresser la liste des dépôts qui concernent vraiment cette société. Il ne recopie pas un calendrier général en prétendant qu’il est le vôtre.</p>
<p>La page <a href="/fr/guides/fiscalite-au-maroc/">fiscalité au Maroc</a> approfondit les réflexes. Celle-ci sert à ne plus demander « l’impôt » au singulier.</p>
<h2 id="questions">Questions de porteurs de projet</h2>
${faqBlock(impotFaq)}
${cabinet('Dites la forme, l’activité et si vous vivez ici. Le cabinet indique quelles familles d’impôt vous concernent. Il ne choisit pas un taux à votre place.')}`,
    impotFaq
  ),

  'tva-au-maroc-champ-dapplication': page(
    'Savoir si l’activité entre dans la taxe, avant le taux',
    'Champ de la TVA au Maroc | Felexia',
    'Personnes, opérations et rythme de déclaration : le tri à faire à Marrakech avant de parler de pourcentage.',
    `<p>Deux associées ouvrent, dans la même SARL, des nuitées et la location nue d’un appartement à Guéliz. Quelqu’un leur a dit « la TVA, c’est 20 % ». La phrase est déjà fausse, parce qu’elle commence par le taux. La première question est de savoir si chaque opération entre dans le champ, si elle en sort, ou si elle y entre sans que la taxe soit due. Le taux vient après, et il n’est pas le même pour tout. Il se lit le mois de l’opération. Cette page ne le fige pas.</p>
<h2 id="tri">Trois cases, pas une</h2>
<p>Une opération hors du champ n’appelle pas la taxe, et elle ne donne pas non plus, en général, de déduction. Une opération exonérée entre dans le champ, mais la taxe ne se facture pas : encore faut-il savoir si cette exonération laisse la déduction ouverte ou la ferme. Une opération taxable se facture au taux de cette opération, pas au taux « de la société ».</p>
<p>Les guides sur les <a href="/fr/guides/exonerations-tva-avec-droit-deduction-article-92/">exonérations qui laissent déduire</a> et sur l’<a href="/fr/guides/option-assujettissement-tva-article-90/">option pour entrer dans le champ</a> reprennent deux gestes qu’on n’improvise pas sur la facture. Le logement nu et l’hébergement ne se traitent pas par analogie.</p>
<h2 id="qui">Qui est concerné</h2>
<p>Le texte vise des personnes, à raison de leur activité habituelle, et certaines opérations même quand celui qui les fait n’en a pas fait son métier. Un acte civil isolé ne se déclare pas par précaution. Une activité commerciale qui grandit ne reste pas « civile » parce que les statuts emploient un mot doux. On regarde ce qui est fait, à qui, et si c’est habituel.</p>
<p>L’agriculteur, dans les conditions que le texte pose, n’est pas dans la même case qu’un riad. On ne copie pas le raisonnement de l’un sur l’autre.</p>
<h2 id="rythme">Le rythme et le territoire</h2>
<p>Déclarer chaque mois ou par trimestre dépend du volume et du texte de l’année. Changer de rythme sans le dire, ou garder le rythme d’un ancien associé, produit des pénalités qui n’ont rien à voir avec le taux. Les <a href="/fr/guides/obligations-declaratives-tva-maroc/">déclarations</a> rappellent le geste. La <a href="/fr/guides/territorialite-de-la-tva-ce-quil-faut-retenir/">territorialité</a> rappelle que le lieu d’usage compte autant que l’adresse du PDF.</p>
<p>Un service acheté dehors, utilisé ici, peut ramener la taxe même si le fournisseur ne l’a pas facturée. Ce n’est pas le champ de la nuitée. C’est un autre dossier.</p>
<h2 id="questions">Questions avant la première facture</h2>
${faqBlock(champFaq)}
${cabinet('Décrivez les deux ou trois opérations réelles, pas le secteur en général. Le cabinet dit lesquelles entrent dans le champ. Il ne fige pas le taux.')}`,
    champFaq
  ),

  'succursale-au-maroc': page(
    'Ouvrir une succursale, sans croire qu’on a créé une société',
    'Succursale au Maroc | Felexia Conseils',
    'Une enseigne à Marrakech qui reste la société étrangère : impôts, adresse, équipe, et ce qui la distingue d’une filiale.',
    `<p>Une maison mère européenne veut « une présence à Marrakech avant l’été ». On lui propose trois mots : filiale, succursale, bureau de liaison. Elle choisit le plus court à prononcer. La succursale n’est pas une société marocaine. C’est un établissement de la société étrangère. Elle n’a pas de capital à elle. Les dettes contractées ici remontent à la maison mère. C’est le point que le contrat commercial doit assumer, pas masquer.</p>
<h2 id="choix">Le choix, en une phrase chacun</h2>
<ul>
<li>La filiale est une société de droit marocain, avec ses associés, son capital et son écran de responsabilité, dans les limites de la loi. Le guide <a href="/fr/guides/filiale-ou-succursale-maroc/">filiale ou succursale</a> compare les deux sans les fusionner.</li>
<li>La succursale commerce au nom de la société étrangère. Elle s’immatricule. Elle n’a pas de statuts de SARL.</li>
<li>Le <a href="/fr/guides/bureau-de-liaison-maroc-2026/">bureau de liaison</a> ne vend pas. Dès qu’on facture des nuitées ou des prestations, on en est sorti.</li>
</ul>
<p>L’impôt suit les faits. Une présence habituelle ici peut être un <a href="/fr/guides/etablissements-stables-au-maroc/">établissement stable</a> même si le mot « succursale » n’a pas encore été prononcé. Attendre l’immatriculation pour se croire hors champ est une mauvaise surprise.</p>
<h2 id="papiers">Ce qu’on réunit avant le guichet</h2>
<p>Les statuts de la société étrangère, la décision d’ouvrir, la preuve des pouvoirs de celui qui signe, des pièces souvent traduites, une adresse réelle. L’adresse est un bail, un local, ou une <a href="/fr/guides/domiciliation-de-societe/">domiciliation</a> où le courrier de l’impôt et de la banque est ouvert. La boîte d’un ami ne tient pas.</p>
<p>Ensuite viennent l’immatriculation, l’identifiant fiscal, et, dès qu’il y a une équipe, l’affiliation sociale. Le gérant de la succursale n’est pas le gérant d’une SARL : il engage la société étrangère. On écrit ses pouvoirs. On ne lui laisse pas un tampon « pour dépanner ».</p>
<h2 id="fiscal">L’impôt, sans figer un taux</h2>
<p>Les bénéfices de l’établissement sont imposés ici. Les transferts vers la maison mère peuvent supporter une retenue : le taux se lit l’année du transfert, il n’est pas gravé sur cette page. La taxe sur les opérations locales suit le champ, comme pour une société marocaine. Tenir le suivi de l’établissement n’est pas une option de confort : sans elle, on ne sépare pas ce qui est imposable ici du reste du groupe.</p>
<p>Le calendrier dépend moins d’une promesse de délai que de la complétude des pièces étrangères. Un pouvoir mal légalisé arrête le dossier plus sûrement qu’une file d’attente.</p>
<h2 id="questions">Questions de maisons mères</h2>
${faqBlock(succursaleFaq)}
${cabinet('Dites ce que vous voulez vendre ici, et depuis quelle société. Le cabinet aide à choisir entre succursale, filiale et bureau de liaison. Il n’immatricule pas à votre place.')}`,
    succursaleFaq
  ),

  'documentation-des-prix-de-transfert': page(
    'Expliquer les prix entre la société et sa maison mère',
    'Prix de transfert, le dossier | Felexia',
    'Pourquoi une filiale à Marrakech doit pouvoir dire comment elle facture le groupe, avant la lettre de contrôle.',
    `<p>La filiale marocaine facture à sa maison mère une « assistance », et la maison mère lui facture une marque. Les deux prix ont été posés un soir, pour que le résultat local « tombe juste ». Le jour où l’administration demande pourquoi, le souvenir ne suffit pas. Les prix entre sociétés d’un même groupe se documentent pendant qu’ils sont pratiqués. Le seuil à partir duquel le dossier formel est obligatoire se lit dans le texte de l’année. On ne le récite pas de mémoire, et on ne l’attend pas pour cesser d’inventer les prix.</p>
<h2 id="quoi">Ce que le dossier raconte</h2>
<p>Deux étages, en pratique. L’un décrit le groupe : qui décide, où sont les risques, quelles activités sont où. L’autre décrit la société d’ici : ce qu’elle fait vraiment, avec qui du groupe elle contracte, et quelle méthode justifie le prix. Une plaquette commerciale ne remplace aucun des deux. Le guide <a href="/fr/guides/prix-de-transfert-au-maroc/">prix de transfert</a> pose le principe. Ici, on s’arrête au dossier qu’on doit pouvoir sortir.</p>
<p>Les méthodes ont des noms stables : comparer un prix observé ailleurs, partir du prix de revente, partir du coût plus une marge, regarder une marge nette, ou partager un profit. On choisit celle qui colle à l’activité. On n’en cite pas trois pour faire sérieux. Un riad qui paie une redevance de marque à une holding n’a pas le même dossier qu’une usine qui vend toute sa production à la maison mère.</p>
<h2 id="seuil">Le seuil, la déclaration par pays, la sanction</h2>
<p>Au-dessus d’une taille de groupe, une déclaration pays par pays s’ajoute. Le montant qui déclenche cette déclaration bouge avec le texte : on le vérifie, on ne le plaque pas. En dessous, l’absence de formulaire ne rend pas les prix libres. Une société petite peut quand même avoir à expliquer une redevance qui absorbe tout son résultat.</p>
<p>Ne pas produire le dossier quand il est dû expose à une sanction. Le montant se lit dans le texte, pas ici. Le vrai coût, dans les dossiers que le cabinet voit, est ailleurs : le redressement du prix, avec le temps passé à reconstituer trois années de mémoire.</p>
<h2 id="tenue">Comment on le tient sans en faire un roman</h2>
<ul>
<li>Une page sur ce que la filiale décide seule, et ce que la maison mère décide pour elle.</li>
<li>La liste des contrats internes, avec le service réellement rendu.</li>
<li>La méthode retenue, et les comparables que la société a vraiment, pas une base achetée dont personne ne comprend la ligne.</li>
<li>Une relecture quand l’activité change, pas seulement quand la lettre arrive.</li>
</ul>
<h2 id="questions">Questions de filiales</h2>
${faqBlock(prixFaq)}
${cabinet('Apportez les contrats internes et le dernier résultat. Le cabinet dit ce qui s’explique et ce qui est un trou. Il ne promet pas l’accord de l’administration.')}`,
    prixFaq
  ),

  'declarations-fiscales-de-fin-d-annee': page(
    'Les déclarations de clôture, dans l’ordre où on les prépare',
    'Déclarations de clôture | Felexia',
    'Résultat, tiers, titres, paiements à l’étranger : l’ordre de préparation pour une SARL qui clôture à Marrakech.',
    `<p>La personne qui prépare les dépôts part en congé le 20 décembre. Le gérant croit que « la déclaration » est un seul formulaire, qu’on verra en mars. À la clôture, plusieurs dépôts se croisent. Les oublier un par un est la façon la plus sûre de découvrir l’année suivante une pénalité sur un intercalaire que personne ne surveillait. L’ordre ci-dessous est un ordre de préparation. Les dates exactes se lisent sur l’échéancier de l’année du dépôt.</p>
<h2 id="resultat">D’abord le résultat, y compris s’il est négatif</h2>
<p>La <a href="/fr/guides/declaration-is-maroc/">déclaration du résultat</a> compare le résultat des comptes et le résultat fiscal. Les écarts s’expliquent. Une perte ne dispense de rien : elle se déclare, et la <a href="/fr/guides/etat-explicatif-de-lorigine-du-deficit/">note sur l’origine du déficit</a> dit d’où elle vient. Déposer une case négative sans cette note, c’est inviter une question.</p>
<p>Les <a href="/fr/guides/acomptes-provisionnels-dis-au-maroc/">acomptes</a> déjà versés se comparent à l’impôt dû. L’écart se paie ou se suit à ce moment-là. Le <a href="/fr/guides/cotisation-minimale-is-2026/">plancher</a> se vérifie dans le même geste, surtout si l’année est mauvaise : il ne s’éteint pas parce que le résultat est rouge.</p>
<h2 id="autres">Les autres dépôts, à côté</h2>
<ul>
<li>Les sommes versées à des tiers : loyers, honoraires, prestations. Le bordereau ne se reconstruit pas de mémoire en juin.</li>
<li>Les revenus de titres, quand la société en a distribué ou en a reçu dans les cas que le texte vise.</li>
<li>Les produits de placements à revenu fixe, si la société en a servi.</li>
<li>Les rémunérations et prestations versées à des personnes établies dehors. Ce feuillet ne se confond pas avec la retenue déjà faite, ou oubliée, au moment du paiement.</li>
</ul>
<p>Chacun a son propre délai. « Tout déposer le dernier vendredi » est une organisation, pas une règle. Un dépôt électronique avec accusé vaut preuve. Un fichier dans un dossier partagé, non.</p>
<h2 id="avant">Ce qu’on ferme avant les fêtes</h2>
<p>On fige la liste des tiers payés, on rapproche les retenues déjà opérées, on identifie les factures étrangères de l’année. Le gérant qui rentre seulement en février découvre trop tard une pièce manquante. Mieux vaut une heure en décembre qu’une régularisation subie. Le cabinet peut établir la liste des dépôts qui concernent cette société. Il ne les téléverse pas avec un mot de passe qu’on lui a crié dans un message.</p>
<h2 id="questions">Questions de clôture</h2>
${faqBlock(clotureFaq)}
${cabinet('Indiquez la date de clôture et les dépôts déjà faits dans l’année. Le cabinet dresse la liste qui reste. Il ne remplace pas l’accusé de dépôt.')}`,
    clotureFaq
  ),

  'augmentation-de-capital-sarl': page(
    'Mettre de l’argent dans la SARL sans bricoler les statuts',
    'Augmenter le capital d’une SARL | Felexia',
    'Numéraire, nature ou créance : la décision, la priorité des associés et les dépôts, pour une SARL à Marrakech.',
    `<p>Le compte est à découvert après les travaux de la cour. L’associé majoritaire vire une somme depuis la France et dit « c’est du capital ». Au greffe, le capital est toujours l’ancien. Le virement est un apport en compte, un prêt, ou un capital, selon ce qu’on a décidé et déposé. L’intention ne choisit pas. Pour une SARL comme pour une SARL à associé unique, augmenter le capital modifie les statuts.</p>
<h2 id="modes">Trois façons, qui ne se ressemblent pas</h2>
<ul>
<li>De l’argent frais. Il se libère comme la loi le demande, en général avant le dépôt de l’acte, sur un compte qui n’est pas celui des courses du riad.</li>
<li>Un bien. Le local, le matériel, le commerce. La valeur ne se décrète pas. Un commissaire la regarde, sauf si la loi autorise les associés à s’en passer, à l’unanimité et sous des plafonds qu’on relit.</li>
<li>Une créance déjà détenue sur la société. Elle doit être certaine, liquide et exigible. Une avance jamais comptée ne devient pas du capital par une phrase.</li>
</ul>
<p>Le guide du <a href="/fr/guides/commissariat-apports-fusion-maroc/">commissaire aux apports</a> précise quand ce regard extérieur est dû. Le mélanger avec un simple virement fait perdre du temps au greffe.</p>
<h2 id="qui">Qui décide, et qui a la priorité</h2>
<p>Modifier les statuts d’une SARL se fait à la majorité que la loi fixe : les associés qui représentent au moins les trois quarts des parts. Une conversation, même unanime en apparence, ne met pas le registre à jour. Dans une SARL à associé unique, la décision est celle de cet associé. Elle se rédige quand même.</p>
<p>Les associés déjà présents ont la priorité pour souscrire l’augmentation en numéraire. Écarter quelqu’un se fait expressément. Faire entrer un tiers suppose aussi l’accord que les statuts prévoient : on ne le découvre pas après le virement. Les <a href="/fr/guides/droits-enregistrement-maroc-2026/">droits dus sur l’acte</a> se vérifient au moment du dépôt, ils ne se devinent pas.</p>
<h2 id="suite">Après la décision</h2>
<p>Statuts mis à jour, dépôt, immatriculation modifiée, et les personnes à prévenir : banque, bailleur si le capital figure au bail, parfois l’assureur. Le <a href="/fr/guides/gerant-dune-sarl-au-maroc/">gérant</a> signe ce qu’il a le pouvoir de signer. Un proche avec le tampon, sans décision des associés, produit un acte fragile. Le cabinet prépare la décision et la liste des dépôts. Il ne libère pas les fonds à la place de la banque.</p>
<h2 id="questions">Questions d’associés</h2>
${faqBlock(capitalFaq)}
${cabinet('Dites d’où vient l’argent ou le bien, et qui sont les associés. Le cabinet prépare la décision. Il ne choisit pas la valeur d’un apport en nature à votre place.')}`,
    capitalFaq
  ),

  'cotisation-minimale-is-2026': page(
    'Le plancher d’impôt, même quand l’exercice est en perte',
    'Plancher d’IS au Maroc | Felexia',
    'Comparer l’impôt du résultat et le plancher sur le chiffre, sans figer un taux qui bouge avec la loi de finances.',
    `<p>Le riad a perdu de l’argent : travaux, saison creuse, un associé qui a beaucoup retiré. Le gérant en conclut qu’il n’y a « rien à payer ». L’impôt calculé sur le résultat peut effectivement être nul. Un plancher, calculé à partir du chiffre et de certains produits, continue souvent de vivre. On verse le plus élevé des deux. Cette page explique le mécanisme. Elle ne recopie ni le taux ni le minimum en dirhams : les deux se lisent dans le texte de l’année du dépôt.</p>
<h2 id="comparaison">La comparaison, pas un deuxième impôt oublié</h2>
<p>On calcule l’impôt sur le résultat, comme le décrit le guide du <a href="/fr/guides/calcul-de-limpot-sur-les-societes/">calcul de l’IS</a>. On calcule à part le plancher, sur une assiette de chiffre, pas sur le bénéfice. On retient le plus haut. Appeler le plancher « une amende » est faux. C’est une règle de rendement minimal, avec des exceptions que le texte énumère.</p>
<p>Ce qui, dans le plancher, dépasse l’impôt du résultat est définitif. On ne le récupère pas l’année où le riad regagne de l’argent. Le confondre avec les <a href="/fr/guides/acomptes-provisionnels-dis-au-maroc/">acomptes</a>, qui eux se comparent à l’impôt final, fait croire à une créance qui n’existe pas.</p>
<h2 id="base">Ce qui entre dans l’assiette</h2>
<p>Le point de départ est le volume d’activité, pas la marge. Certains produits s’ajoutent, d’autres se retirent, selon le texte de l’année. Une subvention, une refacturation interne, une vente d’actif : on ne les jette pas tous dans le même sac, et on ne les sort pas tous non plus. Le classeur de l’an passé n’est pas le texte.</p>
<p>Une société nouvelle peut être écartée du plancher pendant ses premiers exercices, si les conditions sont réunies, et si l’activité n’est pas de celles que le texte exclut. On vérifie la date de début et la nature de l’activité. On ne s’auto-dispense pas parce que « on vient d’ouvrir ».</p>
<h2 id="annee">Où cela se voit dans l’année</h2>
<p>Les acomptes de l’année tiennent compte de ce mécanisme. Une société qui n’anticipe que l’impôt du résultat, alors que le plancher sera plus haut, découvre un solde le jour de la <a href="/fr/guides/declarations-fiscales-de-fin-d-annee/">déclaration de clôture</a>. Mieux vaut le voir au troisième acompte. Le cabinet refait la comparaison sur les chiffres réels. Il n’annonce pas un taux « pour cette année » sans le texte sous les yeux.</p>
<h2 id="questions">Questions en année difficile</h2>
${faqBlock(minimaleFaq)}
${cabinet('Apportez le chiffre de l’exercice et le résultat provisoire. Le cabinet fait la comparaison. Il ne fige ni le taux ni le minimum en dirhams.')}`,
    minimaleFaq
  ),

  'provisions-deductibles-is-maroc': page(
    'Une provision n’est pas une réserve qu’on décide en décembre',
    'Provisions et résultat fiscal | Felexia',
    'Risque nommé, montant estimable, événement probable : ce qu’une SARL doit montrer pour qu’une provision reste déductible.',
    `<p>En décembre, le résultat s’annonce trop beau. Quelqu’un propose de « passer une provision » pour le calmer. La somme est ronde. Le risque n’a pas de nom. Au contrôle, la charge saute, et le résultat revient, avec l’intérêt du temps perdu. Une provision déductible n’est pas un coussin. C’est la traduction, dans les comptes, d’un risque déjà né, qu’on peut décrire et chiffrer sans inventer.</p>
<h2 id="trois">Trois questions avant d’écrire la ligne</h2>
<ul>
<li>Quel risque, précisément. « Aléas divers » n’est pas une réponse. Un client nommé, un litige daté, un stock identifié, oui.</li>
<li>Pourquoi il est probable, pas seulement possible. Une crainte de saison creuse n’est pas un litige.</li>
<li>Comment le montant est estimé, avec quelles pièces. Une somme choisie pour atteindre un résultat cible ne passe pas.</li>
</ul>
<p>La ligne figure dans les comptes, et le détail est joint à la déclaration. Une provision seulement « dans la tête du gérant » n’existe pas. Le guide sur l’<a href="/fr/guides/etat-explicatif-de-lorigine-du-deficit/">origine du déficit</a> rappelle que le passage des comptes au résultat fiscal se montre. La provision en fait partie.</p>
<h2 id="clients">Le client qui ne paie plus</h2>
<p>Le retard ne suffit pas. Pour une créance douteuse, la pratique du texte demande qu’une action soit engagée : mise en demeure utile, puis la voie que le dossier justifie. Une relance amicale, ou une promesse de « laisser courir jusqu’à l’été », ne date pas le risque. On garde la preuve de l’action et le décompte de ce qui reste vraiment dû, pas le chiffre commercial d’origine si une partie a déjà été payée.</p>
<h2 id="fin">Quand le risque tombe</h2>
<p>Le client paie, le litige se termine, le stock part au rebut ou redevient vendable. La provision se reprend, l’année où elle n’a plus d’objet. La laisser dormir est une charge fictive. La reprise n’est pas une punition : c’est le symétrique du geste de départ. Les provisions d’un régime particulier, comme celles ouvertes à certaines sociétés du pôle financier de Casablanca, suivent leur propre texte. On ne les copie pas sur un riad.</p>
<p>Tout cela se retrouve dans la <a href="/fr/guides/declaration-is-maroc/">déclaration du résultat</a>. Une provision non documentée y devient une réintégration. Mieux vaut ne pas la passer que la passer pour la retirer sous contrainte.</p>
<h2 id="questions">Questions de clôture</h2>
${faqBlock(provisionsFaq)}
${cabinet('Apportez la liste des risques et les pièces, pas une somme cible. Le cabinet dit ce qui peut être passé. Il n’invente pas un montant pour lisser le résultat.')}`,
    provisionsFaq
  ),

  'etablissements-stables-au-maroc': page(
    'L’activité étrangère qui devient imposable ici',
    'Établissement stable au Maroc | Felexia',
    'Lieu fixe, agent qui engage, chantier ou simple passage : quand une société étrangère relève de l’impôt marocain.',
    `<p>Une société espagnole envoie un commercial à Marrakech « de temps en temps ». Il dort chez un cousin, il fait signer des contrats, il n’a pas d’enseigne. La maison mère se croit hors d’impôt parce qu’elle n’a pas de succursale. L’impôt ne demande pas toujours une plaque. Il demande si une activité s’exerce ici de façon habituelle, dans un lieu, ou par quelqu’un qui engage la société.</p>
<h2 id="faits">Les faits qui comptent, avant le mot</h2>
<p>Un local dont on a la disposition, même modeste, d’où l’activité part. Une personne qui n’est pas un courtier indépendant, et qui conclut habituellement au nom de la société. Un chantier ou une prestation qui s’installe dans la durée. À l’inverse, un passage isolé, sans pouvoir de signer et sans lieu, ne se traite pas comme une agence. On écrit la durée, le contrat, et qui signe. On ne se raconte pas « c’était juste un voyage ».</p>
<p>Immatriculer une <a href="/fr/guides/succursale-au-maroc/">succursale</a> est le geste juridique qui assume cette présence. L’établissement stable est le geste fiscal. Les deux se rejoignent souvent. On peut devoir les deux papiers, et ce n’est pas une double punition : c’est deux questions.</p>
<h2 id="convention">Le texte interne, puis la convention</h2>
<p>Sans convention, on applique le texte marocain : les bénéfices tirés de l’activité d’ici sont imposables ici, avec les obligations de déclaration qui vont avec. Avec une convention, la définition qu’elle donne l’emporte sur les points qu’elle règle. Encore faut-il qu’elle existe avec ce pays, et qu’elle s’applique à cette société. Le guide des <a href="/fr/guides/conventions-fiscales-maroc/">conventions</a> sert de carte. Il ne remplace pas la lecture de l’article utile.</p>
<p>Une filiale marocaine n’est pas un établissement stable de sa mère : c’est une autre personne, imposée pour elle-même. Les prix entre les deux restent à expliquer. On ne se sert pas du mot « stable » pour requalifier une filiale, ni l’inverse.</p>
<h2 id="suite">Ce qu’on fait quand le doute est là</h2>
<p>On décrit l’activité en une page, avant la saison. On décide s’il faut immatriculer, désigner un répondant, ou seulement surveiller un flux encore occasionnel. On ne laisse pas le commercial signer « en attendant de voir ». Le <a href="/fr/guides/residence-fiscale-en-droit-marocain/">foyer de la personne</a> qui voyage est un autre dossier : le commercial peut devenir résident sans que la société ait un établissement, et l’inverse existe aussi.</p>
<h2 id="questions">Questions de groupes</h2>
${faqBlock(stableFaq)}
${cabinet('Décrivez qui vient, combien de temps, et qui signe les contrats. Le cabinet dit si les faits ressemblent à un établissement imposable. Il ne délivre pas un rescrit à la place de l’administration.')}`,
    stableFaq
  ),

  'residence-fiscale-en-droit-marocain': page(
    'Où le MRE est résident, avant de parler de ses revenus',
    'Résidence fiscale au Maroc | Felexia',
    'Foyer, jours de présence, centre des intérêts : le tri pour une personne qui vit entre Marrakech et l’étranger.',
    `<p>Un consultant marocain vit à Lyon, garde la maison familiale à la palmeraie, et gère une SARL dont il est le seul associé. Il demande s’il est « résident ». La réponse ne se prend pas sur le passeport, ni sur le lieu du dernier été. Le texte regarde le foyer, la durée de présence, et l’endroit d’où partent vraiment les intérêts économiques. La société, elle, a son propre dossier. On ne qualifie pas les deux d’un même trait.</p>
<h2 id="trois">Trois portes, une seule suffit</h2>
<p>Avoir au Maroc un foyer permanent, un lieu où l’on habite de façon stable, ouvre déjà la question. À défaut de foyer, le texte retient un seuil de présence : 183 jours dans une période de douze mois. On compte les jours réels. On ne retire pas les week-ends « parce que ce n’était pas du travail ». Enfin, le centre des intérêts économiques, l’endroit d’où viennent principalement les revenus ou d’où se gèrent les investissements, peut qualifier même quand les nuits sont ailleurs.</p>
<p>Une seule de ces portes suffit. En cumuler deux ne double pas l’impôt. En ignorer une, parce qu’elle arrange, ne la ferme pas.</p>
<h2 id="portee">Ce que la qualification change</h2>
<p>La personne résidente est, en principe, concernée par l’ensemble de ses revenus, ceux d’ici et ceux de dehors. La personne non résidente est concernée par ce qui trouve sa source ici. Une convention peut éviter que la même somme soit payée deux fois, et elle peut départager quand les deux pays revendiquent le foyer. Le guide <a href="/fr/guides/mre-etranger/">MRE et création depuis l’étranger</a> et celui de la <a href="/fr/guides/convention-fiscale-maroc-france/">convention avec la France</a> servent de suite. On n’invente pas un départage « à l’amiable » entre cousins.</p>
<p>Le gérant qui croit choisir son pays en facturant tantôt en son nom, tantôt par la SARL, mélange l’impôt de la personne et celui de la société. La SARL reste imposable ici sur son résultat, que le gérant compte 100 jours ou 200.</p>
<h2 id="preuve">Les preuves, avant le débat</h2>
<p>Baux, factures d’école ou de soins, billets, lieu de la famille, endroit où les décisions d’investissement se prennent. Un agenda troué ne gagne pas contre des faits contraires. Le cabinet peut mettre ces faits en ordre avant une déclaration ou une lettre. Il ne délivre pas un certificat de résidence à la place de l’administration, et il ne promet pas qu’un autre pays renoncera.</p>
<h2 id="questions">Questions de personnes qui vont et viennent</h2>
${faqBlock(residenceFaq)}
${cabinet('Dites où vous dormez vraiment, d’où viennent les revenus, et si une convention existe. Le cabinet aide à qualifier. Il ne choisit pas le pays le plus doux.')}`,
    residenceFaq
  ),

  'commissariat-apports-fusion-maroc': page(
    'Le commissaire qu’on nomme pour un apport, une fusion ou un changement de forme',
    'Commissaire aux apports | Felexia',
    'Trois missions voisines : dire si la valeur d’un bien, d’une fusion ou d’un actif net tient, avant que les associés signent.',
    `<p>Une associée apporte un local de Guéliz à la SARL et propose une valeur « qui arrange tout le monde ». Son frère, qui apporte seulement de l’argent, n’a pas les mêmes intérêts. La loi ne leur demande pas de se faire confiance. Elle demande, dans les cas qu’elle vise, qu’une personne indépendante écrive si la valeur se défend. Ce n’est pas le cabinet, et ce n’est pas l’apporteur.</p>
<h2 id="apport">L’apport d’un bien</h2>
<p>Quand le capital reçoit un bien, et pas seulement de l’argent, un commissaire aux apports décrit le bien et dit si la valeur retenue n’est pas excessive. Le rapport se lit avant la signature. Dans une SARL, les associés peuvent parfois écarter cette mission, s’ils sont tous d’accord et si chaque apport, comme leur total, reste sous les plafonds écrits par la loi. On vérifie les plafonds. On ne les remplace pas par « le bien n’est pas si gros ».</p>
<p>Le geste s’insère dans l’<a href="/fr/guides/augmentation-de-capital-sarl/">augmentation de capital</a> ou dans la constitution. L’argent frais, lui, n’appelle pas ce rapport. Confondre les deux retarde le dépôt.</p>
<h2 id="fusion">La fusion</h2>
<p>Fusionner, c’est faire disparaître une société dans une autre, ou en créer une nouvelle, avec un échange de titres. Le commissaire à la fusion dit si les valeurs et la parité d’échange ont un sens. Les associés votent après avoir pu lire. Choisir la parité « pour que chacun garde le même pourcentage ressenti » n’est pas une méthode. Le cabinet peut rassembler les comptes et le projet. Il ne signe pas le rapport, et il ne remplace pas le tribunal quand la désignation est judiciaire.</p>
<h2 id="forme">Le changement de forme</h2>
<p>Passer d’une SARL à une société anonyme suppose que l’actif net couvre le capital. Un commissaire à la transformation le vérifie. Le guide <a href="/fr/guides/transformation-sarl-en-sa/">de la SARL vers la société anonyme</a> reprend ce moment. On ne commande pas les nouveaux statuts avant de savoir si l’actif tient. La responsabilité du commissaire, civile et parfois pénale, est la sienne. On ne la lui « confie » pour décharger les associés de lire le rapport.</p>
<h2 id="questions">Questions avant de nommer</h2>
${faqBlock(commissaireFaq)}
${cabinet('Décrivez le bien, la fusion ou le changement de forme, et qui est déjà d’accord. Le cabinet prépare les pièces pour le commissaire. Il ne tient pas la mission à sa place.')}`,
    commissaireFaq
  ),

  'prorata-de-deduction-de-la-tva': page(
    'Quand une partie seulement de la taxe d’amont se déduit',
    'Fraction déductible de TVA | Felexia',
    'Nuitées d’un côté, location nue de l’autre : comment une SARL à Marrakech traite la taxe sur ses dépenses communes.',
    `<p>La même SARL exploite un riad et loue, nu, un appartement à l’année. Elle paie un expert unique, une connexion unique, des travaux dans les deux lieux. Elle déduit toute la taxe d’amont « parce que la société est à la TVA ». C’est trop large. Quand une partie de l’activité ouvre la déduction et qu’une autre la ferme, ou n’entre pas dans le champ, les dépenses communes ne se récupèrent que pour une fraction. Le pourcentage se calcule. Il ne se sent pas.</p>
<h2 id="principe">Le principe, sans le figer dans un taux</h2>
<p>On met au numérateur ce qui ouvre la déduction. On met au dénominateur l’ensemble. Le rapport est la fraction déductible des dépenses mixtes. Une dépense qui ne sert qu’à l’activité taxable se déduit selon les règles ordinaires. Une dépense qui ne sert qu’à l’activité sans droit ne se déduit pas. Le mélange est le seul cas de la fraction. L’<a href="/fr/guides/option-assujettissement-tva-article-90/">option</a> qui ferait entrer le bail nu dans le champ change la fraction : on ne l’exerce pas seulement pour arrondir le calcul, et on ne l’exerce pas après coup.</p>
<p>Le <a href="/fr/guides/tva-au-maroc-champ-dapplication/">champ</a> se qualifie avant. Sans cette qualification, la fraction n’a pas de sens.</p>
<h2 id="annee">L’année, puis les biens qui restent</h2>
<p>En cours d’année, on utilise une fraction provisoire, tirée de l’année d’avant ou d’une estimation honnête pour une société nouvelle. À la clôture, on recalcule avec les chiffres réels et on régularise. Garder toute l’année le pourcentage du business plan est une erreur que le rapprochement de décembre révèle, ou que le contrôle révèle plus tard.</p>
<p>Un matériel ou un bâtiment acheté avec déduction se suit au-delà de l’année d’achat, pendant la durée que le texte fixe. Si la fraction baisse ensuite, une partie de la taxe déjà récupérée peut revenir. On garde une fiche par bien. On ne « oublie » le four dans les charges de linge.</p>
<h2 id="exemple">Un exemple de méthode, pas un barème</h2>
<p>Supposez, pour voir le geste, que les opérations ouvrant droit représentent 80 et que l’ensemble représente 100. La fraction est de 80 %. Une facture d’expert de 1&nbsp;000 de taxe d’amont, qui sert aux deux activités, ne rend que 800. Les 200 restants ne sont pas une taxe à facturer au client. Ils restent à la charge de la société. Les vrais chiffres remplaceront 80 et 100. Le taux de la taxe sur la facture d’expert, lui, se lit le mois de la facture. Il n’est pas dans cet exemple.</p>
<h2 id="questions">Questions de sociétés mixtes</h2>
${faqBlock(prorataFaq)}
${cabinet('Listez les activités et dites lesquelles facturent de la taxe. Le cabinet pose la fraction. Il ne l’arrondit pas pour améliorer la trésorerie.')}`,
    prorataFaq
  ),

  'le-remboursement-de-credit-de-tva-au-maroc': page(
    'Demander le crédit de taxe, ou le laisser courir',
    'Crédit de TVA à récupérer | Felexia',
    'Report, demande de remboursement, pièces et hors délai : le tri pour une société à Marrakech qui déduit plus qu’elle ne collecte.',
    `<p>Après les travaux, la SARL a déduit beaucoup et collecté peu. La case du mois est négative. Le gérant attend un virement. Rien n’arrive, parce que rien n’a été demandé, et parce que tout crédit ne se rembourse pas. Le réflexe ordinaire est de reporter la case sur la période d’après. Le remboursement est une procédure, ouverte dans des cas précis, avec un dossier et un délai. Le rater transforme une trésorerie attendue en report, parfois définitif pour cette demande.</p>
<h2 id="deux">Deux destins pour la même case</h2>
<p>Le report est simple : le crédit diminue la taxe des mois suivants. Il convient quand les recettes taxables vont revenir, comme un riad qui rouvre après travaux. La demande de remboursement vise les situations que le texte distingue : des ventes qui n’ont pas collecté de taxe, notamment à l’export, un investissement lourd, une cessation, et les autres cas qu’il énumère. On ne choisit pas le remboursement parce qu’il est plus agréable. On vérifie que le cas est ouvert.</p>
<p>Le guide de la <a href="/fr/guides/tva-export-services-maroc/">taxe et de l’export de services</a> et celui des <a href="/fr/guides/obligations-declaratives-tva-maroc/">déclarations</a> se lisent à côté. Une société qui n’exporte pas et qui n’investit pas n’a souvent que le report.</p>
<h2 id="dossier">Le dossier, et le délai</h2>
<ul>
<li>Les factures au nom de la société, pas au nom du gérant.</li>
<li>Le lien avec l’activité : travaux du riad, pas la cuisine de la maison.</li>
<li>La déclaration de la période, déjà déposée, dont le crédit est issu.</li>
<li>La demande elle-même, dans le délai. Le hors délai se suffit comme motif de refus. Compléter plus tard ne le rouvre pas.</li>
</ul>
<p>Une procédure allégée existe pour certains profils. On vérifie si la société y entre. On ne s’y inscrit pas seul parce que le formulaire est plus court. Les rejets que le cabinet revoit le plus viennent d’une pièce au mauvais nom, d’un crédit déjà reporté puis redemandé, ou d’un délai manqué.</p>
<h2 id="suite">Après le dépôt</h2>
<p>L’administration peut interroger. On répond sur les pièces, on ne relance pas « pour savoir où ça en est » sans avoir le dossier sous la main. Le délai de traitement est celui de l’instruction en vigueur. Le cabinet peut monter la demande et suivre les questions. Il ne fait pas virer le Trésor, et il ne transforme pas un report en remboursement par une lettre d’humeur.</p>
<h2 id="questions">Questions de trésorerie</h2>
${faqBlock(creditFaq)}
${cabinet('Apportez la déclaration qui fait apparaître le crédit et trois factures types. Le cabinet dit si une demande est ouverte, ou si le report est le bon geste.')}`,
    creditFaq
  ),

  'introduction-en-bourse-maroc-avantages-fiscaux': page(
    'La cote de Casablanca et l’impôt de la société',
    'Introduction en bourse et IS | Felexia',
    'Ce qu’une société regarde dans le texte avant d’annoncer que la cote réduira son impôt, et ce que l’actionnaire n’y gagne pas automatiquement.',
    `<p>Un groupe familial parle d’introduire sa holding « pour l’image et pour l’impôt ». L’image est une décision d’associés. L’impôt est un article précis, pas une ambiance. Le texte ouvre, pour les sociétés qui font entrer le public au capital sur le marché de Casablanca, une réduction de l’impôt de la société, à des conditions de forme et de durée. Les pourcentages et le nombre d’exercices se lisent l’année de l’opération. Les figer ici serait recopier un article qui doit être relu, pas affiché de mémoire.</p>
<h2 id="conditions">Ce qu’on vérifie avant l’annonce</h2>
<ul>
<li>La société est-elle de celles que l’article vise, ou de celles qu’il écarte. Certaines activités financières régulées n’y entrent pas. On lit la liste, on ne se range pas « avec les autres ».</li>
<li>Quelle part du capital est réellement ouverte au public. L’article distingue des niveaux. Une cession entre cousins, même médiatisée, n’est pas cette ouverture.</li>
<li>L’attestation d’inscription à la cote, qui est la pièce, pas le communiqué.</li>
<li>Le point de départ de la série d’exercices. Il ne coïncide pas forcément avec l’année du coup de cloche.</li>
</ul>
<p>Le <a href="/fr/guides/calcul-de-limpot-sur-les-societes/">calcul de l’impôt</a> reste la base. La réduction s’applique à cet impôt, elle ne le remplace pas par un régime secret. Le <a href="/fr/guides/societe-anonyme-au-maroc/">cadre de la société anonyme</a> est en pratique celui dans lequel la question se pose. Une SARL ne se « cote » pas en changeant le slogan.</p>
<h2 id="perte">Perdre l’avantage</h2>
<p>Quitter la cote avant la durée que l’article impose peut faire reprendre l’avantage déjà pris. On ne traite pas une radiation comme une péripétie boursière sans effet fiscal. Les associés qui voulaient « essayer trois ans » doivent lire cette reprise avant de commencer, pas après.</p>
<h2 id="actionnaire">L’actionnaire est un autre contribuable</h2>
<p>La réduction vise la société. Les dividendes versés aux associés suivent la <a href="/fr/guides/retenue-a-la-source-sur-dividendes-au-maroc/">retenue sur les dividendes</a>. Les gains de cession de titres suivent leur propre régime. Annoncer aux cousins que « la bourse efface l’impôt sur les actions » mélange les deux. Le cabinet peut lire l’article avec le projet d’introduction. Il ne place pas les titres, et il ne promet pas qu’un investisseur viendra.</p>
<h2 id="questions">Questions avant d’en parler aux associés</h2>
${faqBlock(bourseFaq)}
${cabinet('Apportez le projet de calendrier et la forme sociale. Le cabinet dit ce que l’article exige. Il ne prépare pas l’introduction à la place du marché.')}`,
    bourseFaq
  ),

  'autoliquidation-tva-maroc': page(
    'La taxe que l’acheteur calcule lui-même sur un service étranger',
    'Autoliquidation de la TVA | Felexia',
    'Architecte à l’étranger, logiciel, redevance : quand une SARL à Marrakech déclare la taxe que le fournisseur n’a pas facturée.',
    `<p>Le riad paie un architecte établi hors du Maroc et un abonnement logiciel sur une carte. Aucune des deux factures ne mentionne la taxe marocaine. Le gérant les passe en charges et passe à autre chose. Pour certains services utilisés ici, rendus par quelqu’un qui n’est pas établi au Maroc, c’est l’acheteur qui calcule la taxe, la déclare, et la déduit s’il en a le droit. Le geste s’appelle souvent autoliquidation. Il ne se voit pas sur le PDF étranger. C’est précisément pour cela qu’on le manque.</p>
<h2 id="quand">Quand le geste apparaît</h2>
<p>Le cas le plus courant dans les dossiers : un service rendu par un non-résident, utilisé ici. Les redevances et les outils numériques posent la même question, avec parfois un enregistrement propre de la plateforme. On ne traite pas l’architecte et la plateforme sur le même formulaire sans avoir lu les deux régimes. Le guide du <a href="/fr/guides/representation-fiscale-au-maroc/">répondant fiscal</a> est le geste voisin, quand c’est le fournisseur qui désigne quelqu’un ici. On ne fait pas les deux « pour couvrir », et on n’en fait aucun sans qualifier.</p>
<p>D’autres achats, auprès de personnes qui ne facturent pas la taxe parce qu’elles sont hors champ ou exonérées sans droit à déduction, peuvent aussi ramener ce calcul côté acheteur. On ne l’étend pas à toutes les factures sans taxe. Une exonération qui, elle, laisse la déduction ouverte, ne se traite pas comme celles qui la ferment.</p>
<h2 id="neutre">Neutre, seulement si la déduction est entière</h2>
<p>Si la société déduit toute la taxe de son activité, calculer d’un côté et déduire de l’autre se compense. La trésorerie bouge peu. Si la <a href="/fr/guides/prorata-de-deduction-de-la-tva/">fraction déductible</a> est partielle, ou si l’activité ferme la déduction, la taxe calculée reste pour partie à la charge. Dire que « l’autoliquidation ne coûte jamais rien » est faux dans ces dossiers. Le taux est celui de l’opération, le mois où elle est faite. Il n’est pas figé ici.</p>
<p>Ce geste n’est pas la <a href="/fr/guides/retenue-a-la-source-sur-prestation-de-service-etrangers-au-maroc/">retenue sur les prestations étrangères</a>. L’une est la taxe sur l’opération. L’autre porte sur le revenu de celui qui est payé. Les deux colonnes peuvent être dues ensemble. Les solder l’une contre l’autre fausse la déclaration.</p>
<h2 id="mois">Dans la déclaration du mois</h2>
<p>On identifie les factures étrangères au fil de l’eau, pas en décembre. On note le lieu d’usage, le montant, le mois. On déclare la taxe calculée et, si le droit existe, la déduction, sur la même période. Une facture payée par la carte du gérant, au nom du gérant, ne devient pas une pièce de la société parce que le riad en profite. Le cabinet peut relire un mois type. Il ne reconstitue pas trois années de cartes bancaires sans pièces.</p>
<h2 id="questions">Questions sur les factures sans taxe</h2>
${faqBlock(autoLiqFaq)}
${cabinet('Apportez trois factures étrangères du dernier trimestre. Le cabinet dit lesquelles appellent le calcul côté marocain. Il ne choisit pas le taux à votre place.')}`,
    autoLiqFaq
  )
};
