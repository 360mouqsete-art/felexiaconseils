// Eighth batch. One guide: how a Marrakech company keeps the SIMPL desk.
// Thresholds, penalty amounts and calendar days that move with a finance law are not copied.
const phone = 'Téléphone/WhatsApp : 06 61 40 03 52';

function page(title, seoTitle, description, html, faq) {
  return {title, seoTitle, excerpt: description, metaTitle: title, metaDescription: description, html, faq, modifiedDate: '2026-12-18'};
}

function faqBlock(items) {
  return items.map(item => `<details><summary>${item.question}</summary><p>${item.answer}</p></details>`).join('\n');
}

const cabinet = extra => `<h2 id="cabinet">Où le cabinet s’arrête</h2><p>${extra} Felexia Conseils est un cabinet privé à Marrakech, expérience depuis 2013. Il aligne les pièces avant le dépôt. Il ne se substitue pas à l’administration fiscale, il ne valide pas un paiement sans un mandat clair, et il n’invente pas une échéance. ${phone}</p><p><a href="/fr/contact/">Écrire au cabinet</a> en disant la forme de la société, la date de clôture, et si un accès existe déjà.</p>`;

const simplFaq = [
  {question: 'Le proche qui « gère WhatsApp » peut-il conserver l’accès de la SARL ?', answer: 'Seulement s’il a un mandat réel, écrit, et s’il peut montrer ce qu’il a validé. Un mot de passe laissé dans une conversation familiale n’est pas une organisation. Le jour d’un débit contesté, la société doit savoir qui a cliqué.'},
  {question: 'La domiciliation du siège ouvre-t-elle le guichet toute seule ?', answer: 'Non. Elle reçoit le courrier et désigne qui le lit. L’accès fiscal se demande avec les numéros de la société, au nom de la société. Une boîte mail créée pour le dépôt, puis abandonnée, bloque le mois suivant.'},
  {question: 'L’artisan qui quitte l’auto-entreprise pour une SARL AU dépose-t-il encore au même endroit ?', answer: 'Non. La dernière période de l’ancien statut et la première période de la société ne portent pas le même chiffre, ni le même redevable. Déposer les deux fois la même vente, ou n’en déposer aucune, est l’erreur la plus courante au moment du basculement.'},
  {question: 'Un virement parti d’un compte personnel en France solde-t-il la période ?', answer: 'Non. Le débit attendu part du compte de la société, celui que la banque a accepté de laisser prélever. Un virement improvisé peut même arriver sur un mauvais compte. On vérifie le sort du débit, on ne se fie pas à l’envoi.'}
];

