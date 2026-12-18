// Ninth batch. One guide: a Marrakech company that invoices or pays outside the dirham.
// Rates below are a worked example. Live parities, Office ceilings and finance-law figures are not copied.
const phone = 'Téléphone/WhatsApp : 06 61 40 03 52';

function page(title, seoTitle, description, html, faq) {
  return {title, seoTitle, excerpt: description, metaTitle: title, metaDescription: description, html, faq, modifiedDate: '2026-12-18'};
}

function faqBlock(items) {
  return items.map(item => `<details><summary>${item.question}</summary><p>${item.answer}</p></details>`).join('\n');
}

const cabinet = extra => `<h2 id="cabinet">Où le cabinet s’arrête</h2><p>${extra} Felexia Conseils est un cabinet privé à Marrakech, expérience depuis 2013. Il aligne la facture, l’avis bancaire et le pont fiscal. Il ne fixe pas le cours, il ne délivre pas l’autorisation de l’Office des Changes, et il ne valide pas un virement à la place de la banque. ${phone}</p><p><a href="/fr/contact/">Écrire au cabinet</a> en joignant la facture en euros, l’avis de la banque, et la date d’arrêté des comptes.</p>`;

const deviseFaq = [
  {question: 'Le cousin de Lyon peut-il encaisser « en attendant le compte de la société » ?', answer: 'Non. L’argent de la vente appartient à la société. Le compte personnel d’un proche, en France ou à Marrakech, ne devient pas le compte de la SARL parce que le virement est plus rapide. Le cours à retenir est celui de l’avis qui crédite la société, pas celui du relevé familial.'},
  {question: 'Une nuit de riad payée en euros est-elle une vente hors du Maroc ?', answer: 'Non. Le client dort à Marrakech. Le lieu où le service est utilisé ne change pas parce que le règlement est en euros. La marchandise qui quitte vraiment le pays, elle, se lit à part, avec les preuves de sortie.'},
  {question: 'L’artisan qui passe en SARL AU en juin mélange-t-il les encaissements du printemps ?', answer: 'Non. Les recettes de l’ancien statut restent dans cet ancien statut. La société ne reprend pas ces euros dans son écart de fin d’année, et elle ne les oublie pas non plus dans la dernière période de la personne.'},
  {question: 'Deux cours figurent sur le dossier, celui du matin et celui de l’avis bancaire. Lequel écrit-on ?', answer: 'Le jour de la facture, on écrit le cours de ce jour-là, noté sur la pièce. Le jour où la banque convertit, on écrit le cours de l’avis. On ne moyenne pas les deux pour « arrondir ».'}
];

