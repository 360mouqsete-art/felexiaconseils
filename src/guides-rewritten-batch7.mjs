// Seventh batch. Stable rules of company, labour and tax law are named.
// Rates, ceilings and dirham amounts that move with a finance law or a decree are not copied.
const phone = 'Téléphone/WhatsApp : 06 61 40 03 52';

function page(title, seoTitle, description, html, faq) {
  return {title, seoTitle, excerpt: description, metaTitle: title, metaDescription: description, html, faq, modifiedDate: '2026-12-17'};
}

function faqBlock(items) {
  return items.map(item => `<details><summary>${item.question}</summary><p>${item.answer}</p></details>`).join('\n');
}

const cabinet = extra => `<h2 id="cabinet">Ce que le cabinet prépare, et où il s’arrête</h2><p>${extra} Felexia Conseils est un cabinet privé à Marrakech, expérience depuis 2013. Il met les pièces dans l’ordre et dit ce qui manque. Il ne décide pas à la place des associés, il ne dépose pas à la place de l’administration, et il n’invente pas un taux. ${phone}</p><p><a href="/fr/contact/">Écrire au cabinet</a> avec l’activité, la forme déjà choisie ou encore ouverte, et les pièces déjà réunies.</p>`;

const tahfizFaq = [
  {question: 'Le cousin qui aide déjà au riad entre-t-il dans le dispositif ?', answer: 'Seulement si l’embauche est un vrai contrat à durée indéterminée, déclaré, et si la société et la personne remplissent encore le texte de l’année. Un arrangement familial non déclaré ne devient pas éligible parce qu’on l’appelle d’un nom de programme.'},
  {question: 'Peut-on promettre un net calculé avec l’allègement, avant d’avoir le dossier ?', answer: 'Non. L’allègement, quand il existe encore, dépend d’un accord et de conditions. Le bulletin se fait avec les règles du mois. On ne promet pas un net qui suppose un avantage non encore ouvert.'},
  {question: 'Une SARL AU créée il y a longtemps peut-elle s’en réclamer pour son premier salarié ?', answer: 'L’ancienneté de la société compte. Un texte réservé aux entreprises jeunes ne s’ouvre pas parce que c’est la première embauche. On lit la date de création et le plafond d’activité de l’année, avant de remplir un formulaire.'},
  {question: 'L’agence pour l’emploi signe-t-elle à la place du gérant ?', answer: 'Non. Elle instruit le dossier qu’on lui présente. Le contrat, le salaire et la déclaration sociale restent ceux de l’employeur. Le cabinet prépare les pièces. Il n’obtient pas l’accord à la place de l’agence.'}
];

const fusionFaq = [
  {question: 'Acheter les parts du riad, est-ce acheter les murs ?', answer: 'Pas forcément. Les parts donnent la société, avec ses dettes, son personnel et son passé fiscal. Les murs, s’ils sont au nom d’une autre personne, restent dehors. On écrit ce qui est vendu avant de parler d’un prix global.'},
  {question: 'Deux SARL de la même famille peuvent-elles se fondre sans regarder le fisc ?', answer: 'Non. Un rapprochement peut être neutre seulement si le texte de l’année et les conditions sont réunis. Le silence n’est pas une option. On qualifie l’opération avant l’assemblée.'},
  {question: 'Un investisseur MRE peut-il signer depuis la France ?', answer: 'Il peut préparer et donner un pouvoir réel. L’assemblée, le registre et parfois la présence d’un professionnel habilité ne se règlent pas par un vocal. Le cabinet organise les pièces. Il ne tient pas l’assemblée à la place des associés.'},
  {question: 'Faut-il toujours prévenir l’autorité qui surveille les concentrations ?', answer: 'Non. Cette autorité n’entre dans le circuit que si l’opération franchit le test de taille de l’année. Une petite transmission familiale ne se traite pas comme un rapprochement de groupes. On vérifie le test, on ne le suppose pas.'}
];

const valeurFaq = [
  {question: 'Le bénéfice de l’an dernier est-il la valeur ?', answer: 'Non. C’est un indice, une année, souvent une saison. Une valeur sérieuse regarde aussi ce que la société possède, ce qu’elle doit, et ce qu’elle peut encaisser ensuite. Un seul chiffre ne suffit pas à un prix.'},
  {question: 'Le riad est dans les murs de la société. Le bilan suffit-il ?', answer: 'Le bilan donne une valeur comptable, pas le prix d’un mur à Guéliz ou dans la médina. On écarte les deux, puis on dit lequel sert la discussion. Les confondre, c’est vendre un chiffre qui n’est ni l’un ni l’autre.'},
  {question: 'Une dette envers la caisse sociale se déduit-elle du prix des parts ?', answer: 'Elle reste dans la société que l’acheteur reprend. L’oublier gonfle le prix. On la liste avant la promesse, avec les autres dettes, plutôt que de la découvrir après le versement.'},
  {question: 'Deux ventes « dans le même quartier » se comparent-elles ?', answer: 'Rarement telles quelles. L’une vend la société, l’autre vend des murs. L’une a un bail qui finit, l’autre a le foncier. On note les différences avant de copier un multiple entendu à table.'}
];

const tvaFaq = [
  {question: 'Le pourcentage écrit sur une vieille facture du riad est-il encore le bon ?', answer: 'Pas par habitude. Le pourcentage est celui du texte applicable à l’opération, l’année de la facture. Une nuitée, une location nue et une vente d’objet ne se rangent pas ensemble. On ouvre le texte de l’année, ou la page qui dit de le relire.'},
  {question: 'Une SARL AU qui encaisse peu doit-elle quand même facturer la taxe ?', answer: 'Si l’opération est dans le champ et qu’aucun texte ne l’en sort, oui. Le faible encaissement ne crée pas une dispense. Le statut d’auto-entrepreneur, lui, suit une autre page : on ne mélange pas les deux régimes sur le même ticket.'},
  {question: 'Le client étranger « paie en devises », donc il n’y a rien à déclarer ?', answer: 'Non. Le mode de paiement ne décide pas du régime. Une prestation rendue ici et une prestation qui peut être hors champ ne se ressemblent pas. On qualifie l’opération, puis on déclare selon le calendrier.'},
  {question: 'Peut-on encaisser la taxe et la garder en trésorerie jusqu’à la basse saison ?', answer: 'Non. La taxe facturée n’est pas le bénéfice. Elle se déclare et se verse au rythme que le texte impose. La saison creuse ne décale pas l’échéance.'}
];

const deductionFaq = [
  {question: 'Le ticket de péage au nom du gérant ouvre-t-il la récupération ?', answer: 'Non. La pièce doit être au nom de la société, pour une dépense qui sert son activité taxable. Un ticket personnel, même utile, reste une note. Il ne se traite pas comme une facture de fournisseur.'},
  {question: 'L’essence de la voiture du gérant se récupère-t-elle ?', answer: 'Pas en bloc. Certains véhicules et certains frais sont écartés par le texte, ou ne se récupèrent qu’en partie. On lit l’exclusion de l’année. On ne récupère pas « parce que la voiture sert parfois aux courses du riad ».'},
  {question: 'Un achat payé en espèces, au-dessus du plafond de l’année, passe-t-il quand même ?', answer: 'Non. Au-delà du plafond que le texte fixe, la récupération tombe, et souvent la déduction du résultat avec elle. Payer cash « pour aller plus vite » au souk ne répare pas la pièce.'},
  {question: 'Le riad fait de l’hébergement taxable et une location nue. On récupère tout ?', answer: 'Non. Quand une part de l’activité n’ouvre pas la récupération, on applique la clé de l’année. Tout prendre, parce que la facture est au nom de la société, est l’erreur que le contrôle retrouve.'}
];

const territoireFaq = [
  {question: 'La SARL a son siège à Marrakech et un petit bureau à l’étranger. Où va le résultat ?', answer: 'Le siège est ici : le résultat de l’activité d’ici et celui du bureau dehors entrent dans la liasse marocaine. L’impôt déjà payé dehors peut, si le texte ou une convention le permet, limiter la double charge. Il ne sort pas le bureau de la liasse tout seul.'},
  {question: 'Une société sans siège ici, qui possède seulement un appartement, est-elle hors sujet ?', answer: 'Non. Le bien est ici. L’absence de siège marocain ne fait pas disparaître le revenu du bien, ni une activité exercée sur place. Le dossier n’est pas celui d’une SARL locale, mais il existe.'},
  {question: 'Facturer un client de passage, une fois, depuis Guéliz, compte-t-il ?', answer: 'Une opération lucrative, même occasionnelle, peut entrer dans le champ quand elle est réalisée ici. « Une fois » n’est pas un motif pour ne rien déclarer. On qualifie le geste, on ne le minimise pas.'},
  {question: 'Le gérant MRE qui vit en France déplace-t-il le siège parce qu’il signe de là-bas ?', answer: 'Non. Le siège est celui des statuts et de la réalité de la direction, pas le canapé où le gérant ouvre son courrier. Changer de pays de vie ne transfère pas la société. Un transfert, si on le veut, est une décision écrite.'}
];

const capitauxFaq = [
  {question: 'Virer le dividende sur le compte personnel, puis « voir la retenue plus tard », est-ce possible ?', answer: 'Non. Quand une retenue est due, elle se fait au moment du paiement ou de la mise à disposition. La remettre six mois après, parce que le gérant s’en souvient, ne replace pas le calendrier.'},
  {question: 'L’associé qui vit en France échappe-t-il au prélèvement, parce qu’il n’est pas là ?', answer: 'Non. La société qui paie est ici. Une convention peut plafonner ce qui reste dû. Elle n’autorise pas à ne rien prélever parce que l’associé a une adresse dehors.'},
  {question: 'Les intérêts d’un compte de la SARL se traitent-ils comme un dividende ?', answer: 'Non. Le produit d’un placement et le produit des parts ne sont pas la même case. Qui prélève, et si le prélèvement éteint l’impôt de la personne, dépend du produit et de celui qui le reçoit. On ne copie pas le réflexe du dividende.'},
  {question: 'Un dividende reçu d’une société étrangère est-il « déjà réglé », parce que la banque a prélevé ?', answer: 'Pas pour le Maroc. Le prélèvement étranger est celui de l’autre pays. La personne ou la société imposable ici regarde ce que le texte, ou la convention, demande encore. Une ligne de relevé ne ferme pas la déclaration.'}
];

