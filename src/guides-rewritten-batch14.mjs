// Fourteenth batch. One guide: a pastry bench in Guéliz, a spice stall in the medina,
// a cousin in Montréal. No finance-law rate is copied. The three months after the
// closing date, for filing a company's result, is the ordinary delay already used
// on this site. Arithmetic examples, if any, would be labelled as such.
const phone = 'Téléphone/WhatsApp : 06 61 40 03 52';

function page(title, seoTitle, description, html, faq) {
  return {title, seoTitle, excerpt: description, metaTitle: title, metaDescription: description, html, faq, modifiedDate: '2026-12-19'};
}

function faqBlock(items) {
  return items.map(item => `<details><summary>${item.question}</summary><p>${item.answer}</p></details>`).join('\n');
}

const cabinet = extra => `<h2 id="cabinet">Où le cabinet s’arrête</h2><p>${extra} Felexia Conseils est un cabinet privé à Marrakech, expérience depuis 2013. Il range la pâtisserie, le comptoir d’épices et la cousine de Montréal dans trois chemises. Il ne dépose pas à la place du greffe, il ne fixe pas le pourcentage du mois, et il ne répond pas à une lettre de contrôle par un message d’humeur. ${phone}</p><p><a href="/fr/contact/">Écrire au cabinet</a> en joignant le nom de la personne ou de la société, la ville, et la date écrite sur le dernier courrier s’il y en a un.</p>`;

const juniorFaq = [
  {question: 'Yasmine peut-elle envoyer la déclaration de taxe de la pâtisserie avec l’accès de Salma, « pour gagner une heure » ?', answer: 'Non. La pâtisserie a son propre identifiant. Le comptoir de Salma, tant qu’il reste en nom propre, a le sien. Un envoi fait sous le mauvais accès mélange deux contribuables. On ouvre la session qui correspond au nom écrit sur la facture.'},
  {question: 'La cousine de Montréal croit que la boîte aux lettres de Guéliz la rend résidente. Le junior doit-il la rassurer ?', answer: 'Non. La domiciliation reçoit le courrier de la société. Elle ne dit pas où la cousine dort, ni où se trouve son foyer. Le junior note les faits : clés, métier, nuits. Il ne tamponne aucune attestation de résidence.'},
  {question: 'Une lettre arrive au siège un vendredi. Le junior répond-il le soir même, sans relire le délai ?', answer: 'Non. Il photographie l’enveloppe, note la date, et pose la lettre sur le bureau de celui qui signe. Une réponse trop vite, hors du délai écrit, peut fermer une porte. Une réponse trop tard en ouvre une autre, plus étroite.'},
  {question: 'Le premier salaire de l’apprentie peut-il attendre « le mois où la pâtisserie aura le temps » ?', answer: 'Non. Dès qu’une personne est payée pour un travail, la caisse sociale a sa propre déclaration. Le bulletin n’est pas la taxe, et la taxe n’est pas le bulletin. On ouvre le dossier d’employeur le mois où le travail commence, pas le mois où le four tourne à plein.'},
  {question: 'Le junior peut-il promettre à Karim que l’impôt de la société baissera s’il suit la note ?', answer: 'Non. La note dit quelle règle colle à l’activité, quelle pièce manque, et quelle date approche. Le montant vient des chiffres et du texte de l’année. Une promesse de baisse n’est pas un geste de cabinet.'}
];

