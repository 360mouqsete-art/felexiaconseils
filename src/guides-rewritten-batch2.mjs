// Second batch. Rates are stated only when the site already records them
// from the tax administration, or when the Labour Code states a duration.
const phone = 'Téléphone/WhatsApp : 06 61 40 03 52';

function page(title, seoTitle, description, html, faq) {
  return {title, seoTitle, excerpt: description, metaTitle: title, metaDescription: description, html, faq};
}

const cabinet = extra => `<h2 id="cabinet">Ce que le cabinet prépare</h2><p>${extra} Felexia Conseils est un cabinet privé à Marrakech, expérience depuis 2013. Il range le dossier et les questions. Il ne signe pas à la place du gérant, il ne dépose pas à la place de l’administration, et il ne fixe pas un impôt à la place du texte. ${phone}</p><p><a href="/fr/contact/">Écrire au cabinet</a> avec l’activité, la forme envisagée et les pièces déjà réunies.</p>`;

export const rewrittenBatch2 = {
  'periode-essai-maroc': page(
    'La période d’essai à Marrakech : trois horloges, pas une seule',
    'Période d’essai au Maroc | Felexia Conseils',
    'Cadre, employé, ouvrier, ou saisonnier en CDD : la durée maximale n’est pas la même. Ce qu’un employeur à Marrakech écrit dans le contrat, et le préavis après une semaine.',
    `<p>Un riad embauche en mars une responsable d’accueil, un plongeur et, pour un festival de six semaines, deux extras. Le gérant voudrait « trois mois d’essai pour tout le monde, renouvelables ». Le Code du travail ne donne pas une seule durée. Il en donne selon le contrat et selon la catégorie. Cette page sert à écrire la clause avant le premier jour, pas à rattraper une rupture déjà faite.</p>
<h2 id="cdi">Le CDI : la durée maximale dépend du poste</h2>
<p>L’article 14 fixe la période d’essai du contrat à durée indéterminée à trois mois pour les cadres et assimilés, un mois et demi pour les employés, et quinze jours pour les ouvriers. Elle peut être renouvelée une seule fois. Un contrat, une convention ou le règlement intérieur peut prévoir plus court. Il ne peut pas prévoir plus long que ces plafonds.</p>
<p>La responsable d’accueil, si elle est cadre, peut donc être en essai trois mois, puis trois mois encore si le renouvellement est prévu et notifié dans le temps. Le plongeur, ouvrier, est sur une horloge de quinze jours, renouvelable une fois. Leur coller la même clause est déjà une erreur, avant même le premier service.</p>
<h2 id="cdd">Le CDD : on compte autrement</h2>
<p>Pour un contrat à durée déterminée, l’article 14 ne reprend pas les trois mois. La période d’essai ne peut pas dépasser une journée par semaine de travail, dans la limite de deux semaines, quand le contrat dure moins de six mois. Elle ne peut pas dépasser un mois quand le contrat dure plus de six mois. Les extras du festival, sur six semaines, ne sont pas en essai « comme un cadre ».</p>
<h2 id="rupture">Rompre pendant l’essai n’est pas libre le huitième jour</h2>
<p>L’article 13 permet à chaque partie de rompre pendant l’essai, sans préavis ni indemnité, au début. Après au moins une semaine de travail, si la rupture n’est pas motivée par une faute grave du salarié, un délai s’impose : deux jours quand la personne est payée à la journée, à la semaine ou à la quinzaine, huit jours quand elle est payée au mois. Passé l’essai, un licenciement sans faute grave ouvre un préavis d’au moins huit jours, distinct de l’<a href="/fr/guides/indemnite-de-licenciement-au-maroc/">indemnité d’ancienneté</a>, qui, elle, suppose six mois dans l’entreprise.</p>
<p>Une faute grave ne se décrète pas dans un message pour éviter les huit jours. Elle suit la qualification et la procédure que le code décrit. Un essai non écrit dans le contrat ne se invente pas le jour du départ : sans clause, on n’a pas la durée de l’article 14 à invoquer après coup.</p>
<h2 id="ecrire">Ce qu’on écrit le jour de l’embauche</h2>
<ul>
<li>La catégorie réelle du poste, pas le titre flatteur sur la carte.</li>
<li>La durée, dans le plafond de l’article 14, et si un renouvellement est prévu.</li>
<li>Le rythme de paie, parce qu’il commande le délai de rupture après une semaine.</li>
<li>Deux exemplaires signés, comme l’article 15 le demande pour un contrat écrit.</li>
</ul>
<p>Le <a href="/fr/guides/reglement-interieur-entreprise-maroc/">règlement intérieur</a> peut raccourcir l’essai au bénéfice du salarié. Il ne sert pas à l’allonger.</p>
<h2 id="questions">Questions d’employeurs</h2>
<details><summary>Peut-on renouveler deux fois si le salarié est d’accord ?</summary><p>Non. L’article 14 dit une seule fois. Un second renouvellement, même signé, ne rallonge pas l’essai au-delà de ce que le code permet. Au-delà, la personne est en contrat ferme.</p></details>
<details><summary>Un MRE qui embauche depuis l’étranger peut-il fixer l’essai par message ?</summary><p>La clause doit être dans le contrat, pas dans une conversation. Le cabinet peut préparer le texte à distance. La signature reste celle de l’employeur et du salarié, sur le document.</p></details>
<details><summary>L’essai compte-t-il pour l’ancienneté si l’on garde la personne ?</summary><p>Oui, le temps travaillé ne s’efface pas parce qu’il a commencé par un essai. L’indemnité de licenciement, elle, n’est due qu’après six mois, et seulement dans les cas de l’article 52.</p></details>
<details><summary>Le cabinet rédige-t-il la rupture ?</summary><p>Il peut relire la clause et le calendrier. Il ne décide pas qu’il y a faute grave, et il ne remet pas la lettre à la place de l’employeur.</p></details>
${cabinet('Dites le poste, le type de contrat et la date de début. Le cabinet cale la clause sur l’article 14 avant l’embauche.')}`,
    [
      {question: 'Peut-on renouveler deux fois si le salarié est d’accord ?', answer: 'Non. L’article 14 dit une seule fois. Un second renouvellement, même signé, ne rallonge pas l’essai au-delà de ce que le code permet. Au-delà, la personne est en contrat ferme.'},
      {question: 'Un MRE qui embauche depuis l’étranger peut-il fixer l’essai par message ?', answer: 'La clause doit être dans le contrat, pas dans une conversation. Le cabinet peut préparer le texte à distance. La signature reste celle de l’employeur et du salarié, sur le document.'},
      {question: 'L’essai compte-t-il pour l’ancienneté si l’on garde la personne ?', answer: 'Oui, le temps travaillé ne s’efface pas parce qu’il a commencé par un essai. L’indemnité de licenciement, elle, n’est due qu’après six mois, et seulement dans les cas de l’article 52.'},
      {question: 'Le cabinet rédige-t-il la rupture ?', answer: 'Il peut relire la clause et le calendrier. Il ne décide pas qu’il y a faute grave, et il ne remet pas la lettre à la place de l’employeur.'}
    ]
  ),

  'tva-sur-les-operations-immobilieres-au-maroc': page(
    'Trois opérations immobilières à Marrakech qui ne suivent pas la même TVA',
    'TVA et opérations immobilières | Felexia Conseils',
    'Vendre un appartement neuf, louer un bureau vide, ou louer un riad à la nuit : la question fiscale n’est pas la même. Aucun taux n’est recopié ici.',
    `<p>Un promoteur à Marrakech vend des appartements encore en chantier. À deux rues de là, une SCI loue un plateau de bureau vide pour trois ans. Le même quartier a un riad qui loue à la nuit. Les trois parlent d’« immobilier ». La TVA ne les range pas ensemble. Avant tout pourcentage, on dit quelle opération est faite, par qui, et où le client en jouit.</p>
<h2 id="vente">La vente d’un immeuble n’est pas la location</h2>
<p>Vendre un bien que l’on a construit ou fait construire pour le revendre est une opération de l’activité, pas la revente occasionnelle d’un logement familial. Le promoteur facture dans le champ de la taxe, selon la nature que le Code général des impôts donne à cette livraison. Le particulier qui vend l’appartement où il a vécu ne se déclare pas promoteur pour autant. On qualifie la personne et l’habitude, pas seulement l’acte notarié.</p>
<p>Le taux applicable est celui que la Direction générale des impôts publie pour cette nature d’opération, au moment de la vente. Il n’est pas figé sur cette page. Une ancienne facture de chantier n’est pas une source.</p>
<h2 id="nu">Le bureau vide et le logement nu</h2>
<p>Louer un local nu, sans service hôtelier, pose une autre question : l’opération est-elle dans le champ, exonérée, ou taxable seulement si l’on a opté. Un bail d’habitation vide et un bail commercial ne se traitent pas par habitude de quartier. Le bail dit la destination. La déclaration suit le bail, pas l’estimation de l’agent.</p>
<p>La <a href="/fr/guides/domiciliation-marrakech/">domiciliation</a> d’une société n’est pas non plus une location immobilière taxable « comme un loyer de bureaux ». C’est un contrat de mise à disposition d’adresse, avec son propre cadre. On ne met pas la TVA du loyer commercial sur une facture de domiciliation sans avoir qualifié le contrat.</p>
<h2 id="nuit">La nuit de riad est un service, pas un mètre carré</h2>
<p>Le voyageur dort à Marrakech. Le service est utilisé au Maroc, comme la page sur la <a href="/fr/guides/territorialite-de-la-tva-ce-quil-faut-retenir/">territorialité</a> le pose pour l’hébergement. Le fait que le paiement vienne de l’étranger ne transforme pas la nuit en exportation. Ce n’est pas non plus la vente d’un mur. Mélanger la facture de la nuit et la facture d’un appartement vendu dans le même groupe familial est le raccourci que le contrôle reprend.</p>
<h2 id="ordre">L’ordre des questions</h2>
<ul>
<li>Qui vend ou qui loue : particulier, société qui construit, exploitant d’hébergement.</li>
<li>Quoi : murs livrés, local nu, ou nuitée avec services.</li>
<li>Le code place-t-il l’opération dans le champ, en exonération, ou sous option.</li>
<li>Ensuite seulement, le taux du moment, et le jour où la taxe est due, souvent l’encaissement sauf option pour les débits.</li>
</ul>
<h2 id="questions">Questions de porteurs de projet</h2>
<details><summary>Je rénove une maison de famille pour la vendre. Suis-je promoteur ?</summary><p>Pas par le seul fait de vendre. On regarde si l’opération est habituelle et si vous avez construit ou fait construire pour revendre. Un dossier isolé se lit avec les actes, pas avec le mot « projet ».</p></details>
<details><summary>Le notaire a encaissé. Qui déclare la taxe ?</summary><p>L’encaissement par un tiers ne choisit pas le redevable. On part du contrat : qui est le vendeur ou le bailleur assujetti. Le cabinet ne se substitue pas au notaire.</p></details>
<details><summary>Un MRE peut-il acheter via une SARL pour « récupérer la TVA » ?</summary><p>La déduction suppose une opération taxable en aval et des factures au nom de la société. Acheter un logement pour l’habiter ne crée pas ce droit. On qualifie l’usage avant de promettre une récupération.</p></details>
<details><summary>Le cabinet choisit-il le taux du chantier ?</summary><p>Non. Il qualifie l’opération. Le pourcentage se lit dans le texte en vigueur, pas dans un devis de l’an passé.</p></details>
${cabinet('Décrivez une opération réelle : vente, bail nu, ou nuitée. Le cabinet dit quelle question fiscale vient en premier. Il ne promet pas un taux.')}`,
    [
      {question: 'Je rénove une maison de famille pour la vendre. Suis-je promoteur ?', answer: 'Pas par le seul fait de vendre. On regarde si l’opération est habituelle et si vous avez construit ou fait construire pour revendre. Un dossier isolé se lit avec les actes, pas avec le mot « projet ».'},
      {question: 'Le notaire a encaissé. Qui déclare la taxe ?', answer: 'L’encaissement par un tiers ne choisit pas le redevable. On part du contrat : qui est le vendeur ou le bailleur assujetti. Le cabinet ne se substitue pas au notaire.'},
      {question: 'Un MRE peut-il acheter via une SARL pour « récupérer la TVA » ?', answer: 'La déduction suppose une opération taxable en aval et des factures au nom de la société. Acheter un logement pour l’habiter ne crée pas ce droit. On qualifie l’usage avant de promettre une récupération.'},
      {question: 'Le cabinet choisit-il le taux du chantier ?', answer: 'Non. Il qualifie l’opération. Le pourcentage se lit dans le texte en vigueur, pas dans un devis de l’an passé.'}
    ]
  ),

  'societe-par-actions-simplifiee-s-a-s': page(
    'La SAS au Maroc : la demander pour une raison, pas pour un mot',
    'SAS au Maroc : quand la choisir | Felexia Conseils',
    'Un associé en France cite la SAS. Au Maroc, le choix se fait contre la SARL et la SARL AU : gouvernance, cession, et ce que les statuts doivent verrouiller. Aucun capital minimal n’est inventé ici.',
    `<p>Un fondateur à Marrakech veut une société par actions simplifiée parce qu’un associé, habitué à une autre loi, a dit que « c’est plus souple ». La souplesse n’est utile que si l’on sait ce que l’on veut décider sans revenir chez le notaire à chaque désaccord : qui dirige, comment on cède, qui entre au capital. Si le projet est une personne seule ou une petite équipe qui veut des parts sociales et un gérant, la <a href="/fr/guides/choisir-sarl-ou-sarl-au/">SARL ou la SARL AU</a> reste souvent le cadre le plus lisible. La SAS n’est pas une étape obligatoire.</p>
<h2 id="decision">La question qui précède la forme</h2>
<p>On écrit d’abord trois lignes : qui apporte quoi, qui peut engager la société, et ce qui se passe si l’un veut sortir dans deux ans. Si ces trois lignes tiennent dans des statuts de SARL, on ne change pas de forme pour le plaisir du sigle. Si elles demandent une présidence distincte de l’actionnariat, des cessions plus libres, ou l’entrée prévue d’un investisseur, la SAS devient un candidat. Le <a href="/fr/creation-entreprise/">cadrage de la création</a> sert à cela, avant le certificat de nom.</p>
<p>Le capital minimal, les organes obligatoires et les mentions exactes se lisent dans la loi sur les sociétés par actions telle qu’elle est en vigueur. Cette page ne publie pas un montant : un chiffre appris une fois devient faux dès que le texte bouge, et un montant faux dans des statuts bloque le dépôt.</p>
<h2 id="statuts">Ce que les statuts doivent verrouiller</h2>
<ul>
<li>Qui est président, ou l’organe qui dirige, et quels actes il peut faire seul.</li>
<li>Comment les actions se cèdent, et si les autres peuvent les racheter d’abord.</li>
<li>Comment on décide quand les associés ne sont pas d’accord, y compris si l’un vit à l’étranger.</li>
<li>L’objet réel à Marrakech ou ailleurs au Maroc, pas une liste copiée sur une société d’un autre pays.</li>
</ul>
<p>Un pacte entre associés peut compléter les statuts. Il ne les contredit pas devant le registre. On range les deux ensemble.</p>
<h2 id="parcours">Le parcours reste marocain</h2>
<p>La forme ne dispense pas du nom disponible, du siège justifié, des statuts signés, ni de l’immatriculation. Le siège peut être à Marrakech, y compris par une <a href="/fr/domiciliation/">domiciliation</a> quand l’activité le permet. L’adresse du cabinet n’est pas le siège tant qu’un contrat ne le dit pas. Un associé non résident peut préparer le dossier à distance. La banque et certains actes peuvent encore demander une présence. Le guide pour <a href="/fr/guides/mre-etranger/">créer depuis l’étranger</a> pose ce cadre. La SAS ne le raccourcit pas.</p>
<h2 id="questions">Questions avant de choisir</h2>
<details><summary>Une seule personne peut-elle créer une SAS ?</summary><p>La réponse se lit dans le texte en vigueur, pas dans l’habitude française. Si le projet est vraiment celui d’une personne seule avec une gérance simple, la SARL à associé unique est le premier cadre à écarter ou à retenir, sur la page qui compare les deux SARL.</p></details>
<details><summary>La SAS évite-t-elle l’impôt sur les sociétés ?</summary><p>Non. Une société de capitaux relève en principe de l’impôt sur les sociétés. La forme ne choisit pas un régime plus doux. Le calcul de l’impôt se fait sur le résultat fiscal, pas sur le sigle.</p></details>
<details><summary>Peut-on transformer une SARL en SAS plus tard ?</summary><p>Oui, c’est une transformation, avec ses décisions, ses statuts nouveaux et ses formalités. Ce n’est pas une correction de virgule. On ne crée pas « en SAS pour voir » si la SARL suffit aujourd’hui.</p></details>
<details><summary>Le cabinet rédige-t-il les statuts seuls ?</summary><p>Il les prépare avec vous à partir des trois décisions. Il ne les dépose pas à la place du registre, et il n’invente pas un capital.</p></details>
${cabinet('Dites qui entre au capital et comment vous voulez décider. Le cabinet dit si la SAS apporte quelque chose que la SARL n’apporte pas.')}`,
    [
      {question: 'Une seule personne peut-elle créer une SAS ?', answer: 'La réponse se lit dans le texte en vigueur, pas dans l’habitude française. Si le projet est vraiment celui d’une personne seule avec une gérance simple, la SARL à associé unique est le premier cadre à écarter ou à retenir, sur la page qui compare les deux SARL.'},
      {question: 'La SAS évite-t-elle l’impôt sur les sociétés ?', answer: 'Non. Une société de capitaux relève en principe de l’impôt sur les sociétés. La forme ne choisit pas un régime plus doux. Le calcul de l’impôt se fait sur le résultat fiscal, pas sur le sigle.'},
      {question: 'Peut-on transformer une SARL en SAS plus tard ?', answer: 'Oui, c’est une transformation, avec ses décisions, ses statuts nouveaux et ses formalités. Ce n’est pas une correction de virgule. On ne crée pas « en SAS pour voir » si la SARL suffit aujourd’hui.'},
      {question: 'Le cabinet rédige-t-il les statuts seuls ?', answer: 'Il les prépare avec vous à partir des trois décisions. Il ne les dépose pas à la place du registre, et il n’invente pas un capital.'}
    ]
  ),

  'tva-services-numeriques-maroc': page(
    'Logiciel, réservation, publicité : qui déclare la TVA au Maroc',
    'TVA des services numériques | Felexia Conseils',
    'Un riad qui paie une plateforme étrangère, une agence qui vend un site à Casablanca, un abonnement utilisé à Marrakech. Trois factures, trois questions, aucun taux recopié.',
    `<p>Le mot « numérique » ne dit pas si la taxe marocaine est due, ni qui la déclare. On prend trois factures qu’un exploitant à Marrakech a vraiment sur sa table. Le pourcentage vient après. Il est celui du texte en vigueur pour la nature retenue. Il n’est pas imprimé ici.</p>
<h2 id="plateforme">Le riad paie une plateforme qui n’a pas d’établissement au Maroc</h2>
<p>Les nuitées sont vendues à Marrakech. Une partie du prix transite par un outil dont la société est ailleurs. Deux opérations se superposent : l’hébergement, utilisé au Maroc, et la commission ou l’abonnement de l’outil. L’hébergement ne devient pas étranger parce que l’outil l’est. La commission, si c’est un service fourni à distance par une personne non résidente sans établissement au Maroc à un client établi ici, entre dans la question que l’article 88 du Code général des impôts pose pour ces services. Selon le cas, c’est le client marocain qui doit constater la taxe, et non attendre que l’étranger l’ajoute sur sa facture.</p>
<p>On ne « laisse la plateforme gérer ». On lit ce que le contrat appelle : commission, abonnement, ou simple mise en relation. Le relevé mensuel n’est pas une facture marocaine.</p>
<h2 id="site">L’agence vend un site à une société de Casablanca</h2>
<p>Le travail peut être fait à Gueliz et livré en ligne. Le client utilise le site pour son activité au Maroc. C’est une prestation de services ordinaire, avec le régime d’exigibilité de l’article 95 : encaissement, sauf option déclarée pour les débits. La page sur les <a href="/fr/guides/tva-sur-les-prestations-de-service/">prestations de services</a> suit le jour du paiement. Le fait d’envoyer les fichiers par messagerie ne crée pas un régime spécial.</p>
<h2 id="export">Le même site est vendu à un client qui l’exploite hors du Maroc</h2>
<p>Là, on reprend la <a href="/fr/guides/territorialite-de-la-tva-ce-quil-faut-retenir/">territorialité</a> : où le service est utilisé. Un client dont le siège et l’usage sont hors du Maroc n’est pas le même cas que la société de Casablanca. Un associé qui vit à l’étranger et commande le site pour sa SARL marocaine n’est pas non plus « un export ». On nomme le bénéficiaire et le lieu d’usage avant de barrer la taxe.</p>
<h2 id="pieces">Les pièces à garder</h2>
<ul>
<li>Le contrat de la plateforme, pas seulement le prélèvement bancaire.</li>
<li>La facture au nom de la société marocaine, avec l’objet réel.</li>
<li>La preuve de qui utilise le service, si l’on soutient qu’il est hors du Maroc.</li>
</ul>
<h2 id="questions">Questions concrètes</h2>
<details><summary>La retenue sur la facture étrangère remplace-t-elle la TVA ?</summary><p>Non. Une retenue sur un paiement vers l’étranger et la TVA sont deux mécanismes. L’un ne solde pas l’autre. On les écrit sur deux lignes du dossier.</p></details>
<details><summary>Je suis auto-entrepreneur et je vends des maquettes en ligne. Même régime ?</summary><p>Non. L’auto-entrepreneur a son propre cadre. On ne lui colle pas la facture de TVA d’une SARL sans avoir vérifié qu’il y est assujetti. Le portail du statut dit les activités admises.</p></details>
<details><summary>Le cabinet peut-il déclarer à la place de la plateforme ?</summary><p>Non. Il peut dire, sur votre contrat, si la société marocaine doit constater la taxe. Il ne négocie pas avec l’éditeur.</p></details>
<details><summary>Faut-il un taux unique pour tout ce qui est « digital » ?</summary><p>Non. L’hébergement d’une nuit, une commission et un site livré ne partagent pas un pourcentage par nature d’écran. Chaque opération se qualifie.</p></details>
${cabinet('Apportez une facture de plateforme et une facture client. Le cabinet sépare les opérations. Il ne choisit pas un pourcentage de mémoire.')}`,
    [
      {question: 'La retenue sur la facture étrangère remplace-t-elle la TVA ?', answer: 'Non. Une retenue sur un paiement vers l’étranger et la TVA sont deux mécanismes. L’un ne solde pas l’autre. On les écrit sur deux lignes du dossier.'},
      {question: 'Je suis auto-entrepreneur et je vends des maquettes en ligne. Même régime ?', answer: 'Non. L’auto-entrepreneur a son propre cadre. On ne lui colle pas la facture de TVA d’une SARL sans avoir vérifié qu’il y est assujetti. Le portail du statut dit les activités admises.'},
      {question: 'Le cabinet peut-il déclarer à la place de la plateforme ?', answer: 'Non. Il peut dire, sur votre contrat, si la société marocaine doit constater la taxe. Il ne négocie pas avec l’éditeur.'},
      {question: 'Faut-il un taux unique pour tout ce qui est « digital » ?', answer: 'Non. L’hébergement d’une nuit, une commission et un site livré ne partagent pas un pourcentage par nature d’écran. Chaque opération se qualifie.'}
    ]
  ),

  'investissement-au-maroc': page(
    'Investir au Maroc : l’ordre des décisions, vu de Marrakech',
    'Investir au Maroc | Felexia Conseils',
    'MRE ou société étrangère : choisir la forme, le siège, la banque et le statut de change avant de parler d’avantages. Aucun taux d’incitation n’est annoncé ici.',
    `<p>Deux dossiers arrivent souvent ensemble. Une personne qui vit à Lyon veut une petite société à Marrakech pour une activité réelle. Une société déjà constituée ailleurs veut « une présence » sans savoir si elle veut une filiale ou un simple prolongement. Les textes d’incitation, les zones et les taux préférentiels ne se choisissent pas en premier. Ils s’appliquent, quand ils existent, à une opération déjà qualifiée. Cette page ne publie aucun pourcentage : ces dispositifs bougent, et un taux cité de mémoire oriente mal le projet.</p>
<h2 id="forme">La forme avant l’avantage</h2>
<p>Une activité exercée en personne peut rester celle d’un auto-entrepreneur, si le statut et l’activité le permettent. Dès qu’il y a des associés, un local, du personnel ou un besoin de séparer le patrimoine, on regarde la <a href="/fr/guides/creer-une-sarl-maroc/">SARL</a> ou la SARL à associé unique. Une société étrangère qui veut une personne morale marocaine crée une filiale. Un bureau qui n’est pas une personne morale distincte est une autre voie, plus étroite, et ce n’est pas « la même chose en plus simple ». Le <a href="/fr/guides/mre-etranger/">guide pour créer depuis l’étranger</a> détaille les signatures et les pièces. La page <a href="/fr/investir-au-maroc/">Investir au Maroc</a> est le cadrage commercial du cabinet.</p>
<h2 id="siege">Le siège et la banque ne sont pas des détails</h2>
<p>Toute société a un siège justifié : bail, local, ou <a href="/fr/guides/domiciliation-marrakech/">domiciliation à Marrakech</a> quand l’activité s’en contente. L’adresse du cabinet ne devient ce siège que par un contrat. La banque professionnelle se prépare à part. Un <a href="/fr/guides/compte-bancaire-mre/">compte pour un porteur de projet non résident</a> ne s’ouvre pas le jour où les statuts sont signés, et la banque peut demander une présence que le cabinet ne peut pas annuler.</p>
<h2 id="changes">L’argent qui entre et l’argent qui ressort</h2>
<p>Apporter un capital depuis l’étranger et, plus tard, vouloir reverser un bénéfice ne suivent pas le même geste. L’Office des changes distingue les statuts des personnes et les natures de flux. Un virement « pour démarrer » sans pièce sur l’apport complique le jour où l’on demande un transfert en sens inverse. On garde la trace de l’entrée : qui a payé, pour quelle société, au titre de quoi. Le cabinet ne garantit pas un rapatriement. Il prépare le dossier que l’organisme demandera.</p>
<h2 id="ordre">Un ordre tenable</h2>
<ul>
<li>L’activité réelle, à Marrakech ou dans une autre ville.</li>
<li>La forme, et les personnes qui signent.</li>
<li>Le siège et le nom.</li>
<li>La banque et la trace des apports.</li>
<li>Ensuite seulement, les dispositifs sectoriels, s’ils visent cette activité et si le texte du moment les ouvre encore.</li>
</ul>
<h2 id="questions">Questions d’investisseurs</h2>
<details><summary>Habiter à l’étranger empêche-t-il d’être associé ?</summary><p>Non. La loi marocaine ne demande pas de vivre à Marrakech pour détenir des parts. Elle demande des pièces, des signatures, et parfois une présence pour la banque ou un acte précis.</p></details>
<details><summary>Peut-on créer sans se déplacer ?</summary><p>Une partie du dossier se prépare à distance. Ce n’est pas une promesse que personne ne voyagera. On le dit avant l’engagement, pas après.</p></details>
<details><summary>Une société française peut-elle être l’associé unique ?</summary><p>Oui, le projet devient celui d’une filiale : pièces de la société mère, chaîne de signature, et décisions prises comme une société et non comme une personne. Ce n’est pas le dossier d’un particulier.</p></details>
<details><summary>Le cabinet obtient-il un agrément d’investissement ?</summary><p>Non. Il prépare le projet et les pièces. L’administration ou l’organisme compétent décide. Aucun délai n’est annoncé.</p></details>
${cabinet('Dites d’où vient l’argent, qui sera associé, et ce que la société fera à Marrakech. Le cabinet ordonne les décisions. Il n’annonce pas un avantage fiscal.')}`,
    [
      {question: 'Habiter à l’étranger empêche-t-il d’être associé ?', answer: 'Non. La loi marocaine ne demande pas de vivre à Marrakech pour détenir des parts. Elle demande des pièces, des signatures, et parfois une présence pour la banque ou un acte précis.'},
      {question: 'Peut-on créer sans se déplacer ?', answer: 'Une partie du dossier se prépare à distance. Ce n’est pas une promesse que personne ne voyagera. On le dit avant l’engagement, pas après.'},
      {question: 'Une société française peut-elle être l’associé unique ?', answer: 'Oui, le projet devient celui d’une filiale : pièces de la société mère, chaîne de signature, et décisions prises comme une société et non comme une personne. Ce n’est pas le dossier d’un particulier.'},
      {question: 'Le cabinet obtient-il un agrément d’investissement ?', answer: 'Non. Il prépare le projet et les pièces. L’administration ou l’organisme compétent décide. Aucun délai n’est annoncé.'}
    ]
  ),

  'fait-generateur-exigibilite-tva-maroc': page(
    'Quel jour la TVA devient-elle due : devis, livraison ou encaissement',
    'Exigibilité de la TVA au Maroc | Felexia Conseils',
    'Quatre dates sur le mur d’un atelier à Marrakech. L’article 95 suit l’encaissement, sauf option pour les débits ou cas de compensation. Aucun calendrier de déclaration n’est recopié ici.',
    `<p>Dans un atelier de menuiserie à Sidi Ghanem, quatre dates se croisent : le jour du devis signé, le jour où les pièces quittent l’atelier, le jour de la facture, le jour où le client paie. Le gérant déclare « le mois de la facture » parce que c’est la date qu’il voit. L’article 95 du Code général des impôts pose un autre principe : le fait générateur est l’encaissement, total ou partiel, du prix des marchandises, des travaux ou des services. La facture n’est le bon jour que si l’on a valablement opté pour les débits.</p>
<h2 id="acompte">L’acompte ne porte que sur ce qui est encaissé</h2>
<p>Un client verse 30&nbsp;% à la commande en janvier et le solde en avril, à la livraison. La taxe de janvier porte sur l’acompte encaissé, pas sur tout le devis. Celle d’avril porte sur le reste, quand il est payé. Déclarer 100&nbsp;% en janvier parce que le bon de commande est signé avance une taxe que l’on n’a pas encore collectée. L’oublier en avril la laisse dehors.</p>
<h2 id="option">L’option pour les débits est un acte, pas une habitude</h2>
<p>L’article 95 permet d’acquitter la taxe d’après les débits, c’est-à-dire à la facturation, si l’on le déclare avant le 1er janvier ou dans les trente jours du début d’activité. Passer aux débits en cours d’année, sans cette déclaration, ne change pas le régime : cela décale la déclaration. Ceux qui étaient aux encaissements et optent doivent, dans les conditions de l’article, joindre la liste des clients débiteurs et payer la taxe correspondante dans les trente jours.</p>
<p>On choisit une fois pour l’activité. On ne met pas les meubles aux encaissements et la pose aux débits dans la même société, sans option globale.</p>
<h2 id="compensation">Quand le client ne paie pas en argent</h2>
<p>Si le prix se règle par compensation ou par échange, ou s’il s’agit de livraisons que l’article 89 vise, le fait générateur se place à la livraison, à l’achèvement des travaux ou à l’exécution du service. Une compensation acceptée par écrit a aussi sa date. Troquer des portes contre un loyer de dépôt n’efface pas l’opération. On l’écrit.</p>
<h2 id="atelier">Ce que l’atelier range chaque mois</h2>
<ul>
<li>Les encaissements, pas seulement les factures émises.</li>
<li>Les acomptes, avec le devis auquel ils se rattachent.</li>
<li>La preuve de l’option, si l’on est aux débits.</li>
<li>Les échanges et compensations, même sans virement.</li>
</ul>
<p>Le jour limite pour envoyer la déclaration est celui du calendrier de l’administration pour votre rythme, mois ou trimestre. Il n’est pas recopié ici, parce qu’il se rouvre chaque période. La page des <a href="/fr/guides/tva-sur-les-prestations-de-service/">prestations de services</a> suit le même article pour un conseil. Ici, le cas est celui d’un bien qui sort de l’atelier.</p>
<h2 id="questions">Questions d’ateliers et de chantiers</h2>
<details><summary>Le chèque est au tiroir, pas encore remis en banque. La taxe est-elle due ?</summary><p>On suit l’encaissement tel que votre régime le constate déjà, de façon constante. On ne choisit pas le tiroir un mois et la banque le mois suivant pour repousser la taxe.</p></details>
<details><summary>Un avoir annule-t-il le mois de la facture d’origine ?</summary><p>L’avoir se prend en compte dans la période où il est émis et selon les règles du code. On ne raye pas l’ancienne déclaration à la main.</p></details>
<details><summary>Je facture un client à l’étranger. Le jour change-t-il ?</summary><p>Le jour de l’exigibilité et le lieu de l’opération sont deux questions. On qualifie d’abord si l’opération est réputée faite au Maroc. Ensuite on applique l’encaissement ou les débits.</p></details>
<details><summary>Le cabinet peut-il changer le régime en cours d’année ?</summary><p>Seulement dans les délais de l’article 95. Hors délai, il le dit. Il ne « corrige » un régime par une écriture interne.</p></details>
${cabinet('Dites si vous êtes payé avant ou après la facture, et si une option a déjà été déposée. Le cabinet cale le mois de la taxe. Il n’invente pas une date limite.')}`,
    [
      {question: 'Le chèque est au tiroir, pas encore remis en banque. La taxe est-elle due ?', answer: 'On suit l’encaissement tel que votre régime le constate déjà, de façon constante. On ne choisit pas le tiroir un mois et la banque le mois suivant pour repousser la taxe.'},
      {question: 'Un avoir annule-t-il le mois de la facture d’origine ?', answer: 'L’avoir se prend en compte dans la période où il est émis et selon les règles du code. On ne raye pas l’ancienne déclaration à la main.'},
      {question: 'Je facture un client à l’étranger. Le jour change-t-il ?', answer: 'Le jour de l’exigibilité et le lieu de l’opération sont deux questions. On qualifie d’abord si l’opération est réputée faite au Maroc. Ensuite on applique l’encaissement ou les débits.'},
      {question: 'Le cabinet peut-il changer le régime en cours d’année ?', answer: 'Seulement dans les délais de l’article 95. Hors délai, il le dit. Il ne « corrige » un régime par une écriture interne.'}
    ]
  ),

  'tva-agriculture-maroc': page(
    'Huile, récolte, accueil à la ferme : où commence la TVA agricole',
    'TVA et activité agricole | Felexia Conseils',
    'Une coopérative près de Marrakech qui vend le fruit, l’huile conditionnée, ou une visite. Le champ de la taxe se décide avant le taux, qui n’est pas publié ici.',
    `<p>Une coopérative de l’arrière-pays de Marrakech vend des fruits en vrac à un grossiste, des bouteilles d’huile à des épiceries, et, le week-end, une visite avec dégustation. Le gérant voudrait « le régime agricole » pour les trois. Le Code général des impôts ne donne pas un régime unique au mot agriculture. Il distingue ce qui reste une récolte peu transformée, ce qui devient un produit travaillé, et ce qui est un service rendu sur place. Le taux, s’il y en a un, se lit au moment de facturer. Il n’est pas figé sur cette page.</p>
<h2 id="recolte">La récolte n’est pas l’huile en bouteille</h2>
<p>Vendre le produit tel qu’il sort de la parcelle et vendre un produit trié, pressé, conditionné, étiqueté, ne sont pas la même opération. L’une peut être hors du champ ou exonérée dans les cas que le code énumère. L’autre peut entrer dans le champ parce que le travail ajouté en fait une activité commerciale ou industrielle. On ne transporte pas l’exonération de la récolte sur la bouteille. On décrit le process réel : qui presse, qui embouteille, qui facture.</p>
<h2 id="visite">La visite du samedi est un service à Marrakech</h2>
<p>Accueillir des groupes, faire déguster, louer une table, ce n’est plus la vente du fruit. C’est un service utilisé sur place. Il se traite comme une prestation, avec son propre sort fiscal, et non « en agriculture » parce que la table est sous un arganier. Si la coopérative est aussi un lieu d’hébergement, la nuit suit la logique de l’hébergement, pas celle du verger.</p>
<h2 id="forme">La forme juridique ne choisit pas l’exonération</h2>
<p>Une coopérative, un auto-entrepreneur et une SARL ne lisent pas le même statut social et le même impôt sur le résultat. Aucun des trois n’obtient une exonération de TVA par son seul papier de création. L’exonération, quand elle existe, est dans le code, pour des produits ou des personnes qu’il nomme. On l’invoque avec le texte, pas avec le mot « fellah » sur une facture.</p>
<p>Créer la structure, si l’activité dépasse la vente occasionnelle, se prépare avec la <a href="/fr/creation-entreprise/">page création</a>. Le choix entre rester en personne physique et passer en société se fait sur le volume, les associés et le patrimoine, pas sur une espérance de taxe.</p>
<h2 id="dossier">Ce qu’on apporte pour qualifier</h2>
<ul>
<li>Une facture de fruit en vrac et une facture de produit conditionné.</li>
<li>La description du process : pressage, mélange, marque.</li>
<li>S’il y a des visites, le prix et ce qu’il comprend.</li>
<li>Qui est le vendeur : coopérative, membre, ou société distincte.</li>
</ul>
<h2 id="questions">Questions de coopératives</h2>
<details><summary>Vendre au souk sans facture met-il l’opération hors taxe ?</summary><p>Non. L’absence de facture ne choisit pas le régime. Elle crée un autre problème, celui de la preuve. On qualifie d’abord l’opération, ensuite on facture comme le régime l’exige.</p></details>
<details><summary>Un MRE qui finance la coopérative depuis l’Europe change-t-il la TVA ?</summary><p>Non. L’origine de l’argent ne qualifie pas le produit. Elle pose, à part, la question de l’apport et des changes, pas celle du flacon.</p></details>
<details><summary>Peut-on appliquer un seul taux « agricole » à tout le catalogue ?</summary><p>Non. Fruit, produit travaillé et visite ne partagent pas un pourcentage par étiquette de terroir. Chaque ligne se qualifie. Le taux du moment se vérifie alors, ligne par ligne.</p></details>
<details><summary>Le cabinet obtient-il une exonération ?</summary><p>Non. Il dit si le texte que vous invoquez vise vraiment votre produit. L’administration apprécie la déclaration.</p></details>
${cabinet('Décrivez ce qui est vendu : fruit, produit travaillé, ou visite. Le cabinet sépare les lignes. Il n’annonce pas un taux agricole unique.')}`,
    [
      {question: 'Vendre au souk sans facture met-il l’opération hors taxe ?', answer: 'Non. L’absence de facture ne choisit pas le régime. Elle crée un autre problème, celui de la preuve. On qualifie d’abord l’opération, ensuite on facture comme le régime l’exige.'},
      {question: 'Un MRE qui finance la coopérative depuis l’Europe change-t-il la TVA ?', answer: 'Non. L’origine de l’argent ne qualifie pas le produit. Elle pose, à part, la question de l’apport et des changes, pas celle du flacon.'},
      {question: 'Peut-on appliquer un seul taux « agricole » à tout le catalogue ?', answer: 'Non. Fruit, produit travaillé et visite ne partagent pas un pourcentage par étiquette de terroir. Chaque ligne se qualifie. Le taux du moment se vérifie alors, ligne par ligne.'},
      {question: 'Le cabinet obtient-il une exonération ?', answer: 'Non. Il dit si le texte que vous invoquez vise vraiment votre produit. L’administration apprécie la déclaration.'}
    ]
  ),

  'quelle-fiscalite-des-hotels': page(
    'Un riad à Marrakech : quatre impôts qu’il ne faut pas mettre sur la même ligne',
    'Fiscalité d’un riad ou hôtel | Felexia Conseils',
    'La nuit, la taxe communale, l’impôt sur le résultat et les cotisations du personnel ne se calculent pas ensemble. Aucun barème de taxe de séjour n’est publié ici.',
    `<p>Un riad de six chambres à Marrakech n’a pas « une fiscalité hôtelière ». Il a plusieurs obligations qui se croisent dans la même caisse. Les additionner sur une seule ligne, ou copier le régime d’un grand hôtel, rate le dossier. On les sépare avant de parler de taux.</p>
<h2 id="nuit">La nuit est un service utilisé sur place</h2>
<p>Le client dort à Marrakech, qu’il ait réservé depuis ailleurs ou payé en devise. La taxe sur la nuit, quand l’exploitant y est assujetti, suit cette utilisation. Elle ne disparaît pas parce que l’argent arrive par une plateforme. La facture de la nuit et la commission de la plateforme sont deux opérations, comme la page sur les <a href="/fr/guides/tva-services-numeriques-maroc/">services numériques</a> le distingue. Le taux de la nuit est celui du texte en vigueur pour cette prestation. Il n’est pas recopié ici.</p>
<h2 id="sejour">La taxe collectée pour la commune n’est pas la TVA</h2>
<p>Beaucoup de villes demandent une taxe de séjour, due par le voyageur et collectée par l’exploitant. Son montant dépend de la commune et du classement. Marrakech ne se règle pas avec le barème d’une autre ville, ni avec un montant lu il y a plusieurs saisons. On demande le tarif en vigueur à la commune ou on le lit dans la délibération applicable, puis on l’ajoute à part sur la note, sans le mélanger à la TVA. Le cabinet ne publie pas un chiffre qui serait déjà périmé.</p>
<h2 id="resultat">L’impôt sur le résultat dépend de la forme</h2>
<p>Une personne qui exploite en son nom n’est pas imposée comme une SARL. La SARL relève de l’impôt sur les sociétés, calculé sur le résultat fiscal, pas sur les encaissements bruts du mois d’août. Passer en société pour « être plus sérieux » change l’impôt, la protection du patrimoine et les formalités. Ce choix se fait dans le <a href="/fr/creation-entreprise/">cadrage de création</a>, pas au milieu de la haute saison.</p>
<h2 id="personnel">Le personnel ouvre la CNSS, pas une ligne de TVA</h2>
<p>Dès qu’il y a des salariés, les cotisations et les déclarations sociales existent, à côté de l’impôt. L’<a href="/fr/guides/indemnite-perte-emploi-ipe-cnss-maroc-2026/">indemnité pour perte d’emploi</a> versée par la caisse n’est pas un coût que le riad « récupère » sur sa déclaration de taxe. On tient les bulletins, les déclarations, et le contrat. La <a href="/fr/guides/periode-essai-maroc/">période d’essai</a> des femmes et hommes de chambre n’est pas celle d’un directeur.</p>
<h2 id="questions">Questions d’exploitants</h2>
<details><summary>Un riad non classé échappe-t-il à la taxe de séjour ?</summary><p>Pas par principe. Le texte local dit qui est visé. On le lit pour Marrakech, pour la catégorie réelle, avant de décider de ne rien collecter.</p></details>
<details><summary>Les commissions des plateformes se déduisent-elles toutes seules ?</summary><p>Une charge n’est déductible que si elle est réelle, justifiée, et dans les conditions du code. Un prélèvement sans pièce ne suffit pas. On garde le relevé et le contrat.</p></details>
<details><summary>Faut-il une société pour six chambres ?</summary><p>Non, pas automatiquement. La société sépare le patrimoine et change l’impôt. Elle se choisit si le projet, les associés ou le risque le demandent. Le cabinet le dit après avoir vu l’activité, pas avant.</p></details>
<details><summary>Le cabinet paie-t-il la taxe de séjour à la commune ?</summary><p>Non. Il aide à la distinguer de la TVA et à la suivre. Le versement à la commune reste celui de l’exploitant.</p></details>
${cabinet('Dites le nombre de chambres, la forme actuelle et si vous avez du personnel. Le cabinet sépare les quatre lignes. Il n’annonce pas un forfait hôtelier.')}`,
    [
      {question: 'Un riad non classé échappe-t-il à la taxe de séjour ?', answer: 'Pas par principe. Le texte local dit qui est visé. On le lit pour Marrakech, pour la catégorie réelle, avant de décider de ne rien collecter.'},
      {question: 'Les commissions des plateformes se déduisent-elles toutes seules ?', answer: 'Une charge n’est déductible que si elle est réelle, justifiée, et dans les conditions du code. Un prélèvement sans pièce ne suffit pas. On garde le relevé et le contrat.'},
      {question: 'Faut-il une société pour six chambres ?', answer: 'Non, pas automatiquement. La société sépare le patrimoine et change l’impôt. Elle se choisit si le projet, les associés ou le risque le demandent. Le cabinet le dit après avoir vu l’activité, pas avant.'},
      {question: 'Le cabinet paie-t-il la taxe de séjour à la commune ?', answer: 'Non. Il aide à la distinguer de la TVA et à la suivre. Le versement à la commune reste celui de l’exploitant.'}
    ]
  ),

  'obligations-declaratives-tva-maroc': page(
    'Déclarer la TVA : le rythme, le paiement, et le mois que l’on oublie',
    'Déclarer la TVA au Maroc | Felexia Conseils',
    'Mensuel ou trimestriel, le calendrier est celui de l’administration pour votre régime. Ce qu’une société à Marrakech réunit avant d’envoyer la déclaration. Aucune date limite chiffrée n’est recopiée.',
    `<p>Une société de services à Marrakech a « oublié novembre » parce que le gérant était en déplacement. En janvier, elle veut coller deux mois sur le même formulaire. La déclaration de TVA n’est pas un relevé que l’on rattrape quand on veut. Elle suit le rythme assigné, mois ou trimestre, et le calendrier que la Direction générale des impôts publie pour ce rythme. Le jour exact se rouvre à chaque période. Il n’est pas imprimé ici, pour ne pas laisser une date de l’an passé sur une page qui resterait en ligne.</p>
<h2 id="rythme">Le rythme ne se choisit pas sur le feeling</h2>
<p>Le code et l’administration placent l’assujetti en déclaration mensuelle ou trimestrielle selon les conditions qu’ils fixent, notamment la taille de l’activité. On ne passe pas au trimestre parce que l’hiver est calme à Marrakech, ni au mois parce qu’un associé le préfère. Si un seuil permet un choix, il se fait dans le délai prévu, par une démarche, pas par une omission.</p>
<h2 id="contenu">Ce que la déclaration contient</h2>
<ul>
<li>Les opérations taxables de la période, au jour où la taxe est due : encaissement, ou débits si l’option de l’article 95 a été déposée. Le détail de ce jour est sur la page <a href="/fr/guides/fait-generateur-exigibilite-tva-maroc/">exigibilité</a>.</li>
<li>La taxe déductible de la période, avec des factures au nom de la société, pas au nom du gérant.</li>
<li>Le solde à payer, ou le crédit, que l’on ne « garde dans un coin » sans le porter.</li>
<li>Les opérations particulières déjà qualifiées : export justifié, suspension, service utilisé hors du Maroc. Une case vide n’est pas une qualification.</li>
</ul>
<h2 id="paiement">Payer n’est pas déclarer, et déclarer n’est pas payer</h2>
<p>Les deux gestes vont ensemble, dans le délai du régime. Envoyer le formulaire sans le versement, ou verser une somme ronde sans formulaire, laisse un des deux manquements. Le paiement se fait par le canal que l’administration indique pour votre identifiant. Un virement au cabinet n’est pas un paiement de la taxe.</p>
<h2 id="oubli">Le mois oublié se reprend, il ne se fond pas</h2>
<p>Une période sautée se régularise selon les règles du code : déclaration tardive, et les majorations que le texte prévoit pour le retard. On ne l’additionne pas silencieusement à la période suivante en espérant que les totaux « se retrouvent ». On reprend la période manquante, puis on vérifie que la suivante ne la compte pas une seconde fois. Le cabinet peut préparer les deux formulaires. Il ne fait pas disparaître le retard.</p>
<h2 id="questions">Questions de déclarants</h2>
<details><summary>Je n’ai rien encaissé ce mois-ci. Dois-je quand même déclarer ?</summary><p>Si votre régime demande une déclaration même à zéro, oui. L’absence d’opération ne dispense pas du dépôt quand le calendrier l’exige. On le vérifie pour votre rythme, on ne l’improvise pas.</p></details>
<details><summary>Le crédit de taxe se rembourse-t-il tout seul ?</summary><p>Non. Un crédit se reporte ou s’impute selon les cas que le code ouvre. Un remboursement, quand il existe, est une demande, avec ses pièces. On ne l’écrit pas comme une recette certaine.</p></details>
<details><summary>L’auto-entrepreneur dépose-t-il la même déclaration ?</summary><p>Non. Son cadre est celui du statut, sur le portail qui le régit. On ne lui ouvre pas la déclaration d’une société sans avoir vérifié l’assujettissement.</p></details>
<details><summary>Le cabinet peut-il garantir l’absence de majoration ?</summary><p>Non. Il peut déposer à temps ce que vous lui avez remis à temps. Un dossier arrivé après le calendrier reste tardif.</p></details>
${cabinet('Dites votre rythme, mois ou trimestre, et la dernière période déposée. Le cabinet prépare la suivante. Il ne choisit pas une date limite à votre place.')}`,
    [
      {question: 'Je n’ai rien encaissé ce mois-ci. Dois-je quand même déclarer ?', answer: 'Si votre régime demande une déclaration même à zéro, oui. L’absence d’opération ne dispense pas du dépôt quand le calendrier l’exige. On le vérifie pour votre rythme, on ne l’improvise pas.'},
      {question: 'Le crédit de taxe se rembourse-t-il tout seul ?', answer: 'Non. Un crédit se reporte ou s’impute selon les cas que le code ouvre. Un remboursement, quand il existe, est une demande, avec ses pièces. On ne l’écrit pas comme une recette certaine.'},
      {question: 'L’auto-entrepreneur dépose-t-il la même déclaration ?', answer: 'Non. Son cadre est celui du statut, sur le portail qui le régit. On ne lui ouvre pas la déclaration d’une société sans avoir vérifié l’assujettissement.'},
      {question: 'Le cabinet peut-il garantir l’absence de majoration ?', answer: 'Non. Il peut déposer à temps ce que vous lui avez remis à temps. Un dossier arrivé après le calendrier reste tardif.'}
    ]
  ),

  'calcul-de-limpot-sur-les-societes': page(
    'L’impôt sur les sociétés : partir du résultat fiscal, pas du solde bancaire',
    'Impôt sur les sociétés | Felexia Conseils',
    'Une SARL à Marrakech : le bénéfice fiscal n’est pas l’argent du compte. Les taux indiqués par l’administration sont 20 %, 35 % au-delà de 100 millions, et 40 % pour les établissements qu’elle vise.',
    `<p data-is-rate>La Direction générale des impôts indique un taux de 20 %, un taux de 35 % lorsque le bénéfice net est égal ou supérieur à 100&nbsp;000&nbsp;000 de dirhams, avec les exclusions qu’elle énumère, et un taux de 40 % pour les établissements de crédit et organismes assimilés, Bank Al-Maghrib, la Caisse de dépôt et de gestion, et les entreprises d’assurances et de réassurance. Le reste de cette page dit comment on arrive au chiffre auquel ces taux s’appliquent. Il ne remplace pas la lecture des exclusions.</p>
<h2 id="pas-le-compte">Le solde de la banque n’est pas la base</h2>
<p>Une SARL de conseil à Marrakech a 400&nbsp;000 DH sur son compte au 31 décembre et un associé convaincu que l’impôt sera « 20 % de cette somme ». Le compte mélange des acomptes clients, une facture non encore payée qui n’y figure pas, et un achat de mobilier payé d’un coup. L’impôt sur les sociétés porte sur le résultat fiscal de l’exercice, pas sur la trésorerie. On part du résultat de l’activité, puis on reprend les écarts que le code commande : charges que le texte refuse, produits qu’il traite à part, amortissements admis ou non. Cette reprise n’est pas une correction au doigt mouillé.</p>
<h2 id="taux">Quel taux, une fois la base connue</h2>
<p>Pour une société ordinaire dont le bénéfice net fiscal reste sous le seuil de 100 millions de dirhams, le taux indiqué est 20&nbsp;%. Le taux de 35&nbsp;% vise le bénéfice net égal ou supérieur à ce seuil, sous les exclusions que l’administration énumère. Le taux de 40&nbsp;% vise les établissements qu’elle nomme : crédit, Bank Al-Maghrib, Caisse de dépôt et de gestion, assurances et réassurance. Une SARL de services à Marrakech n’emprunte pas le taux d’une banque parce que son bénéfice a été bon une année. Elle ne reste pas non plus à 20&nbsp;% si elle franchit le seuil que le texte vise, exclusions vérifiées.</p>
<p>D’autres dispositifs, plus étroits, peuvent réduire l’impôt d’une société qui y entre vraiment. On ne les applique pas par analogie. On les ouvre seulement si le texte nomme l’opération.</p>
<h2 id="exemple">Un exemple de méthode, pas une liasse</h2>
<p>Supposons un résultat fiscal déjà retraité de 500&nbsp;000 DH, société hors des cas à 35&nbsp;% et à 40&nbsp;%. 20&nbsp;% de 500&nbsp;000 font 100&nbsp;000 DH. Ce n’est pas l’impôt du dossier tant que les retraitements n’ont pas été faits, et tant qu’un minimum prévu par le code, s’il s’applique, n’a pas été comparé. On ne publie pas ici le mode de calcul de ce minimum : il se lit dans le texte de l’exercice, parce qu’il bouge. L’exemple sert à voir que le taux s’applique à une base, pas au compte.</p>
<h2 id="verser">Déclarer et verser sont deux gestes de la société</h2>
<p>La déclaration annuelle et les acomptes suivent le calendrier de l’administration. Les dates ne sont pas recopiées ici. Un associé non résident ne « paie l’impôt à la place de la société » depuis son compte personnel : le redevable est la société. Le <a href="/fr/guides/mre-etranger/">cadre d’une création depuis l’étranger</a> ne change pas cette règle. Le <a href="/fr/conseil-fiscal/">conseil fiscal</a> du cabinet consiste à préparer la base et les pièces, pas à fixer l’impôt.</p>
<h2 id="questions">Questions de gérants</h2>
<details><summary>Une SARL AU paie-t-elle le même impôt qu’une SARL ?</summary><p>L’impôt sur les sociétés vise la société, pas le nombre d’associés. La SARL à associé unique n’a pas, pour cette seule raison, un taux personnel. Le taux suit le bénéfice et la nature de la société, comme ci-dessus.</p></details>
<details><summary>Je me verse tout le bénéfice. L’impôt tombe-t-il à zéro ?</summary><p>Non. Une rémunération de gérant et une distribution ne s’effacent pas de la même façon. L’une peut être une charge si elle correspond à un travail réel et si le texte l’admet. L’autre est une répartition du résultat, qui ne diminue pas la base de l’exercice qui l’a produit. On ne vide pas le compte pour « ne pas payer ».</p></details>
<details><summary>Le déficit d’une année efface-t-il l’impôt des suivantes ?</summary><p>Un report de déficit existe dans les conditions et les limites du code. Il ne se cumule pas sans suivre ces limites. On le reprend exercice par exercice, on ne l’annonce pas comme un stock illimité.</p></details>
<details><summary>Le cabinet certifie-t-il le chiffre ?</summary><p>Non. Il prépare le passage de l’activité au résultat fiscal et indique le taux que l’administration publie pour votre cas. La déclaration reste celle de la société.</p></details>
${cabinet('Apportez le résultat de l’exercice et la liste des charges dont vous doutez. Le cabinet prépare la base. Il ne remplace pas le taux par un forfait.')}`,
    [
      {question: 'Une SARL AU paie-t-elle le même impôt qu’une SARL ?', answer: 'L’impôt sur les sociétés vise la société, pas le nombre d’associés. La SARL à associé unique n’a pas, pour cette seule raison, un taux personnel. Le taux suit le bénéfice et la nature de la société, comme ci-dessus.'},
      {question: 'Je me verse tout le bénéfice. L’impôt tombe-t-il à zéro ?', answer: 'Non. Une rémunération de gérant et une distribution ne s’effacent pas de la même façon. L’une peut être une charge si elle correspond à un travail réel et si le texte l’admet. L’autre est une répartition du résultat, qui ne diminue pas la base de l’exercice qui l’a produit. On ne vide pas le compte pour « ne pas payer ».'},
      {question: 'Le déficit d’une année efface-t-il l’impôt des suivantes ?', answer: 'Un report de déficit existe dans les conditions et les limites du code. Il ne se cumule pas sans suivre ces limites. On le reprend exercice par exercice, on ne l’annonce pas comme un stock illimité.'},
      {question: 'Le cabinet certifie-t-il le chiffre ?', answer: 'Non. Il prépare le passage de l’activité au résultat fiscal et indique le taux que l’administration publie pour votre cas. La déclaration reste celle de la société.'}
    ]
  )
};