const etrangerFaq = [
  {question: 'Une équipe qui travaille six mois dans un appartement de Guéliz est-elle « juste de passage » ?', answer: 'Pas par cette formule. Une présence organisée, des contrats signés ici, du personnel, peuvent faire un établissement. On lit les faits, pas l’intitulé du bail. Le guide de l’établissement stable sert à ce tri.'},
  {question: 'Payer un prestataire du groupe, sans rien retenir, parce que la facture est en euros ?', answer: 'La devise ne décide pas. Certaines sommes versées vers l’étranger supportent une retenue. D’autres non, selon ce qui est payé et à qui. On qualifie la facture avant le virement.'},
  {question: 'Le représentant fiscal remplace-t-il la société ?', answer: 'Il fait le lien que le texte demande quand la société n’est pas établie ici. Il ne devient pas gérant, et il ne signe pas une stratégie à sa place. Sans pouvoir clair, le dossier reste incomplet.'},
  {question: 'Ouvrir une SARL locale et garder la société étrangère, est-ce le même dossier ?', answer: 'Non. La filiale a son siège ici. La société étrangère qui continue à facturer à côté a le sien. On ne met pas les deux résultats dans la même liasse pour « simplifier ».'}
];

const cooperativeFaq = [
  {question: 'Vendre la récolte des membres au souk, est-ce la même chose que vendre à des tiers toute l’année ?', answer: 'Non. L’activité avec les membres et l’activité tournée vers l’extérieur ne se traitent pas toujours de la même façon. Le texte de l’année pose un test, souvent lié au volume vendu dehors. On le lit. On ne suppose pas une dispense générale.'},
  {question: 'Une coopérative peut-elle s’appeler SARL pour ouvrir un compte ?', answer: 'Non. Ce n’est pas une SARL sous un autre nom. Les statuts, les parts sociales des coopérateurs et les décisions ne se copient pas sur une société commerciale. La banque peut demander des pièces. Elle ne change pas la forme.'},
  {question: 'Le seuil entendu il y a trois ans est-il encore celui de cette saison ?', answer: 'Pas sans vérification. Les plafonds et les taux bougent. Une coopérative d’arganiers qui grossit doit relire le texte de l’exercice, pas une note gardée dans le tiroir du président.'},
  {question: 'Faut-il une comptabilité si « on n’a presque pas de bénéfice » ?', answer: 'Oui dès que le texte l’exige, et en pratique dès qu’on veut montrer ce qui a été vendu aux membres et ce qui a été vendu dehors. Sans pièces, l’exonération ne se défend pas.'}
];

const creditFaq = [
  {question: 'La SARL a payé un impôt à l’étranger sur un bureau. Le retire-t-on en entier de l’impôt marocain ?', answer: 'Pas au-delà de l’impôt marocain qui porte sur le même résultat. Un crédit plus large que cette part n’existe pas par gentillesse. On calcule la part, on ne soustrait pas le chèque étranger en bloc.'},
  {question: 'Sans convention, invente-t-on quand même un crédit ?', answer: 'Non. On lit la règle interne de l’année. Une convention, quand elle existe et qu’elle s’applique, peut choisir un crédit ou une exonération qui garde la progressivité. Le souhait du gérant n’est pas une méthode.'},
  {question: 'Une capture d’écran du virement suffit-elle ?', answer: 'Non. Il faut l’avis ou la déclaration étrangère, la nature du revenu, et le lien avec le résultat déclaré ici. Un montant net reçu sur un compte ne dit pas quel impôt a été payé.'},
  {question: 'Le MRE qui reçoit un dividende dehors et un salaire de sa SARL à Marrakech mélange-t-il les deux ?', answer: 'Non. Le salaire de la société d’ici et le revenu venu d’ailleurs ne se compensent pas dans la même case. Chacun suit sa règle. Le cabinet les sépare avant de parler d’un crédit.'}
];

const liberalFaq = [
  {question: 'Le médecin peut-il ouvrir une SARL parce que le taux « a l’air meilleur » ?', answer: 'Pas sur ce seul motif, et pas si la règle de sa profession l’interdit ou l’encadre. L’ordre, ou la loi du métier, se lit avant les statuts. Un taux entendu dans un dîner ne crée pas le droit d’exercer en société.'},
  {question: 'Rester en nom propre protège-t-il la maison familiale ?', answer: 'Non. La personne répond des dettes professionnelles sur son patrimoine. La SARL, quand elle est réelle, limite en principe cette réponse aux apports, sauf faute qui fait tomber l’écran. On ne choisit pas la société seulement pour un taux, ni le nom propre seulement par habitude.'},
  {question: 'Se verser un gros salaire depuis la SARL efface-t-il l’impôt de la société ?', answer: 'Non. Le salaire, s’il est réel et justifié, est une charge. Il est aussi un revenu pour la personne. Pousser le curseur sans activité correspondante est le genre d’écart qu’un contrôle discute. On documente le travail.'},
  {question: 'L’auto-entrepreneur est-il un troisième chemin pour un architecte installé ?', answer: 'Parfois, au début, si l’activité est admise et si les plafonds de l’année tiennent. Ce n’est ni le nom propre classique ni une société. Dès que l’activité, l’équipe ou le risque grandissent, on relit le passage vers une SARL plutôt que de forcer le statut.'}
];

const planFaq = [
  {question: 'Un tableur d’une page suffit-il pour la banque ?', answer: 'Il suffit à vous. Il ne suffit pas au rendez-vous. La banque veut voir qui paie, ce que la saison fait au cash, et combien de mois vous tenez avant le premier encaissement solide. Un chiffre de chiffre d’affaires, seul, ne raconte pas cela.'},
  {question: 'Faut-il choisir la SARL dans le dossier, ou laisser la forme ouverte ?', answer: 'On peut comparer. On ne dépose pas un dossier qui dit « à voir » sur le siège, les associés et la façon de facturer. La forme change le cash de départ, la responsabilité et l’impôt. Le <a href="/fr/guides/formes-juridiques-societes-maroc/">choix de forme</a> se tranche avant de demander un crédit.'},
  {question: 'Le MRE qui vit dehors doit-il écrire le dossier comme s’il était sur place ?', answer: 'Il écrit qui est sur place. Une domiciliation, un gérant, un mandat : la banque et l’administration demandent une réalité à Marrakech, pas une adresse de boîte mail. Le plan qui oublie cela est incomplet.'},
  {question: 'Copier le plan d’un riad voisin est-il un raccourci ?', answer: 'C’est un bon moyen de se tromper de saison, de loyer et de masse salariale. On peut regarder le quartier. On ne reprend pas les hypothèses d’un autre. Le cabinet relit les vôtres. Il ne signe pas le crédit.'}
];

const passageFaq = [
  {question: 'Le statut se transforme-t-il en SARL par un simple formulaire ?', answer: 'Non. L’auto-entrepreneur est une personne. La société est une autre personne. On crée la société, puis on fait passer l’activité, les clients et les stocks par des actes. Radié ou non, le statut ne devient pas la société.'},
  {question: 'Peut-on garder les deux « le temps de voir » ?', answer: 'Seulement si le texte de l’année l’autorise pour votre cas, et pour une période que vous pouvez expliquer. Laisser le statut ouvert par oubli mélange les factures, la taxe et la caisse sociale. On vérifie avant, on ne découvre pas au contrôle.'},
  {question: 'Le stock de tissus encore au nom de la personne s’offre-t-il à la société ?', answer: 'Non. Le passer à la société est une vente ou un apport. Chacun a un effet. Le laisser dans un placard « pour plus tard », tout en le faisant sortir par la société, brouille les stocks.'},
  {question: 'Le plafond de l’année est dépassé en novembre. La société rétroagit-elle à janvier ?', answer: 'Non. Le dépassement suit la règle du statut. La société, elle, commence quand elle existe. On ne réécrit pas l’année écoulée dans les statuts. On arrête de facturer n’importe comment, puis on organise la suite.'}
];

const capitalFaq = [
  {question: 'Annuler des pertes, est-ce rendre de l’argent aux associés ?', answer: 'Non. On aligne le capital sur une situation déjà dégradée. Personne ne reçoit un chèque pour cela. Rendre du numéraire, ou annuler des parts contre paiement, est une autre décision, avec un autre effet fiscal.'},
  {question: 'Les créanciers peuvent-ils s’opposer dans une SARL comme dans une société anonyme ?', answer: 'Chaque loi organise la protection à sa façon. On ne copie pas la procédure de la loi sur la société anonyme sur une SARL. On lit celle qui s’applique, et on ne verse pas avant d’avoir respecté ce délai-là.'},
  {question: 'La SARL peut-elle descendre à un dirham ?', answer: 'La loi sur la SARL n’impose plus de plancher chiffré. Un capital dérisoire face aux dettes et à l’activité ne rassure ni la banque ni un bailleur. Et il ne répare pas une perte : il la montre. On choisit un chiffre que la société peut expliquer.'},
  {question: 'Le gérant seul, dans une SARL AU, modifie-t-il le capital un dimanche ?', answer: 'Il peut décider, parce qu’il est l’associé unique, mais il écrit la décision, met à jour les statuts, publie et fait modifier le registre. Une note dans le téléphone n’est pas une réduction.'}
];

const cnssFaq = [
  {question: 'Payer « le mois prochain, avec la haute saison » évite-t-il la majoration ?', answer: 'Non. Le retard court selon le calendrier de la caisse, pas selon l’occupation du riad. La majoration est celle du texte du mois. On ne la négocie pas après coup sur un message.'},
  {question: 'Oublier d’affilier un extra de week-end est-il un détail ?', answer: 'Non, si la personne est un salarié. L’absence d’affiliation est un manquement en soi, distinct du retard de paiement. Un extra habituel n’est pas un coup de main invisible.'},
  {question: 'Le contrôle ne regarde-t-il que l’année en cours ?', answer: 'Il regarde la période que la caisse peut encore examiner. Jeter les bulletins « parce que l’année est finie » laisse l’employeur sans réponse. On garde les déclarations, les paiements et les contrats.'},
  {question: 'Une amende pénale se calcule-t-elle comme la majoration de retard ?', answer: 'Non. La majoration répare le retard de versement ou de déclaration. La sanction pénale vise d’autres manquements, plus graves, et ce n’est pas le cabinet qui la fixe. On ne les additionne pas dans un même tableur « pour voir ».'}
];