export const rewrittenBatch14 = {
  'consultant-fiscal-junior-maroc': page(
    'Trois chemises sur le bureau d’un junior, à Marrakech',
    'Junior fiscal à Marrakech | Felexia Conseils',
    'Une pâtisserie à Guéliz, un comptoir d’épices en nom propre, une cousine à Montréal : ce qu’un junior range avant la taxe, la caisse et la lettre.',
    `<p>Lundi matin, à Guéliz, trois chemises attendent sur le même bureau. La première porte le nom d’une pâtisserie qui n’existe pas encore : Karim veut un four, un comptoir, et une société. La deuxième est celle de Salma, qui vend du cumin et du ras el-hanout sous les auvents de la médina, toujours en son nom. La troisième vient de Montréal : la cousine de Karim veut entrer au capital, ou rester dehors, et elle demande si « l’adresse à Marrakech » suffit. Un junior qui ouvre les trois d’un seul geste mélange trois contribuables. Cette page dit ce qu’il range, dans quel ordre, et ce qu’il laisse à celui qui signe.</p>
<h2 id="trois-noms">Trois noms, trois dossiers, une seule table</h2>
<p>Karim n’est pas encore une société. Tant que les statuts ne sont pas déposés, le four, s’il tourne déjà, tourne pour lui. Le jour où il reste seul, c’est souvent une société à responsabilité limitée tenue par une personne. Le jour où la cousine entre, les titres sont des parts à deux. Le <a href="/fr/guides/choisir-sarl-ou-sarl-au/">partage entre ces deux formes</a> se fait avant la banque. La <a href="/fr/guides/formes-juridiques-societes-maroc/">carte des formes</a> et le <a href="/fr/guides/creer-une-sarl-maroc/">dossier d’une SARL</a> viennent ensuite. Le <a href="/fr/creation-entreprise/">cadrage de la création</a> ne choisit pas, à la place de Karim, qui apporte l’argent.</p>
<p>Salma n’a pas demandé de société. Son comptoir tient dans le <a href="/fr/guides/auto-entrepreneur/">statut d’une personne seule</a>, tant que l’activité y est admise et que le volume du jour y tient. Le plafond se relit à l’inscription. Il n’est pas recopié ici. Le jour où elle voudrait embaucher une aide et facturer au nom d’une société, le <a href="/fr/guides/auto-entrepreneur-vers-sarl/">passage vers une SARL</a> ouvre d’autres livres. On ne réécrit pas les mois déjà déclarés en nom propre.</p>
<p>La cousine n’habite pas Guéliz. Le <a href="/fr/guides/mre-etranger/">cadre d’un projet suivi depuis l’étranger</a> et le <a href="/fr/investir-au-maroc/">cadrage investissement</a> disent ce qui se prépare ici malgré la distance. Un <a href="/fr/guides/compte-bancaire-mre/">compte utilisé depuis l’étranger</a> garde la trace de l’apport. Un virement personnel, sans le nom de la société ni celui de l’associée, mélange un cadeau et un titre.</p>
<h2 id="junior">Ce que le junior tient, et ce qu’il ne signe pas</h2>
<p>Le junior n’est pas le gérant. Il n’est pas non plus l’administration. Son travail, le premier mois, est de poser les pièces dans le bon ordre : qui paie, qui encaisse, quel nom est écrit sur le bail, quelle date est écrite sur le courrier. Il prépare une note courte. Celui qui a le mandat relit, corrige, et signe s’il y a lieu.</p>
<p>Il ne promet pas une baisse. Il ne « arrange » pas une année déjà déposée. Il ne répond pas à une lettre en se faisant passer pour le client. Le <a href="/fr/guides/consultant-fiscal/">cadre d’un entretien de conseil</a> et le <a href="/fr/guides/fiscaliste-dentreprise/">choix de celui qui lit l’impôt</a> posent déjà cette limite. Le <a href="/fr/conseil-fiscal/">service de conseil fiscal</a> s’arrête au même endroit : préparer, pas garantir.</p>
<p>Une note utile tient en une page. Elle nomme le contribuable. Elle nomme la période. Elle dit quelle pièce manque. Elle dit quelle question reste ouverte. Une note qui commence par « optimisation » et qui finit sans date n’aide personne le jour où le courrier arrive.</p>
<h2 id="siege">Le siège, le four, la boîte aux lettres</h2>
<p>La pâtisserie a besoin d’une adresse qui reçoit vraiment le courrier. Un bail sur le local de Guéliz, ou, tant que le bail n’est pas signé, une <a href="/fr/guides/domiciliation-marrakech/">domiciliation à Marrakech</a>. Le <a href="/fr/domiciliation/">contrat</a> dit qui ouvre l’enveloppe, et sous quel délai Karim est prévenu. L’adresse du cabinet n’est pas le siège tant que ce contrat ne le dit pas. L’appartement d’un cousin, prêté le matin du dépôt, ne l’est pas non plus.</p>
<p>La domiciliation ne cuit pas le pain. Elle ne prouve pas que la cousine vit à Marrakech. Elle ne remplace pas le four. Une administration qui écrit au siège n’attend pas que quelqu’un « passe dans le quartier ». Le junior vérifie que le nom sur le contrat, le nom sur les statuts et le nom sur la facture d’électricité, quand elle existe, racontent la même histoire.</p>
<p>Salma, tant qu’elle vend sous les auvents, n’a pas le même besoin d’un siège de société. Coller sur son comptoir le contrat de domiciliation de la pâtisserie mélange deux activités. Le junior range les deux adresses dans deux chemises.</p>
<h2 id="mois">Le mois, impôt par impôt, sans figer les taux</h2>
<p>La taxe sur le chiffre d’affaires suit les ventes. La pâtisserie, une fois société, n’émet pas la même facture que Salma. La page de la <a href="/fr/guides/tva-au-maroc/">taxe</a> et celle des <a href="/fr/guides/obligations-declaratives-tva-maroc/">dépôts périodiques</a> servent à ce tri. La <a href="/fr/guides/tva-auto-entrepreneur-maroc/">taxe vue depuis le statut de Salma</a> reste à part. Les taux bougent. Ils ne sont pas recopiés ici. On les relit le mois de la vente, pas sur une plaquette de l’année précédente.</p>
<p>L’impôt de la société n’est pas l’impôt de Karim. Le résultat de la SARL, ou de la SARL à une personne, se dépose pour la société. Le <a href="/fr/guides/calcul-de-limpot-sur-les-societes/">calcul</a> et la <a href="/fr/guides/declaration-is-maroc/">déclaration</a> renvoient au texte. Le dépôt intervient, en règle ordinaire, dans les trois mois qui suivent la date d’arrêté écrite dans les statuts. Le <a href="/fr/guides/simpl-is-ir-tva/">guichet où l’on valide</a> sert à l’envoi. Même sans bénéfice, un plancher peut vivre : on le lit sur la page de la <a href="/fr/guides/cotisation-minimale-is-2026/">cotisation minimale</a>, au texte du jour. Le pourcentage de l’année n’est pas imprimé ici.</p>
<p>Karim, s’il se rémunère, ne confond pas cette rémunération avec le bénéfice, ni avec un dividende. Le <a href="/fr/guides/gerant-dune-sarl-au-maroc/">statut du gérant</a> se qualifie à part. Sa <a href="/fr/guides/declaration-annuelle-ir-maroc/">déclaration annuelle</a> ne se remplit pas avec l’accès de la société. Salma, elle, reste dans l’<a href="/fr/guides/ir-professionnel-maroc/">impôt de l’activité exercée en nom propre</a> tant que le comptoir est le sien. Le junior ne recolle pas les deux déclarations « pour aller plus vite ».</p>
<p>La cousine, si elle reçoit une part du bénéfice, n’a pas reçu un salaire. Si elle envoie une facture de « suivi » depuis Montréal, cette facture n’est pas un dividende. Qualifier la somme avant le virement évite de la ranger deux fois, ou de ne la ranger nulle part. Le <a href="/fr/guides/retenue-a-la-source-sur-dividendes-au-maroc/">geste sur les parts</a> se lit quand la somme traverse vraiment. Le pourcentage du jour se relit. Il n’est pas ici.</p>
<h2 id="caisse">Le premier bulletin, et la caisse qui ne suit pas la taxe</h2>
<p>Le four a besoin d’une apprentie. Dès qu’elle est payée, un bulletin existe. La part sociale part à la <a href="/fr/guides/declaration-cnss-maroc/">Caisse nationale de sécurité sociale</a>, via <a href="/fr/guides/guide-damancom-cnss-maroc/">Damancom</a>. Le <a href="/fr/guides/embaucher-premier-salarie-maroc/">premier salarié</a> n’attend pas que la pâtisserie « ait le temps ». Les taux et le plafond se vérifient sur le barème du mois. Les recopier ici les figerait à tort.</p>
<p>La taxe de la société ne tient pas lieu de cette déclaration. La déclaration de la caisse ne tient pas lieu de la taxe. Croire qu’un bulletin vu d’un côté a aussi été vu de l’autre laisse un trou des deux côtés. Salma, tant qu’elle reste seule, n’ouvre pas le même dossier d’employeur. Le jour où elle paie une aide, la question change. Le junior note la date du premier jour de travail, pas la date où le gérant s’en souvient.</p>
<p>La rémunération de Karim, si elle est un salaire, suit le bulletin. Si elle n’en est pas un, on ne l’invente pas pour « faire comme tout le monde ». Le dividende n’est pas une assiette de cotisation. Mélanger les trois sur une seule ligne de virement, c’est le geste que le junior apprend à défaire.</p>
<h2 id="lettre">La lettre qui arrive un vendredi</h2>
<p>Une enveloppe au nom de la pâtisserie n’est pas une enveloppe au nom de Salma. Le junior photographie le recto, le verso, et la date. Il ne l’ouvre pas en racontant déjà la réponse. Le guide déjà utile sur le <a href="/fr/guides/controle-fiscal-au-maroc-ce-quil-faut-savoir/">contrôle</a> et la <a href="/fr/guides/controle-fiscal-maroc-checklist-preparation/">liste des pièces</a> servent ensuite. Ici, on s’arrête au premier tri : qui est visé, quelle période, quel délai est écrit.</p>
<p>Parfois le service relit des dépôts depuis ses bureaux. Parfois il demande les factures, la banque, les contrats. Préparer un carton pour une simple relecture, ou n’apporter qu’un tableau pour un examen des pièces, rate la demande. L’<a href="/fr/guides/audit-fiscal-au-maroc/">examen d’un dossier avant la lettre</a> sert quand le client veut ranger avant d’être appelé. Il ne remplace pas la lettre, une fois qu’elle est là.</p>
<p>Le junior prépare la liste. Il ne plaide pas. Si l’affaire passe devant un juge, un avocat tient la barre. Une réponse datée, dans le délai écrit, vaut mieux qu’un message d’humeur le soir même. Une domiciliation qui laisse dormir l’enveloppe trois semaines ne suspend pas ce délai. Le contrat dit qui ouvre, et sous quel délai la cousine, à Montréal, est prévenue.</p>
<h2 id="gestes">Les gestes qui tiennent le premier mois</h2>
<ul>
<li>Nommer le contribuable avant de nommer l’impôt. Société, personne seule, associée à l’étranger : trois noms, trois accès.</li>
<li>Dater chaque pièce. Une facture sans date, un bail sans signature, un virement sans libellé, restent hors de la note.</li>
<li>Relire le texte de l’année. Un taux appris l’an dernier n’est pas une source.</li>
<li>Séparer la taxe, l’impôt de la société, l’impôt de la personne, et la caisse. Quatre lignes, quatre accusés.</li>
<li>Écrire ce qui manque. Une note qui cache le trou fait perdre la semaine suivante.</li>
<li>Laisser la signature à celui qui a le mandat. Le junior prépare. Il ne se substitue pas.</li>
</ul>
<p>Ces gestes s’apprennent sur des dossiers réels, pas sur une liste de diplômes. Un master aide à lire. Il ne range pas, à lui seul, la chemise de Karim à côté de celle de Salma.</p>
<h2 id="semaine">Une semaine où les trois chemises avancent</h2>
<p>Lundi, on écrit l’activité de chacun en une phrase. Karim vend du pain et des gâteaux. Salma vend des épices. La cousine apporte, ou n’apporte pas, de l’argent. On ne commence pas par le nom commercial.</p>
<p>Mardi, on pose la forme. Une personne, deux personnes, ou le statut étroit de Salma. On écrit le siège, ou l’on constate qu’il n’y en a pas encore. On ouvre le compte qui correspond à l’apport.</p>
<p>Mercredi, on liste les impôts du mois : taxe, résultat, personne, caisse. On ne calcule pas encore. On dit seulement quelle ligne existe, et laquelle n’existe pas.</p>
<p>Jeudi, on relit le courrier. S’il n’y en a pas, on le dit. S’il y en a, on note le délai. On ne répond pas depuis le téléphone du junior.</p>
<p>Vendredi, la note d’une page part à celui qui signe. Les originaux restent chez le client. Le premier message n’est pas un carton.</p>
<h2 id="apporter">Ce qu’on pose sur la table</h2>
<ul>
<li>L’activité en une phrase, et la ville : Guéliz, médina, ou suivi depuis Montréal.</li>
<li>La forme déjà choisie, ou le fait qu’elle ne l’est pas.</li>
<li>Les statuts, le bail ou le contrat de domiciliation, s’ils existent.</li>
<li>Le dernier dépôt, s’il y en a un, et la liste des personnes payées.</li>
<li>Les lettres non ouvertes, avec l’enveloppe.</li>
<li>Le nom de celui qui doit signer, et le nom de celui qui paie.</li>
</ul>
<h2 id="questions">Questions avant d’ouvrir les chemises</h2>
${faqBlock(juniorFaq)}
${cabinet('Dites quel nom est sur la facture, si une société existe déjà, et si une lettre est arrivée. Le cabinet range les chemises. Il ne choisit pas le four à la place de Karim, ni le comptoir à la place de Salma.')}`,
    juniorFaq
  )
};
