import {company} from './content.mjs';
import {officialDeliverables, privateAdvice} from './private-status.mjs';
// Keep the source layout, but never transfer another brand's prices, guarantees,
// reviews or software capabilities to Felexia without evidence.
const normalize = value => value.replace(/\s+/g, ' ').trim();
const replacements = new Map(Object.entries({
  'Plateforme N°1 au Maroc': 'Votre cabinet de conseil au Maroc',
  'La plateforme N°1 pour créer et piloter votre société au Maroc, 100% en ligne.': 'Votre cabinet pour créer, structurer et développer votre société partout au Maroc.',
  'Nos partenaires': 'Organismes utiles à vos démarches',
  'Une plateforme,': 'Un cabinet,',
  'Plus de 1000 entreprises accompagnées par Felexia Conseils': 'Un accompagnement adapté à votre projet au Maroc',
  'Plus de 1 000 entrepreneurs nous ont déjà fait confiance': 'Un interlocuteur pour préparer les étapes de votre projet',
  'Satisfait ou remboursé': 'Accompagnement personnalisé',
  'Garantie anti-rejet': 'Préparation de votre dossier',
  'Si votre dossier est refusé par une administration pour une erreur de notre part, nous nous engageons à le corriger ou à vous rembourser.': 'Nous vous aidons à préparer les pièces et à comprendre les demandes de complément des administrations.',
  "Garantie anti-rejet : si votre dossier est refusé par l'administration, nous vous remboursons": 'Les pièces et formalités sont examinées avec vous avant le dépôt de votre dossier',
  "Créez votre société sans déplacement, sans paperasse.": 'Créez votre société avec un accompagnement clair.',
  'Création 100% en ligne': 'Votre projet, étape par étape',
  'Toutes les démarches se font à distance : dépôt du dossier, signature électronique et suivi en temps réel.': 'Présentez votre projet en ligne. Le cabinet vous précise les pièces, signatures et démarches nécessaires.',
  'Sans déplacement': 'Échanges à distance',
  '100% en ligne, depuis chez vous.': 'Un premier échange depuis chez vous.',
  'Une prise en charge complète': 'Des démarches coordonnées',
  "Dossier pris en charge de A à Z : Certificat négatif, statuts, RC, IF, ICE, CNSS… nous gérons l'ensemble des démarches administratives pour vous.": "Nous vous conseillons sur l'organisation juridique, sociale et fiscale de votre projet, et nous vous accompagnons dans la préparation de votre dossier, sans nous substituer à l'administration.",
  'Certificat négatif, statuts, RC, IF, ICE, CNSS : nous définissons avec vous les formalités et le périmètre de notre accompagnement.': "Nous vous conseillons sur l'organisation juridique, sociale et fiscale de votre projet, et nous vous accompagnons dans la préparation de votre dossier, sans nous substituer à l'administration.",
  'Une plateforme pensée pour les entrepreneurs marocains et MRE qui veulent aller vite, sans sacrifier la conformité.': 'Un accompagnement pensé pour les entrepreneurs marocains, MRE et investisseurs qui souhaitent structurer leur projet.',
  'Forfait tout inclus, zéro frais cachés. Vous savez exactement ce que vous payez avant de démarrer.': 'Un devis détaille le périmètre de la mission, les honoraires et les frais à prévoir avant votre engagement.',
  'Tarif transparent': 'Un devis détaillé',
  "Les documents sont rédigés par nos juristes, conformes à la législation marocaine.": 'Les documents et pièces nécessaires sont examinés selon les besoins de votre projet.',
  "Un parcours linéaire, sans paperasse, suivi par un juriste dédié jusqu'à l'obtention du Registre du Commerce.": 'Un parcours organisé avec votre interlocuteur, de la préparation des pièces aux formalités d’immatriculation.',
  'Signature électronique conforme et sécurisée dans notre plateforme, sans déplacement.': 'Nous vous indiquons les signatures et éventuelles procurations requises pour votre dossier.',
  'Délai moyen': 'Calendrier du projet',
  'Société livrée en 10 jours': 'Délais précisés selon votre dossier',
  'Délai moyen : 10 jours': 'Calendrier défini selon les formalités',
  'Une adresse à Casablanca,': 'Une adresse professionnelle,',
  'Adresse de prestige': 'Votre siège social',
  'Une adresse reconnue par les administrations, idéale pour vos statuts, votre RC et votre banque.': 'Étudions la solution de siège social adaptée à votre activité et aux formalités de création.',
  'Réception au nom de votre société, scan en temps réel, alerte WhatsApp et e-mail à chaque pli.': 'Les modalités de réception, de transmission et de récupération du courrier sont précisées dans l’offre retenue.',
  'Contrat de domiciliation respectant la réglementation marocaine, transmis dans la demi-journée.': 'Les modalités, pièces et délais du contrat sont étudiés avec vous avant votre engagement.',
  "Centre d'affaires moderne": 'Accompagnement partout au Maroc',
  "Que vous soyez marocain, MRE ou étranger, vous pouvez créer votre société au Maroc, 100% à distance.": 'Entrepreneur marocain, MRE ou investisseur étranger : nous étudions votre projet au Maroc et les formalités adaptées à votre situation.',
  'Procédure entièrement en ligne': 'Premier échange et demande en ligne',
  'Signature électronique sécurisée': 'Modalités de signature expliquées',
  'Accompagnement par un juriste dédié': 'Un interlocuteur pour votre projet',
  'Domiciliation professionnelle incluse': 'Solution de domiciliation à étudier',
  'Suivi du dossier en temps réel': 'Suivi avec votre interlocuteur',
  "Dossier complet prêt pour l'ouverture du compte bancaire": 'Préparation des pièces pour vos démarches bancaires',
  "Notre équipe de formalistes vous accompagne avant, pendant et après la création — sans rendez-vous physique obligatoire, sans paperasse.": 'Notre cabinet vous accompagne avant, pendant et après la création, selon la mission définie avec vous.',
  "Toutes les démarches sont centralisées sur une seule plateforme": 'Les étapes et les pièces à réunir sont coordonnées avec votre interlocuteur',
  "Créer votre SARL rapidement !": 'Préparez la création de votre SARL.',
  "Faites ce que vous aimez faire, on s'occupe du juridique.": 'Concentrez-vous sur votre activité avec un accompagnement pour vos formalités.',
  'Notre équipe vous répond rapidement.': 'Parlons de votre projet.',
  'Réponse rapide pendant les heures ouvrées': 'Échangez directement avec le cabinet',
  'Scan des courriers en temps réel': 'Numérisation du courrier selon les modalités fixées dans votre contrat',
  'Notification immédiate par WhatsApp et e-mail': 'Transmission du courrier par le canal choisi avec vous au contrat',
  'Réception et gestion du courrier au nom de votre société': 'Réception du courrier au nom de votre société',
  'Mise à disposition sécurisée des documents': 'Remise des documents selon les modalités fixées dans votre contrat',
  'Domiciliation incluse dès la création': 'Domiciliation à prévoir selon votre projet',
  'Ce que comprend la domiciliation': 'Ce que prévoit votre contrat de domiciliation',
  'Une domiciliation professionnelle à Casablanca': 'Une domiciliation adaptée à votre activité',
  'Adresse professionnelle reconnue': 'Adresse professionnelle adaptée au projet',
  'Réception et gestion du courrier': 'Organisation de votre courrier',
  'Conforme à la réglementation marocaine': 'Formalités et pièces à examiner',
  'Domiciliation à travers tout le Maroc.': 'Un projet d’implantation au Maroc.',
  'Casablanca · Maarif': 'Projet à Casablanca',
  'Rabat · Agdal': 'Projet à Rabat',
  'Marrakech · centre-ville': 'Projet à Marrakech',
  'Laâyoune · centre-ville': 'Projet à Laâyoune',
  'Aucun poste ouvert pour le moment — vous pouvez nous envoyer une candidature spontanée.': 'Vous pouvez présenter une candidature spontanée au cabinet.',
  'Aucun poste ne correspond exactement ?': 'Vous souhaitez nous présenter votre expérience ?',
  'Des démarches 100 % dématérialisées': 'Des démarches préparées avec vous',
  'Création de société 100 % en ligne, sans déplacement': 'Préparation de votre dossier de création avec le cabinet',
  'Domiciliation premium avec gestion et scan du courrier en temps réel': 'Domiciliation et modalités de courrier à étudier',
  'On gère toute la création de ta SARL AU, sans déplacement': 'Préparez votre création de SARL AU avec le cabinet',
  '3. Signature électronique des documents': '3. Signature des documents',
}));