const paieFaq = [
  {question: 'Le prestataire dépose-t-il à la place de l’employeur, qui n’a plus rien à signer ?', answer: 'Non. Il prépare. L’employeur vérifie les variables, les entrées, les sorties, et reste celui que la caisse et le fisc regardent. Déléguer n’efface pas la signature.'},
  {question: 'Peut-on envoyer les présences le 15, pour un dépôt qui tombe avant ?', answer: 'Non. Le calendrier de la paie commande l’envoi des éléments. Une liste tardive produit une déclaration tardive. Le prestataire ne devine pas les heures du mois.'},
  {question: 'Le gérant qui vit en France peut-il laisser le prestataire décider des primes ?', answer: 'Les primes sont une décision de l’employeur. Le prestataire les intègre quand elles sont écrites. Un usage flou, changé chaque mois par message, est la source des bulletins contestés.'},
  {question: 'Un logiciel trouvé en ligne remplace-t-il le registre et les contrats ?', answer: 'Il calcule si on le paramètre. Il ne crée pas le contrat, ni le registre du personnel, ni la preuve des congés. Ces pièces restent au riad, ou dans le dossier que l’employeur peut montrer.'}
];

const transfertFaq = [
  {question: 'La SARL de Marrakech paie un loyer à la société de l’associé, en France. Faut-il un prix « de famille » ?', answer: 'Non. Le loyer doit pouvoir se comparer à ce qu’un tiers accepterait pour le même bien, au même endroit. Un euro symbolique, ou un loyer qui vide le résultat, est le premier écart qu’on demande d’expliquer.'},
  {question: 'Deux sociétés du même propriétaire, toutes les deux à Marrakech, sont-elles concernées ?', answer: 'Dès qu’elles sont liées et qu’elles se facturent. La frontière n’est pas nécessaire. Un management payé trop cher, ou trop peu, entre les deux, se lit de la même façon.'},
  {question: 'Le seuil de documentation de l’an dernier s’applique-t-il encore ?', answer: 'Pas sans relecture. L’obligation de dossier s’ouvre à partir des seuils de l’année. On ne garde pas un classeur « parce que l’an dernier on était en dessous » si l’activité a grossi.'},
  {question: 'Peut-on demander à l’administration de valider la méthode avant le contrôle ?', answer: 'Oui, par une demande faite avant de figer les factures, avec une analyse de qui fait quoi. Ce n’est pas une lettre envoyée après la proposition de rectification. Le cabinet prépare le dossier. Il n’obtient pas l’accord à la place de l’administration.'}
];

const exploitationFaq = [
  {question: 'Le dîner de la famille dans la cour, un soir sans client, est-il une charge du riad ?', answer: 'Non. Une charge d’exploitation sert l’activité. Un repas privé reste un prélèvement de l’associé, même si la cuisine du riad l’a préparé. Le mettre dans les achats gonfle les charges et fausse le résultat.'},
  {question: 'La commission prélevée par la plateforme est-elle un achat de linge ?', answer: 'Non. Le linge consommé et la commission sont deux natures. Les ranger ensemble empêche de voir ce que la nuitée laisse vraiment. On les sépare, puis on regarde lesquelles sont fixes et lesquelles suivent l’occupation.'},
  {question: 'Une machine à laver payée ce mois-ci est-elle une charge du mois ?', answer: 'Si elle va servir plusieurs saisons, c’est un bien, qui s’étale. La passer en entier dans le mois de l’achat fait un résultat trop bas, puis des mois suivants trop beaux. On qualifie avant d’enregistrer.'},
  {question: 'Les charges du compte de résultat sont-elles toutes retirées de l’impôt ?', answer: 'Non. Le compte de résultat classe. L’impôt admet ou refuse ensuite. Une amende, une dépense sans pièce, une charge qui ne sert pas la société, peuvent figurer dans les comptes et rester non déductibles. L’autre page dit comment trier.'}
];

const redevanceFaq = [
  {question: 'Payer le nom d’une marque étrangère, est-ce payer une étude ?', answer: 'Non. Le droit d’utiliser un nom, un procédé ou un signe n’est pas le même contrat qu’une mission de conseil livrée une fois. La retenue, le taux et la convention dépendent de cette qualification. On la pose avant le virement.'},
  {question: 'La convention avec la France met-elle le prélèvement à zéro ?', answer: 'Elle peut le plafonner. Elle ne l’efface pas par la seule présence d’une adresse parisienne. On lit l’article utile de la convention, et ce que le Maroc demande encore quand le plafond est plus haut que zéro.'},
  {question: 'Un MRE qui « prête » sa méthode à la SARL de Marrakech sans contrat est-il hors sujet ?', answer: 'Non. L’absence de contrat n’empêche pas l’administration de voir un flux. Mieux vaut un écrit qui dit ce qui est cédé, pour combien, et pour quelle durée. Un usage familial non écrit est le dossier le plus fragile.'},
  {question: 'Le pourcentage lu l’an dernier sur une facture se reconduit-il ?', answer: 'Non. Le taux interne et le taux de convention se relisent l’année du paiement. Reconduire une facture type est le meilleur moyen d’appliquer un taux qui n’est plus celui du texte.'}
];

const associationFaq = [
  {question: 'L’objet « culturel » sur les statuts dispense-t-il d’impôt ?', answer: 'Non. L’objet déclaratif ne suffit pas. Si l’association vend comme le ferait un commerce, avec des prix, une clientèle et une organisation durable, le résultat de cette activité peut être imposé. On regarde les faits de la saison, pas seulement la phrase des statuts.'},
  {question: 'La subvention de la commune est-elle un chiffre d’affaires ?', answer: 'Pas par principe. Une subvention qui finance l’objet, et une recette de vente au public, ne se rangent pas ensemble. Les mélanger fait croire à une activité commerciale, ou cache une vente dans une « aide ».'},
  {question: 'L’association qui tient un café dans la médina « pour financer les cours » est-elle à part ?', answer: 'Le café, s’il est ouvert au public et géré comme un fonds, n’est pas effacé par la bonne cause. On sépare l’activité qui sert l’objet et celle qui ressemble à un commerce. La seconde peut entrer dans l’impôt et dans la taxe.'},
  {question: 'Tenir un cahier suffit-il quand l’association grandit ?', answer: 'Le cahier aide. Il ne remplace pas une comptabilité quand le texte ou le volume l’exige, ni les déclarations si une activité est imposable. On s’organise avant que les pièces manquent, pas après un courrier.'}
];