export const rewrittenBatch8 = {
  'simpl-is-ir-tva': page(
    'Ranger le guichet SIMPL d’une société à Marrakech',
    'Guichet SIMPL à Marrakech | Felexia Conseils',
    'Adhésion, rythme du mois, du trimestre et de l’année : ce qu’une SARL, une SARL AU ou un ex-auto-entrepreneur prépare avant de valider sur SIMPL.',
    `<p>Une céramiste ouvre une SARL à associé unique à Sidi Ghanem. Les numéros de la société arrivent. Un proche lui dit que « tout se clique, comme pour la caisse ». Elle a trois idées de guichet et aucun accès qui marche. Le premier mois d’atelier, lui, a déjà commencé. Cette page sépare le guichet fiscal SIMPL des autres bureaux, puis dit ce que l’on pose sur la table avant chaque validation : au fil du mois, au fil du trimestre, à la fin de l’exercice. Elle ne décrit pas l’écran, qui change, et elle ne grave aucun taux.</p>
<h2 id="trois-guichets">Trois bureaux, trois accès</h2>
<p>SIMPL est l’endroit où le fisc reçoit les dépôts de la société et, quand la personne en a un à faire, les siens. On y trouve l’impôt dû par la société, l’impôt dû par la personne, et la TVA facturée aux clients. Ce n’est pas la caisse sociale. Les salaires annoncés à la <a href="/fr/guides/declaration-cnss-maroc/">Caisse nationale de sécurité sociale</a> passent par <a href="/fr/guides/guide-damancom-cnss-maroc/">Damancom</a>. Croire qu’un bulletin vu d’un côté a aussi été vu de l’autre laisse un trou des deux côtés.</p>
<p>Ce n’est pas non plus le comptoir de l’auto-entrepreneur. Tant que la personne reste dans ce statut, sa contribution suit ce comptoir, et la taxe ne se traite pas comme celle d’une société. La page sur la <a href="/fr/guides/tva-auto-entrepreneur-maroc/">taxe vue depuis ce statut</a> le tient à part. Le jour où l’activité devient une <a href="/fr/guides/auto-entrepreneur-vers-sarl/">SARL ou une SARL AU</a>, le chiffre de l’ancienne période ne se recolle pas dans le premier dépôt de la société.</p>
<p>Une <a href="/fr/guides/domiciliation-marrakech/">domiciliation à Marrakech</a> reçoit les lettres du siège. Elle n’ouvre aucun accès. Le <a href="/fr/domiciliation/">contrat</a> dit qui ouvre le courrier, et dans quel délai. L’adresse qui reçoit les codes doit être celle que le gérant lit vraiment, pas une boîte créée le matin du dépôt.</p>
<h2 id="adhesion">Qui ouvre l’accès, et au nom de qui</h2>
<p>Rien ne s’ouvre sans <a href="/fr/guides/identifiant-fiscal-au-maroc/">identifiant fiscal</a>. La mise sur pied d’une <a href="/fr/guides/creer-une-sarl-maroc/">SARL</a>, cadrée aussi sur la page <a href="/fr/creation-entreprise/">création d’entreprise</a>, produit des numéros. L’identifiant fiscal et l’identifiant commun de l’entreprise sont ceux qui relient le dossier. Les intitulés à l’écran bougent. Ces deux numéros, non.</p>
<p>Le titulaire est la société, ou la personne quand le dépôt est le sien. Celui qui valide doit pouvoir engager la société. Un secret de connexion laissé dans un groupe de famille n’est pas une adhésion : c’est un litige en puissance, le jour où un associé conteste un débit, ou le jour où le téléphone change de main. Un investisseur qui vit dehors prépare les pièces à distance, dans le <a href="/fr/guides/mre-etranger/">cadre d’une création suivie depuis l’étranger</a>. Il ne confie pas l’accès à quelqu’un qui n’a pas de mandat.</p>
<p>Le paiement peut suivre le dépôt quand un compte marocain de la société est celui que la banque a accepté de laisser débiter. Le <a href="/fr/guides/compte-bancaire-mre/">compte d’un porteur non résident</a> n’est pas le compte personnel d’un cousin à Lyon. Un virement bricolé la veille, depuis l’étranger, ne remplace pas cet accord avec la banque. On approvisionne le compte de la société avant l’échéance, pas après un refus.</p>
<h2 id="mois">Chaque mois : ce qui est prêt avant de valider</h2>
<p>Pour un riad de la médina ou un atelier qui facture la TVA, la période est un mois ou un trimestre selon la règle de l’année et selon l’activité, pas selon le confort du gérant. Une noce un week-end ne fait pas, à elle seule, changer de rythme. On relit la règle quand l’activité grossit. Le seuil en dirhams n’est pas recopié ici : il est dans le texte de l’année. La page des <a href="/fr/guides/obligations-declaratives-tva-maroc/">dépôts de TVA</a> et celle de la <a href="/fr/guides/tva-au-maroc/">taxe elle-même</a> servent à qualifier l’opération. Le moment où la taxe est due se vérifie avant de remplir la case.</p>
<p>Sur la table, avant de valider : les factures émises, les encaissements de la période, la TVA payée aux fournisseurs qui peut être reprise, et celle qui ne le peut pas. Un avoir oublié, ou une facture au nom du gérant, fausse la ligne. Si la période laisse un crédit, le dépôt ne verse rien pour autant. Le <a href="/fr/guides/le-remboursement-de-credit-de-tva-au-maroc/">retour d’un crédit</a> est une demande séparée, avec ses propres pièces.</p>
<p>S’il y a des salariés, l’impôt prélevé sur les bulletins de la période est un autre dépôt, sur le même bureau fiscal. Ce n’est pas une ligne glissée dans la TVA. La part sociale des mêmes bulletins part à la caisse. Deux dépôts, deux récépissés.</p>
<h2 id="trimestre">Le trimestre : la société ne découvre pas tout à la clôture</h2>
<p>Une SARL ne règle pas son impôt uniquement quand l’exercice est arrêté. Des acomptes tombent dans l’année. Leur logique est sur la page des <a href="/fr/guides/acomptes-provisionnels-dis-au-maroc/">acomptes de la société</a>. Le montant se rattache au résultat déjà connu, et la <a href="/fr/guides/cotisation-minimale-is-2026/">cotisation plancher de l’année</a> peut empêcher de verser « rien » parce que la saison a été creuse. Aucun pourcentage lu sur une vieille note n’est repris ici.</p>
<p>L’associé qui vit à Lyon et qui « enverra la somme à son prochain passage » ne décale pas la date. Le redevable est la société. Le compte à approvisionner est le sien.</p>
<h2 id="annee">En fin d’exercice : trois gestes qui ne se remplacent pas</h2>
<p>Le premier est le résultat de la société. En règle ordinaire, le dépôt intervient dans les trois mois qui suivent la date de clôture écrite dans les statuts. Clôturer un 31 décembre n’est pas une obligation universelle : une société qui arrête ses comptes en juin ne copie pas le calendrier du voisin. On prépare le chiffre avec les <a href="/fr/guides/charges-deductibles-i-s-au-maroc/">charges que l’impôt admet</a>, puis avec la page de la <a href="/fr/guides/declaration-is-maroc/">déclaration de ce résultat</a>. Valider en ligne ne répare pas un inventaire qui n’a pas été fait.</p>
<p>Le deuxième est l’impôt de la personne, lorsqu’une déclaration existe en son nom. Le bénéfice de la SARL n’est pas la rémunération du gérant, et cette rémunération n’est pas une distribution. Le <a href="/fr/guides/gerant-dune-sarl-au-maroc/">statut du gérant</a> se qualifie à part. La <a href="/fr/guides/declaration-annuelle-ir-maroc/">déclaration annuelle de la personne</a> et, pour une activité encore exercée en nom propre, l’<a href="/fr/guides/ir-professionnel-maroc/">impôt de cette activité</a> ne se remplissent pas avec l’accès de la société « pour aller plus vite ».</p>
<p>Le troisième est la liste annuelle des rémunérations versées. Ce n’est pas l’impôt du mois, recopié une douzième fois de mémoire. La page de la <a href="/fr/guides/declaration-9421/">liste annuelle des salaires</a> dit ce que cet état rassemble. On le construit à partir des bulletins.</p>
<h2 id="apres">Ce qui prouve le dépôt, et ce qui ne le prouve pas</h2>
<ul>
<li>Le récépissé horodaté de la période, pas la capture d’un brouillon.</li>
<li>Le sort du débit : accepté, refusé, ou encore en attente.</li>
<li>Le nom de celui qui a validé, et le mandat qui le lui permettait.</li>
<li>Les factures et les bulletins qui portent les chiffres.</li>
</ul>
<p>Un refus de la banque laisse la somme due. On ne range pas le dossier comme soldé. On lit le motif, on réapprovisionne le compte de la société, on reprend le paiement selon ce que l’administration indique pour ce refus. Le <a href="/fr/conseil-fiscal/">conseil fiscal</a> relit ce motif. Il n’obtient pas un délai que le texte ne donne pas.</p>
<h2 id="questions">Questions après la création</h2>
${faqBlock(simplFaq)}
${cabinet('Dites si l’accès existe, qui le détient, et quelle période est ouverte. Le cabinet prépare les chiffres de cette période. Il ne clique pas à la place d’un gérant qui n’a rien mandaté.')}`,
    simplFaq
  )
};