const metadata = {
  '/': ['Felexia Conseils | Création et accompagnement d’entreprise au Maroc', 'Felexia Conseils accompagne votre création d’entreprise, vos formalités, votre implantation et votre développement partout au Maroc. Présentez votre projet.'],
  '/creation-entreprise': ['Création d’entreprise au Maroc | Felexia Conseils', 'Préparez la création de votre société au Maroc avec Felexia Conseils : choix de la structure, pièces, formalités et accompagnement sur devis.'],
  '/domiciliation': ['Domiciliation d’entreprise au Maroc | Felexia Conseils', 'Étudiez une solution de domiciliation adaptée à votre activité au Maroc. Felexia Conseils vous accompagne dans les démarches et la préparation de votre dossier.'],
  '/tarif/creation': ['Offres de création d’entreprise sur devis | Felexia Conseils', 'Comparez les périmètres d’accompagnement à la création d’entreprise et demandez un devis adapté à votre projet au Maroc auprès de Felexia Conseils.'],
  '/tarif/domiciliation': ['Domiciliation sur devis au Maroc | Felexia Conseils', 'Demandez une proposition de domiciliation adaptée à votre entreprise. Les services, la durée et les modalités sont précisés dans votre devis Felexia Conseils.'],
  '/contact': ['Contactez Felexia Conseils | Votre projet au Maroc', 'Contactez Felexia Conseils par téléphone, WhatsApp, courriel ou formulaire pour préparer votre projet au Maroc ou organiser un rendez-vous au cabinet.'],
  '/rejoignez-nous': ['Candidature spontanée | Felexia Conseils', 'Présentez votre expérience et votre candidature spontanée à Felexia Conseils, cabinet de conseil et d’accompagnement des entreprises au Maroc.'],
};