export const rewrittenBatch9 = {
  'operations-en-monnaies-etrangeres': page(
    'Une facture en euros dans une société à Marrakech',
    'Facture en devise à Marrakech | Felexia Conseils',
    'Cours du jour de la pièce, écart le soir de l’arrêté, provision, puis écart définitif quand la banque convertit : le geste d’une SARL ou d’une SARL AU.',
    `<p>Une maroquinière tient une SARL à associé unique à Sidi Ghanem. Une boutique de Lyon lui commande pour 7&nbsp;250 euros de sacs. La facture part un mardi. L’argent arrive six semaines plus tard, un autre mardi, avec un autre cours. Entre les deux, l’exercice s’arrête. Trois dates, trois questions, et pas un seul cours « moyen » pour les faire taire. Cette page dit quoi écrire dans les livres à chaque date, quoi ajouter sur le pont fiscal, et ce que l’Office des Changes attend du compte qui encaisse. Les cours du récit sont choisis pour que l’arithmétique se vérifie à la main. Ce ne sont pas les cours d’une journée publiée.</p>
<h2 id="trois-dates">Trois dates qui ne se remplacent pas</h2>
<p>La première est le jour de la pièce. La commande est acceptée, la facture est arrêtée, le cours de ce jour est noté à côté du montant en euros. Les livres de la société sont en dirhams. On n’y laisse pas une ligne en euros « en attendant de voir ».</p>
<p>La deuxième est le soir de l’arrêté, si la facture est encore ouverte. Le client n’a pas payé, ou le fournisseur n’a pas été payé. On relit la créance ou la dette avec le dernier cours connu ce soir-là. L’écart ne devient pas, à lui seul, un produit ou une charge des livres.</p>
<p>La troisième est le jour de l’avis bancaire. La banque a converti. Là, l’écart est définitif : on le mesure entre le cours du jour de la pièce et le cours de l’avis, pas entre le cours de l’arrêté et le cours de l’avis.</p>
<p>Une SARL et une SARL AU tiennent ces trois dates. Un auto-entrepreneur, tant qu’il reste dans ce statut, n’ouvre pas le même écart de fin d’année : sa contribution suit ses encaissements, selon les règles du portail. La page de la <a href="/fr/guides/tva-auto-entrepreneur-maroc/">taxe vue depuis ce statut</a> le tient à part. Le jour du <a href="/fr/guides/auto-entrepreneur-vers-sarl/">passage vers une société</a>, les euros du printemps ne se recollent pas dans le premier arrêté de la SARL AU.</p>
<h2 id="jour-facture">Le mardi de la facture</h2>
<p>Ce mardi-là, le cours retenu pour l’exemple est 10,64 dirhams pour un euro. 7&nbsp;250 × 10,64 = 77&nbsp;140 dirhams. C’est ce montant que les livres prennent comme créance et comme vente. Le cours est écrit sur la copie de la facture, avec la date. Un cours « à peu près 11 » recopié de mémoire en janvier ne remplace pas celui du mardi.</p>
<p>La facture montre les euros, parce que le contrat est en euros, et les dirhams qui entrent dans les livres, avec le cours et le jour. Le support, papier ou fichier, se prépare avec la page de la <a href="/fr/guides/facturation-electronique-maroc/">facture électronique</a>. Le support ne choisit pas le cours.</p>
<p>Si la marchandise quitte le Maroc, la taxe ne se traite pas comme une vente livrée à Guéliz. On réunit la preuve de sortie avant de conclure. Le lieu d’utilisation se lit sur la page de la <a href="/fr/guides/territorialite-de-la-tva-ce-quil-faut-retenir/">territorialité</a>, et le cas d’un service utilisé dehors sur la page <a href="/fr/guides/tva-export-services-maroc/">service utilisé à l’étranger</a>. Le moment où la taxe, si elle est due, se rattache à un mois se vérifie à part, sur la page du <a href="/fr/guides/fait-generateur-exigibilite-tva-maroc/">fait générateur</a>. Le cours ne décide pas de ce mois.</p>
<h2 id="soir-arrete">Le soir de l’arrêté, la facture est encore ouverte</h2>
<p>L’exercice s’arrête avant le virement. Le cours de ce soir-là, dans l’exemple, est 10,28. La créance vaut alors 7&nbsp;250 × 10,28 = 74&nbsp;530 dirhams. Elle a maigri de 77&nbsp;140 − 74&nbsp;530 = 2&nbsp;610 dirhams. Rien n’est encaissé. La maigreur n’est pas encore définitive.</p>
<p>Dans les livres, selon le CGNC, cette maigreur ne passe pas en charge directe. Elle se pose à l’actif, comme un écart de conversion. En face, on dote une provision du même montant, 2&nbsp;610 dirhams, parce que la perte est probable et chiffrée, et qu’elle n’est pas encore réalisée. Le produit latent, lui, ne s’écrit pas : si le cours du soir avait grossi la créance, ce gonflement se poserait au passif, toujours comme écart de conversion, et les livres n’en feraient pas un produit. C’est le réflexe de prudence du CGNC. Il n’est pas le réflexe de l’impôt.</p>
<p>Le même soir, une facture d’un fournisseur italien encore impayée se relit avec le cours du soir, comparé au cours du jour où cette facture-là a été enregistrée. Si la dette a maigri, le gonflement latent est du côté du passif. Si la dette a grossi, la maigreur est du côté de l’actif, avec sa provision. On ne compense pas le sac de Lyon et la boucle de Milan sur une seule ligne.</p>
<h2 id="impot">Ce que l’impôt retient, et ce qu’il ne retient qu’une fois</h2>
<p>La société, SARL ou SARL AU, relève de l’impôt sur les sociétés. Le code des impôts ne suit pas la prudence des livres jusqu’au bout.</p>
<p>Le gonflement latent, celui qui est resté au passif et qui n’est pas un produit des livres, est imposable l’année où on le constate. C’est le point des produits financiers, à l’article 9. On l’ajoute sur le pont qui va du résultat des livres au résultat fiscal. Le guide de ce <a href="/fr/guides/passage-resultat-fiscal-is-maroc/">pont</a> décrit le tableau. On n’ajoute pas « un peu », on ajoute le montant de l’écart.</p>
<p>La maigreur latente, celle de l’actif, est déductible l’année où on la constate. C’est le point des charges financières, à l’article 10. Les livres ont déjà une charge : la provision de 2&nbsp;610. L’écart, lui, n’est pas dans le résultat, il est à l’actif. Si l’on déduisait la provision et, une seconde fois, les mêmes 2&nbsp;610, la maigreur compterait deux fois. Sur le pont, on retire l’un des deux passages pour qu’il n’en reste qu’un. Les <a href="/fr/guides/charges-deductibles-i-s-au-maroc/">filtres d’une charge admise</a> ne dispensent pas de cette vérification.</p>
<p>L’année où la banque convertit, on défait l’ajustement de l’arrêté. Le montant déjà ajouté, ou déjà déduit, ne doit pas revenir une seconde fois. Au total des deux années, l’impôt ne garde que l’écart entre le cours du mardi de la facture et le cours de l’avis bancaire.</p>
<p>Ce pont se dépose avec le résultat de la société. En règle ordinaire, le dépôt intervient dans les trois mois qui suivent la date d’arrêté écrite dans les statuts. La page de la <a href="/fr/guides/declaration-is-maroc/">déclaration de ce résultat</a> et le <a href="/fr/guides/simpl-is-ir-tva/">guichet où l’on valide</a> servent à ça. Le <a href="/fr/conseil-fiscal/">conseil fiscal</a> relit le pont. Il n’invente pas un cours.</p>
<p>La <a href="/fr/guides/cotisation-minimale-is-2026/">cotisation plancher</a> est une autre ligne. Une saison creuse ne l’éteint pas. Cette page ne dit pas si un écart latent entre dans cette base : on le vérifie dans le texte de l’année, on ne le devine pas.</p>
<h2 id="avis-banque">Le mardi de l’avis bancaire</h2>
<p>La banque crédite la société au cours 10,92 de l’exemple. 7&nbsp;250 × 10,92 = 79&nbsp;170 dirhams. Face aux 77&nbsp;140 du jour de la facture, la société a reçu 2&nbsp;030 dirhams de plus. Ces 2&nbsp;030 sont définitifs. Ils entrent dans les produits financiers de l’année du virement.</p>
<p>Les livres de cette nouvelle année annulent aussi la provision de 2&nbsp;610, devenue sans objet, et ils retirent l’écart qui était à l’actif. Le pont fiscal de cette année-là retire ce qui avait été déduit au soir de l’arrêté, puisque cette maigreur ne s’est pas produite, et il laisse les 2&nbsp;030. Sur les deux années réunies, le seul écart qui reste est +2&nbsp;030. Pas 2&nbsp;610 en moins et 2&nbsp;030 en plus, additionnés sans défaire le premier.</p>
<p>Si l’avis avait été plus bas que 10,64, la différence définitive aurait été une charge financière, mesurée de la même façon : cours de la pièce contre cours de l’avis. Le cours du soir de l’arrêté ne sert que le temps où la facture est ouverte.</p>
<h2 id="qui-encaisse">Qui encaisse, et sur quel compte</h2>
<p>L’euro de la boutique de Lyon doit arriver sur le compte de la société, dans une banque au Maroc, selon ce que l’Office des Changes permet pour cette vente. Le compte personnel du gérant, même s’il vit à Lyon une partie de l’année, n’est pas ce compte. Le <a href="/fr/guides/compte-bancaire-mre/">compte d’un porteur non résident</a> se prépare au nom de la société. Le <a href="/fr/guides/mre-etranger/">cadre d’une création suivie depuis l’étranger</a> ne transfère pas la recette sur un livret familial.</p>
<p>L’Office des Changes dit quelles entrées et quelles sorties passent par une banque agréée, et quels papiers l’opération exige. Les délais et les plafonds bougent avec l’instruction : on les lit sur le texte de l’année, on ne les recopie pas ici. La page de la <a href="/fr/guides/reglementation-changes-maroc/">réglementation des changes</a>, celle des <a href="/fr/guides/export-biens-services-change-maroc/">ventes de biens et de services vers l’étranger</a>, et celle des <a href="/fr/guides/comptes-devises-maroc/">comptes en devises</a> tiennent ces régimes à part. Un compte en devises, quand l’instruction l’ouvre à un exportateur, ne se crée pas parce qu’un client est étranger.</p>
<p>La banque déclare à l’Office les opérations qu’elle exécute. La société, elle, garde le contrat, la facture, la preuve de sortie ou de prestation, et l’avis. Une <a href="/fr/guides/formule-2-office-des-changes-maroc/">formule propre à certaines opérations</a> ne se signe pas « pour la forme » le jour où le contrôleur la demande.</p>
<p>Payer un styliste établi hors du Maroc n’est pas le miroir, dans les livres, de la même ligne. La <a href="/fr/guides/retenue-a-la-source-sur-prestation-de-service-etrangers-au-maroc/">retenue sur une prestation venue de l’étranger</a> peut s’ajouter. Elle ne se compense pas avec l’écart de change.</p>
<h2 id="autour">Le riad, le salarié, le siège</h2>
<p>Un client qui dort dans la médina et qui règle la nuit en euros n’exporte pas le riad. Le service est utilisé ici. Le mélanger avec le sac qui part à Lyon fausse et la taxe et le dossier de change. La <a href="/fr/guides/tva-au-maroc/">taxe sur la facture</a> se qualifie avant le cours.</p>
<p>L’ouvrière de l’atelier est payée en dirhams. Son bulletin ne bouge pas parce que Lyon a payé en euros. La part sociale part à la <a href="/fr/guides/declaration-cnss-maroc/">Caisse nationale de sécurité sociale</a>, via <a href="/fr/guides/guide-damancom-cnss-maroc/">Damancom</a>. L’écart de change n’est pas une assiette de cotisation.</p>
<p>Le gérant, s’il se rémunère, ne confond pas cette rémunération avec le bénéfice de la société ni avec les 2&nbsp;030 de l’avis bancaire. Le <a href="/fr/guides/gerant-dune-sarl-au-maroc/">statut du gérant</a> et, s’il a encore une activité en nom propre, l’<a href="/fr/guides/ir-professionnel-maroc/">impôt de cette activité</a> se déposent à part. La mise sur pied de la <a href="/fr/guides/creer-une-sarl-maroc/">SARL</a>, vue aussi sur la page <a href="/fr/creation-entreprise/">création d’entreprise</a>, ne choisit pas la devise de facturation.</p>
<p>La <a href="/fr/guides/domiciliation-marrakech/">domiciliation à Marrakech</a> reçoit l’avis bancaire si le siège y est. Le <a href="/fr/domiciliation/">contrat</a> dit qui ouvre le courrier. Elle ne choisit pas le cours, et elle ne remplace pas le compte.</p>
<h2 id="dossier">Ce qu’on pose sur la table avant l’arrêté</h2>
<ul>
<li>Chaque facture en euros encore ouverte, avec le cours du jour où elle a été arrêtée.</li>
<li>Le cours du soir de l’arrêté, noté une fois, et l’écart de chaque pièce, sans compensation.</li>
<li>La provision, égale à la maigreur latente, et le pont qui empêche de la compter deux fois.</li>
<li>Les avis bancaires de l’année, pour les écarts déjà définitifs.</li>
<li>Le nom du compte qui a encaissé, et la personne qui a lu le courrier du siège.</li>
</ul>
<h2 id="questions">Questions après la première facture en euros</h2>
${faqBlock(deviseFaq)}
${cabinet('Apportez une facture encore ouverte et le dernier avis bancaire. Le cabinet refait les trois dates et le pont. Il ne promet pas un cours, ni une autorisation de l’Office.')}`,
    deviseFaq
  )
};