export const rewrittenBatch7 = {
  'tahfiz': page(
    'Lire l’aide à l’embauche avant de promettre un net',
    'Aide à l’embauche TAHFIZ | Felexia Conseils',
    'Ce qu’une SARL ou une SARL AU de Marrakech vérifie avant de faire entrer un premier CDI dans un dispositif d’aide à l’emploi.',
    `<p>Le riad tourne avec le gérant et un proche. La saison approche. Quelqu’un parle d’un dispositif qui allégerait le coût d’un CDI. Le réflexe est de promettre un net au candidat, puis de « faire le dossier après ». L’ordre est l’inverse. L’aide, quand le texte de l’année l’ouvre encore, n’est ni un droit automatique ni une ligne qu’on ajoute sur le bulletin.</p>
<h2 id="quoi">Ce que l’aide peut toucher, et ce qu’elle ne touche pas</h2>
<p>Lorsqu’elle est ouverte, elle vise en général une part de l’impôt retenu sur le salaire et une part patronale versée à la caisse, pendant une durée limitée, pour un contrat stable, dans une entreprise encore jeune et sous un plafond d’activité. Ces bornes bougent. Cette page ne les grave pas. Le minimum légal, lui, ne disparaît pas parce qu’une aide existe : le <a href="/fr/guides/smig-smag-salaire-minimum-au-maroc/">plancher du mois</a> se lit quand même.</p>
<p>L’aide ne remplace pas le contrat, ni la déclaration d’entrée, ni l’assurance des accidents du travail. Le <a href="/fr/guides/embaucher-premier-salarie-maroc/">premier recrutement</a> reste un parcours d’employeur. On n’embauche pas « au noir le temps que l’agence réponde ».</p>
<h2 id="qui">Qui peut seulement demander</h2>
<p>On regarde la date de création, la forme, le niveau d’activité, le type de contrat et le profil de la personne. Une SARL AU déjà ancienne, un CDD renouvelé pour « essayer », ou un salaire au-dessus du plafond de l’année, sortent souvent du cadre. L’agence publique de l’emploi instruit. Elle ne corrige pas un contrat mal ficelé.</p>
<p>Le gérant n’est pas, par ce dispositif, le salarié de sa propre société. Son <a href="/fr/guides/gerant-dune-sarl-au-maroc/">statut</a> se qualifie à part. Un MRE qui recrute depuis l’étranger fait quand même le dossier au nom de la société, avec quelqu’un sur place qui peut produire les pièces.</p>
<h2 id="ordre-tahfiz">L’ordre des gestes</h2>
<ul>
<li>Vérifier que le texte de cette année ouvre encore l’aide, et à quelles conditions.</li>
<li>Être en règle comme employeur avant de parler d’un jour d’entrée.</li>
<li>Écrire un CDI tenable, à un salaire que la société peut payer même si l’aide tarde ou s’arrête.</li>
<li>Déposer le dossier à l’agence avec les pièces demandées, pas avec une capture d’écran.</li>
<li>Ne paramétrer la paie avec l’allègement qu’une fois l’accord réellement acquis.</li>
</ul>
<h2 id="questions-tahfiz">Questions avant la promesse</h2>
${faqBlock(tahfizFaq)}
${cabinet('Dites la date de création, le contrat envisagé et si la société a déjà des salariés. Le cabinet dit si le dossier peut seulement être tenté. Il n’obtient pas l’aide et n’embauche pas à votre place.')}`,
    tahfizFaq
  ),

  'fusion-et-acquisition-maroc': page(
    'Racheter une affaire à Marrakech : parts, murs, ou les deux',
    'Rachat d’affaire à Marrakech | Felexia Conseils',
    'Parts, murs ou rapprochement de deux sociétés : ce qu’un acheteur et un vendeur séparent avant de parler d’un prix, au Maroc.',
    `<p>Un investisseur, souvent un MRE, veut « le riad ». Le vendeur parle d’un prix. Personne n’a encore dit si l’on cède les parts, les murs, ou les deux. Cette confusion coûte plus cher que les honoraires d’un dossier bien qualifié. La suite dépend de ce qui change de mains.</p>
<h2 id="trois">Trois gestes qui ne se ressemblent pas</h2>
<p>Acheter les parts, c’est prendre la société telle qu’elle est : dettes, salariés, baux, litiges, passé fiscal. Acheter des actifs choisis, c’est laisser le reste dans l’ancienne structure. Fondre deux sociétés, c’est en faire une seule, par absorption ou en créant une personne nouvelle. Le <a href="/fr/guides/fonds-commerce-maroc/">fonds</a> n’est pas le mur, et le mur n’est pas la part.</p>
<p>La loi sur la société anonyme et la loi sur la SARL ne décrivent pas les assemblées de la même façon. Un rapprochement de SARL familiales ne se copie pas sur un schéma de grand groupe. Le <a href="/fr/guides/commissariat-apports-fusion-maroc/">regard d’un commissaire</a> est parfois imposé, parfois non. On le vérifie avant de signer, pas après.</p>
<h2 id="risques">Ce qu’on ouvre avant le prix</h2>
<ul>
<li>Les dettes fiscales, sociales et les contrats qui continuent après la vente.</li>
<li>Qui emploie les gens, et si les bulletins correspondent aux présences.</li>
<li>Le bail, la domiciliation, et ce qui arrivera au siège le jour de la cession.</li>
<li>Si l’opération franchit le test de taille qui saisit l’autorité chargée des concentrations.</li>
<li>Si un régime particulier d’impôt est seulement possible, ou déjà perdu parce qu’une condition manque.</li>
</ul>
<p>Le gain de cession, côté vendeur, se lit sur la page des <a href="/fr/guides/plus-values-cession-is-maroc/">gains de cession</a>. Il ne se devine pas dans le prix de vente. Deux sociétés du même groupe qui se facturent encore après le rachat relèvent des <a href="/fr/guides/prix-de-transfert-au-maroc/">prix entre sociétés liées</a>.</p>
<h2 id="questions-rachat">Questions avant la promesse</h2>
${faqBlock(fusionFaq)}
${cabinet('Dites ce qui est vendu : parts, murs, fonds, ou un mélange. Le cabinet liste ce que la vente emporte. Il ne négocie pas le prix à votre place et ne tient pas l’assemblée.')}`,
    fusionFaq
  ),

  'comment-determiner-valeur-entreprise': page(
    'Mettre un prix sur une SARL sans confondre trois chiffres',
    'Prix d’une société | Felexia Conseils',
    'Actif corrigé, cash futur et ventes voisines : trois lectures distinctes avant de céder des parts ou de faire entrer un associé à Marrakech.',
    `<p>Deux associés d’une SARL de Guéliz ne sont plus d’accord. L’un veut sortir. Il annonce « la moitié du bénéfice multiplié par cinq ». L’autre répond « la moitié de la trésorerie ». Aucun des deux n’a encore ouvert le bail, les dettes, ni la question de savoir si les murs sont dans la société. Un prix se construit. Il ne se lance pas.</p>
<h2 id="trois-lectures">Trois lectures, pas une formule</h2>
<p>La première regarde ce que la société possède et ce qu’elle doit, en corrigeant ce que le bilan a vieilli. Un mur acheté il y a longtemps n’est pas « zéro » parce que l’amortissement l’a usé sur le papier, ni « le prix du voisin » sans visite. La deuxième regarde l’argent que l’activité peut dégager ensuite, saison par saison. Un riad plein en avril et vide en août n’a pas un mois moyen magique. La troisième regarde des ventes réellement comparables. Deux annonces dans le même quartier ne le sont presque jamais.</p>
<p>Le nom, l’équipe, les habitudes des clients comptent en plus de ces trois lectures. Ce n’est pas un coefficient collé à la fin pour faire un chiffre rond. Le <a href="/fr/guides/fonds-commerce-maroc/">fonds</a> se décrit. Il ne se devine pas.</p>
<h2 id="avant">Ce qu’on sort du tiroir avant d’en parler</h2>
<ul>
<li>Les dettes envers le fisc, la caisse sociale, les fournisseurs, et les cautions.</li>
<li>Le bail : durée restante, loyer, possibilité de le céder.</li>
<li>Les murs : dans la société, ou chez un associé qui les loue.</li>
<li>Les à-valoir et les commissions déjà promises.</li>
<li>Ce que l’acheteur achète vraiment, parts ou actifs. La page du <a href="/fr/guides/fusion-et-acquisition-maroc/">rachat</a> sépare les deux.</li>
</ul>
<p>La discussion de prix n’est pas l’impôt sur le gain. Celui-ci se prépare avec la page des <a href="/fr/guides/plus-values-cession-is-maroc/">gains de cession</a>. Un <a href="/fr/conseil-gestion/">suivi de gestion</a> utile est celui qui rend ces pièces lisibles, pas un multiple recopié.</p>
<h2 id="questions-prix">Questions d’associés</h2>
${faqBlock(valeurFaq)}
${cabinet('Apportez les trois derniers exercices, le bail et la liste des dettes. Le cabinet sépare les trois lectures. Il ne fixe pas le prix à la place des associés et ne signe pas la promesse.')}`,
    valeurFaq
  ),

  'tva-au-maroc': page(
    'La taxe sur la facture, avant d’encaisser la nuitée',
    'Taxe sur la facture | Felexia Conseils',
    'Champ, facture et déclaration : ce qu’une SARL ou une SARL AU de Marrakech vérifie avant d’appliquer un pourcentage appris par cœur.',
    `<p>La caisse du riad a un pourcentage enregistré « depuis toujours ». La saison démarre. Personne n’a rouvert le texte. La taxe facturée n’est pas une option commerciale. C’est une somme que la société encaisse pour le compte de l’administration, puis qu’elle déclare. Le pourcentage, lui, est celui de l’opération et de l’année, pas celui du paramètre resté dans la caisse.</p>
<h2 id="champ">Ce qui entre, ce qui sort, ce qui est taxé à zéro</h2>
<p>Une opération peut être dans le champ, hors champ, ou dans le champ mais dispensée. Ces trois cas ne donnent pas les mêmes droits sur la taxe payée en amont. L’hébergement, la location nue, la vente d’un objet et une prestation rendue à un client établi dehors ne se qualifient pas d’un bloc. La page du <a href="/fr/guides/tva-au-maroc-champ-dapplication/">champ</a> et celle qui dit de <a href="/fr/guides/reforme-tva-maroc-2024-2026/">relire le taux avant d’imprimer</a> servent à cela. Cette page ne republie pas un barème.</p>
<p>L’auto-entrepreneur ne facture pas « comme une SARL, en plus simple ». Son régime est sur une <a href="/fr/guides/tva-auto-entrepreneur-maroc/">autre page</a>. Mélanger les deux sur le même encaissement est une erreur de caisse, pas une astuce.</p>
<h2 id="geste">Le geste du mois</h2>
<ul>
<li>Qualifier l’opération avant de choisir un pourcentage.</li>
<li>Facturer au nom de la société, avec les mentions que le texte demande.</li>
<li>Ne pas traiter la taxe encaissée comme du bénéfice disponible.</li>
<li>Déclarer et verser au rythme de l’<a href="/fr/guides/obligations-declaratives-tva-maroc/">échéance</a>, même si la saison est creuse.</li>
<li>Garder les factures d’amont si l’on veut récupérer quelque chose. La <a href="/fr/guides/deductions-tva-maroc/">récupération</a> a ses propres conditions.</li>
</ul>
<p>Le <a href="/fr/conseil-fiscal/">conseil fiscal</a> consiste à qualifier les opérations réelles du riad ou de la société, pas à réciter un taux unique.</p>
<h2 id="questions-taxe">Questions de caisse</h2>
${faqBlock(tvaFaq)}
${cabinet('Décrivez ce que vous facturez vraiment : nuitées, location, ventes, prestations. Le cabinet dit quelles questions poser au texte de l’année. Il ne paramètre pas la caisse à distance sans les pièces.')}`,
    tvaFaq
  ),

  'deductions-tva-maroc': page(
    'Récupérer la taxe d’amont, ou la laisser dans la dépense',
    'Taxe d’amont récupérable | Felexia Conseils',
    'Facture au nom de la société, dépense qui sert une activité taxable, exclusions et clé de répartition : le tri avant de déduire.',
    `<p>Le comptable du riad « récupère tout ce qui a de la taxe dessus ». Le contrôle, plus tard, rend une partie. La récupération n’est pas un droit attaché au bout de papier. Elle suppose une dépense qui sert une activité elle-même taxable, une facture régulière au nom de la société, et l’absence d’une exclusion. Rater une de ces trois conditions laisse la taxe dans la charge.</p>
<h2 id="tri">Le tri, dans l’ordre</h2>
<p>D’abord l’activité. Si une part de ce que fait la société n’ouvre pas récupération, on n’impute pas toute la taxe d’amont. La <a href="/fr/guides/prorata-de-deduction-de-la-tva/">clé de répartition</a> est faite pour ce mélange. Ensuite la pièce : nom de la société, nature, montant, date. Un ticket au nom du gérant ne se « rattache » pas par une phrase. Enfin les exclusions de l’année : certains véhicules, certains frais d’accueil, certains paiements en espèces au-delà d’un plafond. Le plafond bouge. On le lit. On ne le récite pas de mémoire.</p>
<p>La page de la <a href="/fr/guides/tva-au-maroc/">taxe sur la facture</a> dit ce qui est taxable. Celle des <a href="/fr/guides/charges-deductibles-i-s-au-maroc/">charges admises</a> dit ce qui sort du résultat. Les deux tris ne se confondent pas : une taxe non récupérable peut parfois rester dans la charge, et une charge refusée n’est pas réparée parce que la taxe, elle, était récupérable.</p>
<h2 id="cas">Cas que Marrakech revoit souvent</h2>
<ul>
<li>Le linge et les produits d’entretien du riad, facturés à la société.</li>
<li>La voiture du gérant, utilisée « un peu pour les clients ».</li>
<li>Le dîner offert, sans lien clair avec une vente.</li>
<li>Un achat au souk, payé en espèces, au-dessus du plafond de l’année.</li>
<li>Un bien qui sert à la fois une activité taxable et une location nue.</li>
</ul>
<h2 id="questions-deduction">Questions de pièces</h2>
${faqBlock(deductionFaq)}
${cabinet('Apportez dix factures d’amont et dites quelles activités la société facture. Le cabinet marque ce qui peut se récupérer. Il ne dépose pas la déclaration à votre place.')}`,
    deductionFaq
  ),

  'territorialite-de-l-is': page(
    'Jusqu’où va l’impôt d’une société dont le siège est ici',
    'Siège et impôt des sociétés | Felexia Conseils',
    'Siège à Marrakech ou société sans siège au Maroc : ce qui entre dans le résultat, et ce qu’un bureau ou un bien à l’étranger change.',
    `<p>La SARL a son siège à Marrakech. Le gérant, MRE, passe la moitié de l’année en France et y a ouvert « un petit point de contact ». Il pense que ce point « reste dehors » et ne concerne pas la liasse. Le siège décide d’abord. Le canapé où l’on lit les mails ne décide pas.</p>
<h2 id="siege">Quand le siège est au Maroc</h2>
<p>La société dont le siège est ici est imposable sur l’ensemble de ses résultats : l’activité menée au Maroc et les résultats de ses installations exploitées ailleurs. Un bureau, un chantier durable, une équipe payée dehors ne sortent pas de la liasse parce qu’ils sont loin. L’impôt déjà supporté à l’étranger peut, si la règle de l’année ou une convention le prévoit, éviter de payer deux fois la même part. Il ne gomme pas la ligne. Le <a href="/fr/guides/credit-impot-double-imposition/">crédit pour impôt déjà payé dehors</a> décrit ce second geste. Le <a href="/fr/guides/declaration-is-maroc/">dépôt du résultat</a> reste dû, même si une partie du chiffre est venue d’ailleurs.</p>
<h2 id="sans">Quand il n’y a pas de siège ici</h2>
<p>Une société étrangère sans siège au Maroc n’est pas imposable « sur tout ». Elle l’est sur ce qui se rattache au Maroc : un bien qu’elle y possède, une activité qu’elle y exerce, une opération lucrative occasionnelle réalisée ici. Ce n’est pas le dossier d’une SARL locale. C’est celui décrit pour une <a href="/fr/guides/is-societes-etrangeres-maroc/">société de l’étranger qui travaille ici</a>, souvent à travers un <a href="/fr/guides/etablissements-stables-au-maroc/">établissement stable</a>.</p>
<p>Changer de lieu de vie du gérant ne déplace pas le siège. Un transfert voulu est une décision, des statuts, un registre. Le <a href="/fr/guides/residence-fiscale-en-droit-marocain/">foyer de la personne</a> est une autre question que le siège de la société.</p>
<h2 id="questions-territoire">Questions de frontière</h2>
${faqBlock(territoireFaq)}
${cabinet('Dites où sont le siège, les équipes et les biens. Le cabinet indique quelles questions la liasse doit encore trancher. Il ne déplace pas un siège et ne choisit pas une convention à votre place.')}`,
    territoireFaq
  ),

  'revenus-capitaux-mobiliers-maroc': page(
    'Dividende ou intérêt : qui prélève, au moment de payer',
    'Dividendes et intérêts | Felexia Conseils',
    'Parts, placements et revenus venus de l’étranger : le geste de la société qui paie, et ce que l’associé doit encore déclarer.',
    `<p>L’assemblée a décidé une distribution. Le gérant vire la somme sur son compte personnel, un vendredi, et se dit qu’il « verra le fisc à la clôture ». Si une retenue est due, elle se fait au moment où l’argent est mis à disposition. Le week-end ne la reporte pas. Et le produit des parts n’est pas l’intérêt d’un placement.</p>
<h2 id="deux">Deux produits, deux réflexes</h2>
<p>Le premier vient des parts : ce que la société distribue à ses associés. La page de la <a href="/fr/guides/retenue-a-la-source-sur-dividendes-au-maroc/">retenue sur dividendes</a> dit qui prélève et pourquoi le pourcentage n’est pas gravé ici. Le second vient d’un placement à revenu fixé d’avance : compte, obligation, prêt. Le prélèvement, et le point de savoir s’il éteint l’impôt de la personne, ne se copient pas de l’un à l’autre. Une holding qui reçoit n’est pas un associé personne physique. On qualifie celui qui reçoit avant d’appliquer le réflexe « du particulier ».</p>
<p>La liste plus large des sommes qui peuvent supporter une retenue est sur la page <a href="/fr/guides/retenue-a-la-source-quels-sont-les-produits-soumis/">des produits concernés</a>. On ne la résume pas en une seule ligne de virement.</p>
<h2 id="dehors">Ce qui vient de l’extérieur</h2>
<p>Un dividende ou un intérêt encaissé depuis l’étranger n’est pas « déjà fini » parce qu’une banque a prélevé de son côté. La personne imposable ici, ou la société dont le siège est ici, regarde ce que le texte et, s’il y en a une, la <a href="/fr/guides/conventions-fiscales-maroc/">convention</a> demandent encore. Le <a href="/fr/guides/credit-impot-double-imposition/">crédit</a> éventuel se calcule. Il ne se suppose pas.</p>
<p>Confondre ces produits avec le gain de vente des parts est une autre erreur. Vendre les parts se lit avec les <a href="/fr/guides/plus-values-cession-is-maroc/">gains de cession</a>. Encaisser un dividende, c’est rester associé.</p>
<h2 id="questions-capitaux">Questions le jour du virement</h2>
${faqBlock(capitauxFaq)}
${cabinet('Dites qui reçoit, ce qui est versé, et si la personne est au Maroc. Le cabinet indique si une retenue se pose maintenant. Il ne fait pas le virement et ne vote pas la distribution.')}`,
    capitauxFaq
  ),

  'is-societes-etrangeres-maroc': page(
    'Une société de l’étranger qui travaille depuis Marrakech',
    'Société étrangère au Maroc | Felexia Conseils',
    'Présence sur place, bien détenu ici, retenue sur les paiements et représentant : le dossier d’une société qui n’a pas son siège au Maroc.',
    `<p>Un groupe décide de « tester Marrakech » sans créer de société. Trois personnes s’installent dans un appartement meublé, signent avec des hôtels, facturent depuis la maison mère. Au bout d’un trimestre, quelqu’un demande si « on est déjà dans l’impôt ». La question ne se répond pas par la durée du bail Airbnb. Elle se répond par les faits.</p>
<h2 id="faits">Ce qui rattache au Maroc</h2>
<p>Sans siège ici, la société n’est pas imposable sur l’ensemble de ses résultats mondiaux. Elle l’est sur ce qui se passe ici : un bien, une activité organisée, une opération lucrative même ponctuelle. Une présence qui a des gens, des contrats et une continuité ressemble fort à un <a href="/fr/guides/etablissements-stables-au-maroc/">établissement stable</a>. La page du <a href="/fr/guides/territorialite-de-l-is/">siège et de l’étendue de l’impôt</a> dit l’autre versant : la société qui, elle, a déjà son siège à Marrakech.</p>
<p>Créer une filiale locale est un troisième chemin. La filiale est une SARL ou une autre société de droit marocain. Elle a son propre résultat. On ne verse pas ses factures sur le compte de la maison mère « pour aller plus vite ». Le <a href="/fr/investir-au-maroc/">cadrage d’une implantation</a> sert à choisir le chemin avant de signer le bail.</p>
<h2 id="paiements">Payer vers l’extérieur, et se faire représenter</h2>
<p>Certaines sommes versées à la société étrangère supportent une retenue au moment du paiement. La qualification — redevance, service, dividende — change le geste. Les <a href="/fr/guides/fiscalite-redevances-international/">paiements pour une marque ou un procédé</a> ne se traitent pas comme une note d’honoraires. Un <a href="/fr/guides/representation-fiscale-au-maroc/">représentant</a> est parfois exigé pour que l’administration ait quelqu’un à qui écrire. Ce mandat ne fait pas de lui le gérant.</p>
<p>La déclaration d’existence, quand le texte la demande, se fait au début, pas le jour du premier contrôle. Les déclarations suivantes suivent le calendrier de ce qui est dû. Le cabinet ne les invente pas depuis l’étranger sans pièces.</p>
<h2 id="questions-etranger">Questions d’implantation</h2>
${faqBlock(etrangerFaq)}
${cabinet('Décrivez qui est sur place, depuis quand, et ce qui est facturé. Le cabinet dit quel dossier est ouvert. Il ne crée pas la filiale sans décision, et il ne se déclare pas représentant tout seul.')}`,
    etrangerFaq
  ),

  'regime-fiscal-des-cooperatives': page(
    'La coopérative qui vend aux membres, et celle qui vend dehors',
    'Coopérative et impôt | Felexia Conseils',
    'Loi sur les coopératives, activité avec les membres et ventes à des tiers : ce qu’une coopérative de la région de Marrakech relit chaque saison.',
    `<p>Une coopérative d’arganiers ou d’artisans vend d’abord à ses membres, puis, parce que la demande touristique pousse, à des boutiques et à des visiteurs. Le président a entendu que « les coopératives ne paient pas l’impôt ». La phrase est trop courte. La loi qui organise les coopératives n’est pas une dispense fiscale illimitée. L’impôt suit ce qui est vendu, à qui, et dans quel volume.</p>
<h2 id="pas-sarl">Ce n’est pas une SARL avec un autre tampon</h2>
<p>Les coopérateurs, les parts sociales, les décisions et l’objet ne se rédigent pas comme les statuts d’une SARL. Ouvrir un compte ou louer un local n’oblige pas à changer de forme. Si l’activité devient celle d’une société commerciale ordinaire, on en parle franchement, plutôt que de garder une enseigne qui ne correspond plus. La <a href="/fr/guides/formes-juridiques-societes-maroc/">comparaison des formes</a> aide à voir l’écart. Elle ne transforme pas la coopérative d’un coup de stylo.</p>
<h2 id="ventes">Membres, tiers, et le test de l’année</h2>
<p>L’activité faite avec les membres et l’activité tournée vers l’extérieur ne suivent pas toujours le même régime. Un seuil de ventes à des tiers, des conditions sur la transformation des matières, un taux : tout cela se lit sur le texte de l’exercice. Cette page ne recopie pas le seuil. Une saison touristique forte peut le faire franchir sans que le président s’en aperçoive. La taxe, elle non plus, ne se suppose pas dispensée : si la coopérative vend dans des conditions qui entrent dans le champ, la <a href="/fr/guides/tva-au-maroc/">facture</a> se pose.</p>
<p>Sans pièces qui séparent les deux circuits, l’échange avec l’administration se résume à des souvenirs. Une comptabilité simple, tenue à temps, vaut mieux qu’une reconstitution en fin d’année. Les <a href="/fr/guides/associations-fiscalite-is/">associations</a> ont un autre cadre : une coopérative n’en est pas une.</p>
<h2 id="questions-coop">Questions de saison</h2>
${faqBlock(cooperativeFaq)}
${cabinet('Dites ce qui est vendu aux membres et ce qui est vendu à d’autres. Le cabinet indique quelles lignes séparer. Il ne préside pas la coopérative et ne promet pas une dispense.')}`,
    cooperativeFaq
  ),

  'credit-impot-double-imposition': page(
    'L’impôt déjà payé dehors ne s’efface pas tout seul',
    'Impôt payé à l’étranger | Felexia Conseils',
    'Même revenu vu par deux pays : crédit plafonné ou exonération prévue par une convention, et les pièces qu’une SARL de Marrakech doit garder.',
    `<p>La SARL a son siège à Marrakech et un petit bureau qui a déjà payé un impôt local. Le gérant soustrait le montant du chèque étranger de l’impôt marocain, « pour ne pas payer deux fois ». L’intention est juste. Le geste ne l’est pas toujours. Deux pays peuvent voir le même résultat. La façon d’éviter la double charge est écrite. Elle n’est pas libre.</p>
<h2 id="deux-methodes">Deux façons, pas un réflexe</h2>
<p>L’une est un crédit : l’impôt étranger vient en diminution de l’impôt marocain, sans pouvoir dépasser la part marocaine qui porte sur ce même résultat. Au-delà, le surplus ne se transforme pas en avoir par habitude. L’autre, quand une convention la prévoit, est une exonération qui peut quand même compter pour fixer le taux du reste. On ne choisit pas la méthode la plus douce. On lit la convention qui lie les deux pays, ou, s’il n’y en a pas, la règle interne de l’année. Les <a href="/fr/guides/conventions-fiscales-maroc/">conventions</a> ne se ressemblent pas d’un pays à l’autre.</p>
<p>Le siège qui rend le résultat mondial imposable ici est rappelé sur la page <a href="/fr/guides/territorialite-de-l-is/">de l’étendue de l’impôt</a>. Sans ce rattachement, on n’est pas dans le même dossier.</p>
<h2 id="pieces-credit">Les pièces, avant le calcul</h2>
<ul>
<li>La nature du revenu : bénéfice d’un bureau, dividende, intérêt, redevance.</li>
<li>L’avis étranger, pas seulement le net reçu en banque.</li>
<li>La période, pour la coller au bon exercice marocain.</li>
<li>Le texte ou la convention qui ouvre vraiment un crédit ou une exonération.</li>
</ul>
<p>Un dividende venu de l’extérieur se qualifie d’abord avec la page des <a href="/fr/guides/revenus-capitaux-mobiliers-maroc/">produits de parts et de placements</a>. Une redevance suit la sienne. Mélanger les natures pour « faire un seul crédit » est le calcul que l’on défait ensuite.</p>
<h2 id="questions-credit">Questions de double charge</h2>
${faqBlock(creditFaq)}
${cabinet('Apportez l’avis étranger et dites de quel revenu il s’agit. Le cabinet vérifie si un crédit ou une exonération est seulement ouvert. Il ne fabrique pas un avoir.')}`,
    creditFaq
  ),

  'professions-liberales-ir-is-maroc': page(
    'Rester en nom, ou exercer dans une SARL : le métier d’abord',
    'Nom propre ou société | Felexia Conseils',
    'Médecin, architecte, conseil : ce que la règle du métier, la responsabilité et l’impôt changent vraiment entre l’exercice personnel et la SARL.',
    `<p>Un architecte installé à Marrakech entend qu’« en société, on paie moins ». Un médecin se voit proposer une SARL AU « comme tout le monde ». Avant le taux, il y a le métier. L’ordre ou la loi de la profession peut interdire la société, l’encadrer, ou exiger que le professionnel reste personnellement engagé. Un schéma fiscal ne passe pas devant cela.</p>
<h2 id="nom">Exercer en son nom</h2>
<p>La personne facture, encaisse, et répond des dettes sur son patrimoine. L’impôt est celui du revenu professionnel, avec les régimes que le texte ouvre selon le niveau d’activité. Les plafonds et les taux bougent : on les lit pour l’année, on ne les grave pas. L’auto-entrepreneur, quand le métier l’admet et que les plafonds tiennent, est un cadre encore différent, décrit au moment du <a href="/fr/guides/auto-entrepreneur-vers-sarl/">passage vers une société</a>. Ce n’est pas « le nom propre, en plus léger » sans conditions.</p>
<h2 id="societe">Exercer dans une société</h2>
<p>La SARL ou la SARL AU est une autre personne. Elle paie l’impôt des sociétés sur son résultat. Ce que le professionnel prélève ensuite — salaire justifié, ou distribution — suit d’autres règles, y compris une <a href="/fr/guides/retenue-a-la-source-sur-dividendes-au-maroc/">retenue sur ce qui est distribué</a>. Le salaire n’efface pas l’impôt de la société. Il se documente. La responsabilité est en principe limitée aux apports, sauf si une faute fait répondre le gérant. Le <a href="/fr/guides/gerant-dune-sarl-au-maroc/">rôle du gérant</a> se écrit. Il ne se suppose pas.</p>
<p>Le choix se fait aussi sur la maison familiale, les associés futurs, la capacité d’embaucher, la domiciliation du cabinet. Le <a href="/fr/guides/formes-juridiques-societes-maroc/">tableau des formes</a> compare. Il ne remplace pas l’avis de l’ordre.</p>
<h2 id="questions-liberal">Questions de cabinet</h2>
${faqBlock(liberalFaq)}
${cabinet('Dites le métier, la ville d’exercice et si un ordre a déjà été interrogé. Le cabinet compare les cadres possibles. Il n’inscrit pas à l’ordre et ne promet pas un taux.')}`,
    liberalFaq
  ),

  'comment-rediger-un-business-plan': page(
    'Le dossier que la banque ouvre, pas celui qu’on imprime pour se rassurer',
    'Dossier bancaire à Marrakech | Felexia Conseils',
    'Activité, saison, cash et forme juridique : ce qu’un créateur à Marrakech doit pouvoir expliquer avant de demander un financement.',
    `<p>Le porteur de projet arrive avec douze pages et un graphique. La conseillère de la banque demande trois choses : qui paie, dans combien de temps, et ce qui se passe si la saison démarre un mois plus tard. Le dossier utile répond à cela. Il ne récite pas un plan type trouvé en ligne.</p>
<h2 id="quatre">Quatre pages qui comptent vraiment</h2>
<p>La première dit l’activité en une scène concrète : un riad de tant de chambres, un atelier, une prestation pour des sociétés. La deuxième dit qui paie, à Marrakech et au-delà, et pourquoi ce n’est pas « tout le monde ». La troisième dit l’argent qui sort avant le premier encaissement solide : caution, travaux, stock, <a href="/fr/domiciliation/">domiciliation</a> si le siège n’est pas encore un local, premiers mois de charges. La quatrième dit la forme : rester seul, ouvrir une SARL ou une SARL AU, faire entrer un associé MRE. Le <a href="/fr/guides/formes-juridiques-societes-maroc/">choix de forme</a> change le cash et la responsabilité. On ne le laisse pas en note de bas de page.</p>
<h2 id="saison">La saison n’est pas une moyenne</h2>
<p>Un mois moyen cache le trou d’août et le pic d’avril. Le dossier montre le creux, et combien de semaines la trésorerie le couvre. Un <a href="/fr/guides/elaborer-1-budget-au-maroc/">budget</a> qui ne fait pas ce geste ne sert pas le rendez-vous. Les hypothèses se notent : prix de la nuitée, taux d’occupation, délai de paiement des agences. Sans hypothèses, le chiffre ne se discute pas. Il se croit.</p>
<p>Le financement demandé doit correspondre à un manque identifié, pas à un montant rond. La banque n’est pas le seul lecteur : un associé et, plus tard, l’administration peuvent reprendre les mêmes pages. Le <a href="/fr/creation-entreprise/">cadrage de la création</a> vient après ce récit, pas avant.</p>
<h2 id="questions-plan">Questions de rendez-vous</h2>
${faqBlock(planFaq)}
${cabinet('Apportez le récit d’activité et les hypothèses de cash, même brouillonnes. Le cabinet marque ce qui ne tient pas. Il ne rédige pas un dossier de crédit à la place de la banque, et il ne promet pas l’accord.')}`,
    planFaq
  ),

  'auto-entrepreneur-vers-sarl': page(
    'Ouvrir une société à côté du statut, sans mélanger les factures',
    'Passer du statut à une SARL | Felexia Conseils',
    'Le statut d’auto-entrepreneur ne devient pas une SARL. Création, stock, clients, taxe et caisse sociale : l’ordre des gestes à Marrakech.',
    `<p>La designer facture encore avec son statut. Un hôtel lui propose un contrat plus lourd, elle veut embaucher, un proche veut entrer au capital. Quelqu’un lui dit de « transformer le statut en SARL ». Le statut est une personne. La société en est une autre. On crée la seconde. On ne métamorphose pas la première par un formulaire.</p>
<h2 id="quand">Quand le statut ne suffit plus</h2>
<p>Le plafond de chiffre de l’année, publié sur le portail du statut, est un signal, pas le seul. Embaucher, engager son patrimoine, faire entrer un associé, répondre à un appel d’offres qui exige une société : chacun peut rendre le cadre trop étroit. Les plafonds bougent. On les relit. On ne garde pas ceux d’une capture ancienne. La comparaison avec une SARL AU est déjà posée sur le <a href="/fr/guides/auto-entrepreneur-vs-sarlau/">guide des deux cadres</a>. Ici, on est au moment où le choix est fait et où il faut passer les actes.</p>
<h2 id="actes">Les actes, dans un ordre tenable</h2>
<ul>
<li>Créer la société, avec un siège réel ou une <a href="/fr/domiciliation/">domiciliation</a>, et un capital que l’activité peut expliquer. Les tarifs publiés sont sur la <a href="/fr/tarifs/">grille du cabinet</a>.</li>
<li>Vérifier si le statut peut coexister, et pendant combien de temps. S’il doit être radié, le faire avant que les factures se mélangent.</li>
<li>Reprendre les clients par des contrats établis pour la société, pas par une phrase au bas de l’ancienne facture.</li>
<li>Traiter le stock restant comme une vente ou un apport, pas comme un don invisible.</li>
<li>Ouvrir le dossier d’employeur seulement le jour où il y a un salarié. La <a href="/fr/guides/tva-auto-entrepreneur-maroc/">taxe du statut</a> et celle de la société ne se paramètrent pas ensemble.</li>
</ul>
<p>Un MRE qui pilotait le statut depuis l’étranger doit dire qui signe à Marrakech. La société sans personne responsable sur les pièces est le dossier que l’on recommence.</p>
<h2 id="questions-passage">Questions du mois de bascule</h2>
${faqBlock(passageFaq)}
${cabinet('Dites le chiffre de l’année, s’il y a déjà un client qui exige une société, et s’il reste du stock. Le cabinet ordonne les actes. Il ne radie pas le statut à votre place et ne promet pas que les deux cadres peuvent coexister.')}`,
    passageFaq
  ),

  'reduction-capital-maroc': page(
    'Baisser le capital sans faire semblant de payer les associés',
    'Baisse de capital | Felexia Conseils',
    'Pertes d’un côté, argent rendu de l’autre : la décision, les créanciers et le registre, pour une SARL ou une société anonyme.',
    `<p>Les pertes s’accumulent. Un associé propose de « réduire le capital pour repartir propre ». Un autre entend qu’il va recevoir un chèque. Ce ne sont pas les mêmes opérations. L’une aligne le chiffre du capital sur une perte déjà là. L’autre sort de l’argent, ou annule des parts contre paiement. Les mélanger, c’est voter une chose et en faire une autre.</p>
<h2 id="deux-motifs">Deux motifs</h2>
<p>Pour des pertes, personne n’est payé. Les associés constatent. Les créanciers ne perdent pas un actif qui serait sorti : il n’est déjà plus là. Pour rendre du numéraire, ou pour racheter des parts afin de les annuler, l’argent quitte la société. Les créanciers ont alors quelque chose à dire, selon la loi qui s’applique. La loi sur la société anonyme et la loi 5-96 sur la SARL n’organisent pas cette protection de la même façon. On ne copie pas l’une sur l’autre. Le délai est celui du texte applicable. On ne verse pas avant.</p>
<p>La SARL n’a plus de plancher légal chiffré. Descendre très bas ne répare pas la perte et peut inquiéter la banque. La société anonyme, elle, garde le plancher de sa loi : on le relit, on ne le récite pas de mémoire. Modifier les statuts d’une SARL suppose l’accord de trois quarts des parts. Une SARL AU écrit quand même la décision de l’associé unique.</p>
<h2 id="formalites">Après le vote</h2>
<ul>
<li>Un procès-verbal qui dit le motif, le montant, et ce que les associés reçoivent ou ne reçoivent pas.</li>
<li>Des statuts mis à jour.</li>
<li>La publicité que le texte demande.</li>
<li>La mise à jour de l’immatriculation.</li>
<li>Le sort fiscal : absorber une perte n’est pas une distribution. Rendre de l’argent peut l’être, en tout ou en partie. On qualifie avant le virement. L’<a href="/fr/guides/augmentation-de-capital-sarl/">augmentation</a> est le geste inverse, pas une annulation de celui-ci.</li>
</ul>
<p>Si la société ne peut plus continuer, la <a href="/fr/guides/dissolution-de-societe-sarl-au-maroc/">dissolution</a> est une autre décision. Baisser le capital ne la remplace pas.</p>
<h2 id="questions-capital">Questions d’assemblée</h2>
${faqBlock(capitalFaq)}
${cabinet('Apportez les statuts, le dernier bilan et le motif envisagé. Le cabinet rédige une décision lisible. Il ne vote pas à la place des associés et ne publie pas sans leur signature.')}`,
    capitalFaq
  ),

  'sanctions-penalites-cnss-maroc': page(
    'Ce que la caisse réclame quand la paie prend du retard',
    'Retard auprès de la caisse | Felexia Conseils',
    'Affiliation, déclaration, paiement : trois manquements distincts, et pourquoi le taux du mois ne se garde pas dans un message.',
    `<p>La haute saison a absorbé la trésorerie. La déclaration sociale partira « avec les encaissements ». Deux mois plus tard, la majoration dépasse ce que l’on croyait économiser. La caisse ne suit pas l’occupation du riad. Elle suit son calendrier, et elle distingue des manquements que l’on additionne trop vite.</p>
<h2 id="trois-manques">Trois manquements</h2>
<p>Ne pas affilier une personne qui est salariée. Déclarer après la date. Payer après la date. Chacun a sa conséquence. Une majoration de retard n’est pas une amende pénale, et une amende pénale n’est pas le rattrapage des cotisations. Les taux et les planchers se lisent pour le mois concerné. Les recopier d’une note de l’an dernier est la deuxième erreur, après le retard lui-même. La <a href="/fr/guides/audit-paie-checklist-cnss/">liste de paie</a> sert à voir l’écart avant que la caisse l’écrive.</p>
<p>Le <a href="/fr/guides/embaucher-premier-salarie-maroc/">premier recrutement</a> inclut l’affiliation. Un extra qui revient chaque semaine n’est pas hors champ parce qu’on l’appelle extra. Le minimum du <a href="/fr/guides/smig-smag-salaire-minimum-au-maroc/">décret du mois</a> se paie quand même. Payer en dessous ne « limite » pas l’assiette.</p>
<h2 id="controle">Quand la caisse vient voir</h2>
<p>Elle compare les bulletins, les présences, les contrats et les déclarations, sur la période qu’elle peut encore examiner. Jeter les pièces à la clôture laisse l’employeur sans réponse. Un contrôle n’est pas une conversation. C’est une demande de pièces. Le cabinet peut aider à les ranger. Il ne négocie pas une remise comme si la règle était un devis.</p>
<p>Confier la préparation des bulletins à un tiers ne déplace pas la responsabilité. La page sur <a href="/fr/guides/externalisation-paie-maroc-guide-2026/">la paie confiée à un prestataire</a> le dit : la signature reste celle de l’employeur.</p>
<h2 id="questions-caisse">Questions après un oubli</h2>
${faqBlock(cnssFaq)}
${cabinet('Dites quel mois est en retard, et si les personnes sont affiliées. Le cabinet liste les pièces et les écarts. Il ne paie pas la caisse à votre place et n’annonce pas une amende.')}`,
    cnssFaq
  ),

  'externalisation-paie-maroc-guide-2026': page(
    'Confier les bulletins sans confier la décision',
    'Paie confiée à un tiers | Felexia Conseils',
    'Ce que l’employeur de Marrakech envoie, ce qu’il signe encore, et ce qu’un prestataire de paie ne peut pas deviner.',
    `<p>Le gérant n’a plus le temps de faire les bulletins le dimanche soir. Il veut « que quelqu’un s’en occupe ». Le prestataire peut préparer, calculer, rappeler les échéances. Il ne devient pas l’employeur. La caisse, le fisc et le salarié regardent toujours la société.</p>
<h2 id="reste">Ce qui reste à la société</h2>
<p>Décider d’embaucher, de fixer un salaire au moins égal au minimum du mois, d’accorder une prime, de rompre un contrat. Envoyer, à date, les entrées, les sorties, les absences, les heures, les acomptes. Relire le bulletin avant qu’il parte. Signer ce qui doit l’être. Garder le contrat, le registre du personnel et le suivi des congés au lieu où on peut les montrer. Un accès en ligne aux PDF ne remplace pas ces pièces si personne ne les a constituées.</p>
<p>Le <a href="/fr/guides/smig-smag-salaire-minimum-au-maroc/">minimum</a>, la <a href="/fr/guides/audit-paie-checklist-cnss/">liste de contrôle</a> et la retenue d’impôt sur le salaire ne deviennent pas facultatifs parce que le tableau est externe. La prime d’ancienneté due par le code se paramètre. Elle ne se « voit plus tard ».</p>
<h2 id="envoyer">Ce qu’il faut envoyer, et quand</h2>
<ul>
<li>Les contrats et les avenants, avant le premier bulletin, pas après une relance.</li>
<li>Les variables du mois, avant l’échéance de déclaration, pas le lendemain.</li>
<li>Les arrêts et les départs, le jour où ils sont connus.</li>
<li>Les questions ouvertes : un litige, un salaire non payé, un extra devenu habituel.</li>
</ul>
<p>Le <a href="/fr/guides/embaucher-premier-salarie-maroc/">premier salarié</a> se déclare même si la paie est externalisée dès le départ. Un retard d’envoi devient un retard de déclaration, avec les conséquences décrites pour la <a href="/fr/guides/sanctions-penalites-cnss-maroc/">caisse</a>. Le prestataire ne les absorbe pas à votre place.</p>
<h2 id="questions-paie">Questions de délégation</h2>
${faqBlock(paieFaq)}
${cabinet('Dites le nombre de bulletins, qui relève les présences, et si la société est déjà affiliée. Le cabinet peut préparer la paie. Il ne décide pas les salaires et ne devient pas l’employeur.')}`,
    paieFaq
  ),

  'prix-de-transfert-au-maroc': page(
    'Deux sociétés de la même famille qui se facturent',
    'Factures entre sociétés liées | Felexia Conseils',
    'Loyer, management, marque : quel prix tenir entre sociétés liées, à Marrakech ou avec l’étranger, et quand un dossier devient obligatoire.',
    `<p>L’associé possède le mur à travers une société, et le riad à travers une autre. Le loyer est « celui qu’on a toujours mis », un chiffre rond, jamais comparé. Ou bien la société de Marrakech paie chaque mois une « direction » à une société sœur, sans dire ce qui est dirigé. Le fisc ne demande pas si la famille s’entend. Il demande si un tiers aurait accepté le même prix.</p>
<h2 id="lien">Le lien, puis le prix</h2>
<p>Dès que deux sociétés sont liées et qu’elles échangent un bien, un service, un nom ou une somme, le prix doit pouvoir s’expliquer. La frontière n’est pas nécessaire : deux SARL de Guéliz, même propriétaire, sont concernées. Le test est simple à dire et plus dur à documenter : qu’aurait payé, ou encaissé, une entreprise indépendante pour la même chose, au même endroit, avec les mêmes risques.</p>
<p>On peut regarder un prix de marché observable, une marge que garderait un indépendant qui rend le même service, ou la façon dont le gain se répartit selon qui fait vraiment le travail. On choisit la lecture qui colle aux faits. On n’empile pas trois méthodes pour faire sérieux. Le dossier écrit, lui, n’est obligatoire qu’à partir des seuils de l’année. La page <a href="/fr/guides/documentation-des-prix-de-transfert/">du dossier</a> dit ce seuil-là. Elle ne se remplace pas par cette conversation.</p>
<h2 id="exemples">Ce que Marrakech voit souvent</h2>
<ul>
<li>Un loyer de murs entre deux sociétés du même groupe, trop bas ou trop haut.</li>
<li>Une « direction de groupe » facturée sans livrable.</li>
<li>Une marque ou un procédé payé vers l’étranger. C’est alors aussi une question de <a href="/fr/guides/fiscalite-redevances-international/">qualification du paiement</a>.</li>
<li>Un achat groupé refacturé sans dire qui supporte le stock et le risque.</li>
</ul>
<p>Une demande peut être envoyée à l’administration avant de figer ces factures, pour faire examiner la méthode. Ce n’est pas une lettre utile après coup. Le <a href="/fr/conseil-fiscal/">conseil fiscal</a> prépare les faits. Il n’obtient pas l’accord tout seul.</p>
<h2 id="questions-transfert">Questions entre sociétés sœurs</h2>
${faqBlock(transfertFaq)}
${cabinet('Décrivez qui facture quoi, et depuis quand le prix n’a pas bougé. Le cabinet dit si le prix s’explique et si un dossier est dû cette année. Il ne fabrique pas un comparable imaginaire.')}`,
    transfertFaq
  ),

  'charges-dexploitation': page(
    'Lire les dépenses du riad avant de parler de bénéfice',
    'Dépenses d’exploitation | Felexia Conseils',
    'Linge, commissions, loyers, salaires et biens durables : séparer ce qui sert la saison, ce qui s’étale, et ce qui est un prélèvement de l’associé.',
    `<p>Le gérant dit que « ça ne gagne pas ». Le compte montre beaucoup de sorties. Une partie est du linge et des commissions, une partie est le loyer, une partie est un dîner de famille passé dans les achats, une partie est une machine qui va servir cinq ans et qui a été passée en une fois. Tant que ces natures restent mélangées, le bénéfice ne veut rien dire, et l’impôt non plus.</p>
<h2 id="natures">Cinq natures que l’on cesse de mélanger</h2>
<p>Ce qui est consommé pour revendre ou pour servir : le linge, les petits-déjeuners, les produits d’entretien. Ce qui est acheté dehors sans être un stock : commissions de plateforme, énergie, honoraire, loyer. Les impôts qui frappent l’activité, et qui ne sont pas l’impôt sur le résultat. Le personnel, avec les bulletins et la caisse. Enfin ce qui s’étale : un bien durable, dont seule l’usure de l’année est une charge. Le plan comptable range ces natures. S’en servir ne dispense pas de comprendre ce que le riad consomme vraiment.</p>
<p>Une charge fixe, comme le loyer ou la domiciliation, reste là en août. Une charge qui suit l’occupation, comme la commission, tombe avec les nuitées. Le <a href="/fr/guides/elaborer-1-budget-au-maroc/">budget</a> qui additionne tout en un mois moyen rate le creux de trésorerie.</p>
<h2 id="impot-charge">Le compte n’est pas l’impôt</h2>
<p>Une dépense peut être dans les comptes et refusée par l’impôt : pas de pièce, dépense privée, amende, intérêt hors limite. Le tri est celui des <a href="/fr/guides/charges-deductibles-i-s-au-maroc/">charges admises</a>. Les notes de déplacement suivent leur <a href="/fr/guides/notes-de-frais/">propre page</a>. Récupérer la taxe d’amont est encore un autre geste, décrit pour la <a href="/fr/guides/deductions-tva-maroc/">taxe payée aux fournisseurs</a>.</p>
<p>Le prélèvement de l’associé — loyer payé pour son propre logement, courses familiales — n’est pas une charge du riad. Le classer en achat améliore le discours « on ne gagne rien » et abîme le dossier.</p>
<h2 id="questions-charges">Questions de lecture</h2>
${faqBlock(exploitationFaq)}
${cabinet('Apportez la balance du dernier trimestre et trois factures que vous hésitez à classer. Le cabinet sépare les natures. Il ne classe pas une dépense privée parmi les charges.')}`,
    exploitationFaq
  ),

  'fiscalite-redevances-international': page(
    'Payer une marque étrangère n’est pas payer une étude',
    'Paiement d’une marque à l’étranger | Felexia Conseils',
    'Nom, procédé ou mission ponctuelle : qualifier le contrat avant de virer, puis relire la convention et le taux de l’année.',
    `<p>La SARL de Marrakech exploite un nom qui appartient à une société étrangère, parfois celle d’un cousin MRE. Chaque trimestre, elle vire une somme « pour la marque », sans contrat, au taux lu sur une vieille facture. Le jour où l’on demande si une retenue était due, personne ne sait si l’on a payé un droit d’usage ou une prestation. La qualification commande pourtant le prélèvement.</p>
<h2 id="qualifier">Qualifier avant de virer</h2>
<p>Payer pour utiliser un nom, un signe, un procédé, un savoir-faire tenu secret : ce n’est pas le même contrat que payer une étude livrée, une formation tenue une semaine, ou une direction réellement exercée. La première famille de contrats est celle dont on parle ici. Le second se traite comme un service. Les coller sous le mot « honoraire » pour éviter une retenue est le genre de raccourci qui ne tient pas à la lecture du contrat, surtout s’il n’y a pas de contrat.</p>
<p>Une retenue, quand elle est due, se fait au moment du paiement. Le taux interne se relit l’année du virement. Une <a href="/fr/guides/conventions-fiscales-maroc/">convention</a> peut le plafonner. Elle ne le met pas à zéro par la seule nationalité du bénéficiaire. On garde la preuve du plafond : certificat, résidence, texte. Un relevé bancaire ne suffit pas.</p>
<h2 id="famille-marque">Le cas de la famille</h2>
<p>Si celui qui reçoit est une société liée, le prix lui-même doit pouvoir se comparer à ce qu’un tiers aurait demandé. C’est la question des <a href="/fr/guides/prix-de-transfert-au-maroc/">factures entre sociétés liées</a>, en plus de la retenue. Si la somme est en réalité une distribution déguisée, on est sur une autre page, celle des <a href="/fr/guides/retenue-a-la-source-sur-dividendes-au-maroc/">distributions</a>. Qualifier honnêtement évite d’appliquer trois régimes à la fois, ou aucun.</p>
<p>Le <a href="/fr/conseil-fiscal/">conseil fiscal</a> relit le contrat et le flux. Il ne « choisit » pas la case la moins taxée après coup.</p>
<h2 id="questions-redevance">Questions avant le virement</h2>
${faqBlock(redevanceFaq)}
${cabinet('Envoyez le contrat, ou dites qu’il n’y en a pas, et le pays de celui qui reçoit. Le cabinet qualifie le flux. Il ne fixe pas le taux de l’année à la place du texte.')}`,
    redevanceFaq
  ),

  'associations-fiscalite-is': page(
    'Une association qui vend n’est pas hors impôt par principe',
    'Association qui vend | Felexia Conseils',
    'Objet statutaire, subvention et activité ouverte au public : ce qu’une association de Marrakech sépare avant de croire à une dispense.',
    `<p>L’association a un bel objet, déposé dans les règles. Elle tient aussi un petit café, « pour financer les ateliers », et vend des objets aux visiteurs. Le trésorier pense que le dépôt des statuts suffit à écarter l’impôt. Le dépôt organise l’existence de l’association. Il ne qualifie pas chaque dirham encaissé.</p>
<h2 id="faits-asso">L’objet, puis les faits de la saison</h2>
<p>Une activité qui colle à l’objet, gérée sans but de gain, n’est pas traitée comme un commerce. Une activité ouverte au public, avec des prix, une clientèle et une organisation qui pourrait être celle d’un fonds, peut entrer dans l’impôt des sociétés pour cette partie-là, et parfois dans la taxe sur les ventes. On sépare les deux. On ne noie pas le café dans la ligne « dons et ateliers ». Les <a href="/fr/guides/regime-fiscal-des-cooperatives/">coopératives</a> ont un autre régime. Une association n’y bascule pas en changeant un mot sur l’enseigne.</p>
<p>La subvention qui finance l’objet n’est pas, par principe, une recette commerciale. Un prix payé par un visiteur n’est pas une subvention. Les ranger ensemble fausse le débat avec l’administration, dans un sens ou dans l’autre.</p>
<h2 id="pieces-asso">Les pièces, avant le courrier</h2>
<ul>
<li>Les statuts, le récépissé, et ce que l’association fait vraiment chaque semaine.</li>
<li>Un suivi qui sépare subventions, cotisations, et ventes.</li>
<li>Les factures, si une activité entre dans le champ de la <a href="/fr/guides/tva-au-maroc/">taxe</a>.</li>
<li>Les déclarations, dès qu’une activité est imposable. L’absence de bénéfice comptable ne dispense pas de dire ce qui a été fait.</li>
</ul>
<p>Le jour où l’activité commerciale devient l’essentiel, la question n’est plus seulement fiscale : c’est peut-être une société qu’il faudrait assumer. Le <a href="/fr/guides/creation-entreprise-maroc/">cadre d’une création</a> est alors plus honnête qu’une enseigne associative qui cache un riad ou une boutique.</p>
<h2 id="questions-asso">Questions de trésorier</h2>
${faqBlock(associationFaq)}
${cabinet('Décrivez l’objet et ce qui est encaissé à part. Le cabinet dit ce qui se sépare. Il ne dépose pas les statuts à votre place et ne promet pas une dispense.')}`,
    associationFaq
  )
};