function rewriteText($, selector, transform) {
  $(selector).find('*').addBack().contents().filter((_, node) => node.type === 'text').each((_, node) => { node.data = transform(node.data); });
}

function setParagraphs($, selector, pattern, replacement) {
  $(selector).filter((_, el) => pattern.test(normalize($(el).text()))).each((_, el) => $(el).text(typeof replacement === 'function' ? replacement($(el).text()) : replacement));
}

export function adaptReferenceContent($, route) {
  const isGuide = route.startsWith('/guides/');
  // Bank marks and Google scores are not evidence of a Felexia integration/review.
  $('footer img').filter((_, el) => /^(CMI|Mastercard|Visa)$/i.test($(el).attr('alt') || '')).closest('div.flex.items-center').remove();
  $('a[aria-label]').filter((_, el) => /avis Google|\b4[,.]9\s*\/\s*5/i.test($(el).attr('aria-label'))).remove();
  $('footer a').filter((_, el) => /Laisser un avis Google/i.test($(el).text())).remove();

  $('img').filter((_, el) => /\/logos\/confiance\//.test($(el).attr('src') || '')).remove();
  rewriteText($, 'body', value => {
    let result = replacements.get(normalize(value)) ?? value;
    if(normalize(result)==='Notre adresse à Casablanca')result='Adresse du cabinet';
    if(result.includes('Résidence Al Ihssane')&&/Route de l['’]Oasis/.test(result))result=company.address;
    result = result.replace(/un juriste Felexia Conseils|un juriste dédié|nos juristes|par un juriste/gi, match => /^nos/i.test(match) ? 'les membres de notre équipe' : /^par/i.test(match) ? 'par le cabinet' : /^Un/.test(match) ? 'Un interlocuteur du cabinet' : 'un interlocuteur du cabinet');
    result = result.replace(/,?\s*en moyenne en moins d['’]une heure(?: pendant les jours ouvrés)?\.?/gi, '.')
      .replace(/vous répond —\s*\./g, 'vous accompagne.')
      .replace(/(?:dans|sur) notre plateforme/gi, 'avec notre cabinet');
    if (!isGuide) result = result.replace(/domiciliation à Casablanca/gi, 'domiciliation au Maroc')
      .replace(/création d['’]entreprise 100\s*% en ligne/gi, 'création d’entreprise accompagnée')
      .replace(/clair, rapide et 100\s*% en ligne/gi, 'clair et adapté à votre situation');
    return result;
  });

  // The source carousel combines administrations and private commercial brands.
  if (route === '/') {
    $('main img').filter((_, el) => /Auditia|cashplus|cozone|telecontact|Yealead/i.test($(el).attr('alt') || '')).parent().remove();
    $('main h2').filter((_, el) => /Pourquoi nos clients ne reviennent pas en arrière|Des entrepreneurs comme vous/.test($(el).text())).closest('section').remove();
    setParagraphs($, 'main p', /Création d'entreprise, domiciliation/, 'Création d’entreprise, domiciliation et accompagnement des entrepreneurs : un cabinet pour votre projet partout au Maroc.');
    setParagraphs($, 'main p', /Domicilier votre société aux/, 'Étudions ensemble la solution de domiciliation adaptée à votre société et à votre lieu d’implantation au Maroc.');
  }

  // Preserve offer cards and their hierarchy, with project-specific quotations.
  if (route.startsWith('/tarif/')) {
    $('main span').filter((_, el) => /^\d[\d.,\s]*$/.test($(el).text()) && /MAD/.test($(el).parent().text())).each((_, el) => {
      const price = $(el); price.text('Sur devis'); price.siblings().remove();
    });
    rewriteText($, 'main', value => {
      const v = normalize(value);
      if (/^Acompte de/.test(v)) return 'Périmètre et modalités précisés dans votre devis';
      if (/^Soit \d+ MAD/.test(v)) return 'Selon votre projet et les services retenus';
      if (/^\d+ MAD d['’]économie/.test(v)) return 'Une proposition adaptée à la durée souhaitée';
      if (/^Économisez \d+%/.test(v)) return 'Projet à étudier';
      if (v === 'INCLUS') return 'À étudier';
      if (v === 'Recommandé') return 'Projet complet';
      if (v === 'Meilleur rapport qualité prix') return 'Pour structurer votre projet';
      if (v === '12 mois de domiciliation offerts') return 'Étude de votre besoin de domiciliation';
      if (v === '24 mois de domiciliation') return 'Domiciliation selon votre projet';
      if (v === 'Protection de la marque (2 classes incluses)') return 'Protection de marque : périmètre à définir';
      if (/^Tous nos prix sont affichés TTC/.test(v)) return 'Les honoraires, frais administratifs, services et modalités de règlement sont précisés dans un devis avant votre engagement.';
      return value;
    });
    $('main a[href*="/create/"]').text('Demander un devis').attr('href', '/fr/contact/?service=' + (route.endsWith('domiciliation') ? 'domiciliation' : 'creation-entreprise'));
    if (route.endsWith('creation')) {
      setParagraphs($, 'main p', /^Trois formules transparentes/, 'Trois périmètres d’accompagnement pour préparer votre création d’entreprise. Les prestations retenues sont confirmées après étude de votre projet.');
      const pack = name => $('main article').filter((_, el) => $(el).find('h1,h2,h3,h4').toArray().some(node => $(node).text().trim() === name));
      for (const name of ['Pack Essentiel', 'Pack Pro', 'Pack Premium']) pack(name).children('div').filter((_, el) => /^mt-6 border-t/.test($(el).attr('class') || '')).remove();
      const unify = article => {
        const highlights = article.children('ul').eq(0);
        const services = article.children('ul').eq(1);
        const icon = services.children('li').first().children('span').first();
        const textClass = services.children('li').first().children('span').eq(1).attr('class');
        highlights.children('li').each((_, li) => {
          const item = $(li);
          item.children('span').first().replaceWith(icon.clone());
          item.find('span').filter((_, el) => /font-semibold/.test($(el).attr('class') || '')).attr('class', textClass);
        });
        const spacing = highlights.attr('class');
        services.prepend(highlights.children('li'));
        highlights.remove();
        services.attr('class', spacing);
      };
      for (const name of ['Pack Essentiel', 'Pack Pro', 'Pack Premium']) unify(pack(name));
      const bulletin = article => article.find('li').filter((_, el) => normalize($(el).text()) === 'Publication au Bulletin Officiel');
      const appendServices = (article, labels) => {
        const anchor = bulletin(article);
        for (const label of labels) {
          const item = anchor.clone();
          item.find('span').last().text(label);
          anchor.parent().append(item);
        }
      };
      appendServices(pack('Pack Pro'), ['Création de logo', 'Charte graphique', 'Carte de visite']);
      const premiumAnchor = bulletin(pack('Pack Premium'));
      const premiumItem = premiumAnchor.clone();
      const premiumLabel = premiumItem.find('span').last().empty();
      for (const [text, separator] of [['Application de gestion de l’entreprise', ''], ['Vente', ' : '], ['Achat', ' • '], ['Stock', ' • '], ['CRM', ' • ']]) {
        if (separator) premiumLabel.append($('<span></span>').text(separator));
        premiumLabel.append($('<span></span>').text(text));
      }
      premiumAnchor.parent().append(premiumItem);
    } else {
      $('main h1').html('Une adresse professionnelle<br><span class="text-brand-ocean">adaptée à votre projet.</span>');
      setParagraphs($, 'main p', /^Domiciliation d'entreprise/, 'Étudiez les modalités de domiciliation, la durée et l’organisation du courrier avec votre interlocuteur. Chaque proposition fait l’objet d’un devis.');
    }
  }

  if (route === '/creation-entreprise') {
    rewriteText($, 'main', value => value
      .replace(/jusqu['’]à l['’]obtention du Registre du Commerce/gi, 'pour préparer votre dossier. Le registre de commerce est délivré par l’organisme compétent, pas par le cabinet')
      .replace(/Nous finalisons les démarches administratives et vous recevez votre dossier complet\.?/gi, 'Nous vous conseillons et vous accompagnons dans la préparation de votre dossier.')
      .replace(/Votre société est créée/gi, 'Votre dossier se prépare avec le cabinet')
      .replace(/Notre processus en ligne vous guide de la complétion du formulaire à l['’]immatriculation, assurant une transition fluide\.?/gi, 'Nous vous conseillons et vous accompagnons dans la préparation de votre dossier, sans nous substituer à l’administration.')
      .replace(/Remplissez votre dossier en ligne en quelques minutes\.?/gi, 'Présentez votre projet au cabinet. Nous précisons ensuite les pièces à réunir.')
      .replace(/Délai moyen\s*:\s*10 jours/gi, 'Le calendrier dépend de votre dossier et des organismes')
      .replace(/gère toutes les démarches administratives\s*:\s*certificat négatif[\s\S]*$/gi, 'vous conseille et vous accompagne dans la préparation de votre dossier. Les organismes publics instruisent les formalités.'));
    $('main details').each((_, el) => {
      const question = $(el).find('summary').text();
      const answer = $(el).children().not('summary');
      if (/Combien de temps/.test(question)) answer.text('Le calendrier dépend de la forme juridique, des pièces disponibles et du traitement des administrations. Le cabinet vous précise les étapes et les délais estimés pour votre situation.');
      if (/Faut-il se déplacer/.test(question)) answer.text('Le premier échange et la préparation du dossier peuvent commencer à distance. Les signatures, procurations ou présences éventuellement requises sont précisées selon votre situation.');
      if (/Quel est le tarif/.test(question)) answer.text('L’accompagnement est proposé sur devis, après étude de votre projet. Les honoraires, frais et prestations sont précisés avant votre engagement.');
      if (/MRE ou étranger/.test(question)) answer.text('Le cabinet accompagne les MRE et investisseurs étrangers dans l’étude de leur projet au Maroc. Les pièces et formalités dépendent de la structure, de l’activité et de la situation des associés.');
    });
  }

  if (route === '/domiciliation') {
    $('main img').first().attr('class', 'felexia-office-photo').removeAttr('style').parent().removeClass('aspect-[4/3]');
    // Preserve the full photographs instead of stretching landscape images into
    // the source's narrow auto-placed grid tracks or a full-height split panel.
    const officeCollage = $('main div.grid').filter((_, el) => ($(el).attr('class') || '').includes('grid-rows-12'));
    officeCollage.attr('class', 'felexia-office-collage');
    officeCollage.children('div').each((i, el) => {
      $(el).attr('class', `felexia-office-frame ${i === 0 ? 'primary' : 'secondary'}`);
      $(el).find('img').attr('class', 'felexia-office-photo').removeAttr('style');
    });
    $('main h2').filter((_, el) => /Domiciliation.*Création/.test(normalize($(el).text()))).each((_, el) => {
      const split = $(el).closest('div.grid');
      split.addClass('felexia-domiciliation-combo');
      const media = split.children('div').last();
      media.addClass('felexia-combo-media');
      media.children('img').attr('class', 'felexia-combo-photo').removeAttr('style');
      media.children('div').addClass('felexia-combo-caption');
    });
    $('main h1').html('Domiciliation d’entreprise<br><span class="text-brand-ocean">au Maroc.</span>');
    setParagraphs($, 'main h2', /Une domiciliation professionnelle à Casablanca/, 'Une domiciliation adaptée à votre activité');
    setParagraphs($, 'main p', /^à Résidence|^Une adresse professionnelle reconnue,|^Résidence.*situé sur la Route/, 'Étudions votre besoin de siège social et les modalités de domiciliation adaptées à votre entreprise.');
    $('main h1').parent().children('p').first().text('Une adresse professionnelle pour votre projet au Maroc.');
    setParagraphs($, 'main p', /^Notre adresse principale/, 'Felexia Conseils accompagne les projets d’implantation partout au Maroc. Les solutions de domiciliation sont étudiées selon votre activité et la ville souhaitée.');
    setParagraphs($, 'main p', /^Felexia Conseils peut aussi gérer/, 'La domiciliation peut être étudiée dans le cadre de votre projet de création d’entreprise. Son périmètre et ses modalités sont précisés dans votre proposition.');
    const answers = [
      'La domiciliation permet de disposer d’une adresse administrative et juridique pour une société. Le choix de cette adresse et les pièces justificatives sont étudiés selon l’activité et les formalités à réaliser.',
      'Les modalités de réception, de numérisation, de transmission et de récupération du courrier doivent être précisées dans l’offre et le contrat de domiciliation retenus.',
      'Vous pouvez nous présenter votre projet à distance. Nous vous indiquons ensuite les pièces, signatures ou éventuelles présences nécessaires selon votre situation.',
      'Nous étudions les projets dans tout le Maroc. Contactez le cabinet avec votre ville souhaitée pour connaître les possibilités de domiciliation adaptées à votre activité.',
      'Le calendrier dépend de votre dossier et de la solution retenue. Les pièces nécessaires et les délais estimés vous sont précisés avant votre engagement.',
    ];
    $('main details').each((i, el) => { if (answers[i]) $(el).children().not('summary').text(answers[i]); });
  }

  if (route === '/contact') {
    $('main h2,main h3').filter((_, el) => /Laisser un avis Google|^Horaires$/.test($(el).text())).parent().remove();
    setParagraphs($, 'main p', /Nos locaux se trouvent à Maarif/, 'Le cabinet vous reçoit sur rendez-vous à Marrakech. Nous accompagnons également vos projets dans tout le Maroc par téléphone, WhatsApp et courriel.');
    $('main a').filter((_, el) => normalize($(el).text()) === 'Prendre rendez-vous').attr('href', '/fr/rendez-vous/');
  }

  if (route === '/rejoignez-nous') {
    setParagraphs($, 'main p', /^Chez Felexia Conseils, nous avons créé la première plateforme/, 'Felexia Conseils accompagne les entrepreneurs et investisseurs dans la création, la structuration et le développement de leur activité au Maroc.');
    setParagraphs($, 'main p', /équipe ambitieuse en pleine croissance/, 'Vous souhaitez contribuer à l’accompagnement des entrepreneurs ? Présentez-nous votre expérience et les missions qui vous intéressent.');
    setParagraphs($, 'main p', /Nous gardons votre dossier/, 'Vous pouvez adresser une candidature spontanée au cabinet en présentant votre expérience et les missions recherchées. Aucune ouverture de poste n’est annoncée sur cette page.');
  }

  if (isGuide) {
    // Leave educational explanations and statutory fees intact. Only paragraphs
    // advertising the source company's operations are adapted.
    $('main p,main li').each((_, el) => {
      if ($(el).find('p,li').length) return;
      const value = normalize($(el).text());
      const ownedClaim = /Felexia Conseils|notre (?:plateforme|solution de signature)|nos (?:juristes|formalistes|bureaux partenaires)|votre dossier en ligne|Scan de vos courriers en temps réel|Installez votre siège social|Un contrat de domiciliation.*demi.journée/i.test(value);
      if (!ownedClaim) return;
      if (/signature électronique|100\s*%\s*(?:en ligne|à distance)|sans (?:aucun )?déplacement|sans que tu aies à te déplacer|entièrement en ligne|plateforme|dossier en ligne|temps réel|délai moyen.*10 jours|réseau de partenaires|bureaux partenaires|domiciliation de prestige|Oasis|Route de l['’]Oasis|domiciliation.*Casablanca|services digitaux complets|demi.journée/i.test(value)) {
        if (/domiciliation|courrier|adresse.*siège/.test(value)) $(el).text('Felexia Conseils étudie avec vous la solution de domiciliation adaptée à votre activité et à la ville souhaitée. L’adresse proposée, les services, les modalités de courrier et les coûts sont précisés dans le devis et le contrat retenus.');
        else if (/signature/.test(value)) $(el).text('Les modalités de signature, de légalisation ou de procuration sont déterminées selon les documents et votre situation. Felexia Conseils vous indique les formalités à prévoir pour votre dossier.');
        else if (/délai moyen/.test(value)) $(el).text('Les délais dépendent des pièces disponibles et du traitement des administrations. Felexia Conseils précise avec vous les étapes et le calendrier estimé de votre projet.');
        else $(el).text('Felexia Conseils vous accompagne dans la préparation de votre création d’entreprise au Maroc. Vous pouvez présenter votre projet à distance ; le cabinet vous précise ensuite les pièces, formalités et modalités adaptées à votre situation.');
      }
      if (/Expert Felexia Conseils en création.*Publié le/.test(value)) $(el).text('Ressource informative sur la création d’entreprise et les formalités au Maroc.');
    });
    setParagraphs($, 'main h2,main h3,main h4', /La solution Felexia Conseils.*domiciliation de prestige/, 'La domiciliation adaptée à votre projet');
  }

  if (!isGuide) {
    $('main li').each((_, el) => { if (officialDeliverables.has(normalize($(el).text()))) $(el).remove(); });
    // Une seule fois par page, centrée sous la grille : la répéter sous chaque pack sonnait défensif (audit 30/11).
    const offerArticles = $('main article').filter((_, article) => $(article).find('li').length > 0);
    if (offerArticles.length && !$('main').text().includes(privateAdvice.fr)) {
      const sentence = `<p class="mt-8 text-sm leading-relaxed text-center felexia-private-advice">${privateAdvice.fr}</p>`;
      const grid = offerArticles.last().parents('ul,ol').filter((_, el) => /\bgrid\b/.test($(el).attr('class') || '')).first();
      (grid.length ? grid : offerArticles.last().parent()).after(sentence);
    }
    $('main ul').filter((_, el) => !$(el).children('li').length).each((_, el) => { $(el).replaceWith(`<p>${privateAdvice.fr}</p>`); });
  }
  const values = metadata[route];
  const title = values?.[0] || $('title').text();
  const description = values?.[1] || ($('meta[name="description"]').attr('content') || '').replace(/100\s*%\s*en ligne/gi, 'avec un accompagnement adapté').replace(/sans déplacement/gi, 'selon votre situation');
  $('title').text(title);
  $('meta[name="description"]').attr('content', description);
  return { title, description };
}
