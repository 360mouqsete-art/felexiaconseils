# Guides français et similarité textuelle

Mesure du 2026-12-15, mise à jour après le trente et unième lot de réécritures. Chaque guide français a été rapproché, quand un article de référence existait, du texte déjà apparié. Le corps comparé exclut le menu, le pied de page et l’encadré d’auteur.

## Méthode

Le score est un indice de Jaccard sur des suites de 5 mots. Le texte est passé en minuscules, les accents et la ponctuation sont retirés. L’indice vaut le nombre de suites communes, divisé par le nombre de suites distinctes présentes dans l’un ou l’autre texte. 0 signifie qu’aucune suite de 5 mots n’est commune. 1 signifie que les suites sont les mêmes.

Deux contrôles accompagnent le score, sans servir de seuil : le Jaccard sur des suites de 8 mots, et la part des suites de 5 mots du guide retrouvées dans l’article de référence. Deux articles du même sujet peuvent partager des mots sans partager des phrases.

## Seuil retenu : 0,20

Un guide publié dont le Jaccard à 5 mots atteint **0,20** est traité comme un quasi-doublon. À ce niveau, la part des suites du guide retrouvées dans la référence reste d’environ 0,36 ou plus, et le Jaccard à 8 mots reste d’environ 0,15. Ce sont des phrases reprises.

Une réécriture n’est retirée du noindex que si son score repasse **sous 0,10**. Les guides déjà très reformulés avant ce chantier (facturation électronique 0,032, jours fériés 0,014, pages de villes) montrent que l’indice ne classe pas un simple voisinage de sujet comme un doublon.

## Ce que la mesure dit

| Ensemble | Nombre |
|---|---:|
| Guides examinés | 360 |
| Dont guides importés, chacun avec un article de référence | 300 |
| Comparaisons chiffrées fiables | 302 |
| Guides publiés avec un score fiable | 249 |
| Guides publiés à 0,20 ou plus, avant réécriture | 229 |
| Dont score d’au moins 0,80 avant réécriture | 49 |
| Réécrits, score sous 0,10, noindex retiré | 132 |
| Encore en noindex, follow, hors sitemap | 97 |

Les pages non publiées ne reçoivent pas de balise nouvelle : elles ne sont déjà plus servies. Les lignes marquées `arabic-page-not-scored-as-french` ou `thin-french-extract` ne prouvent pas qu’un guide est original.

## Réécritures

Cent trente-deux guides ont été réécrits en français : autre plan, cas à Marrakech, SARL ou SARL AU, auto-entrepreneur, investisseurs MRE, fiscalité, CNSS ou domiciliation selon le sujet, étapes et questions. Les taux qui bougent ne sont pas recopiés. Les durées de la période d’essai, le plancher de capital de la société anonyme, l’absence de plancher chiffré pour le capital d’une SARL, la majorité des trois quarts des parts pour modifier les statuts d’une SARL, le délai de six mois pour l’assemblée annuelle d’une société anonyme, le seuil de 183 jours de présence pour une personne sans foyer permanent, le délai de huit jours pour entendre le salarié et les quarante-huit heures pour notifier une rupture pour faute grave, le délai ordinaire de trois mois après la clôture pour déposer le résultat d’une société, et les taux d’impôt sur les sociétés repris ici sont ceux du Code du travail, de la loi sur la société à responsabilité limitée, de la loi sur la société anonyme, du code des impôts, ou ceux déjà indiqués par l’administration fiscale dans le site. Aucun autre cabinet n’est nommé. Le contact dans le corps est « Téléphone/WhatsApp : 06 61 40 03 52 ». L’ancienneté est « expérience depuis 2013 ». Les dix guides du troisième lot et les vingt guides des quatrième, cinquième, sixième et septième lots n’ont pas de page anglaise ni arabe. Le guide du huitième lot, `simpl-is-ir-tva`, n’en a pas non plus. Le guide du neuvième lot, `operations-en-monnaies-etrangeres`, non plus. Le guide du dixième lot, `brevet-dinvention-propriete-intellectuelle`, non plus. Les délais repris pour ce guide, vingt ans à partir du jour de la remise, publication après dix-huit mois, un mois pour les droits de dépôt et de recherche, trois mois pour compléter le dossier, priorité de douze mois, six mois de plus pour l’échéance et trois mois pour demander la restauration, sont ceux de la loi 17-97. Les comptes 2210, 2220, 2822, 61922, 61371 et 7126 sont ceux du plan comptable. Les 54 600 dirhams et les 6 dirhams par litre sont un exemple d’arithmétique. Le guide du onzième lot, `sasu-maroc`, non plus. Les articles 43-1 à 43-15 cités sont ceux du titre III bis de la loi 5-96, ajoutés par la loi 19-20. Le quart à verser et le délai de trois ans, l’amende de 2 000 à 10 000 dirhams et celle de 100 000 dirhams sont ceux de ces articles. L’exclusion de l’article 6 de la loi sur la société anonyme, la libération intégrale des parts d’une SARL, le dépôt dans les huit jours, les trois quarts pour une cession à un tiers, le gérant personne physique et le mandat de trois ans à défaut de clause, ainsi que l’interdiction pour une SARL à une personne d’avoir pour seule associée une autre SARL à une personne, sont ceux de la loi sur la SARL. Les 8 000 dirhams, les 80 actions, les 2 000 dirhams et les 30 actions sont un exemple d’arithmétique. Le guide du douzième lot, `ompic-au-maroc`, non plus. Les quatre-vingt-dix jours pour faire inscrire le nom, la raison, la dénomination ou l’enseigne, les trois ans sans usage de cette inscription, les trois mois pour requérir l’immatriculation, l’amende de 1 000 à 5 000 dirhams et les deux mois pour régulariser, les dix années de la marque, les six mois avant la fin et les six mois encore ouverts après, les deux mois pour former opposition, les deux mois pour répondre, les six mois pour que l’office statue et les cinq ans sans usage sérieux, sont ceux du code de commerce et de la loi 17-97. La dispense d’immatriculation de l’auto-entrepreneur est celle de l’article 2 de la loi 114-13. Le recours contre la décision d’opposition est celui de la cour d’appel de commerce de Casablanca, article 148.5. Les comptes 2220, 61922 et 2822 sont ceux du plan comptable. Les 4 000 dirhams et les 400 dirhams sont un exemple d’arithmétique. Les droits de l’office ne sont pas recopiés. Le guide du treizième lot, `convention-fiscale-maroc-france`, non plus. Le traité signé à Paris le 29 mai 1970, modifié par l’avenant du 18 août 1989, le plafond de 15 % du brut pour les dividendes quand le destinataire les reçoit pour lui-même, la dispense de retenue en France sur les dividendes d’une société dont le siège est en France lorsqu’ils sont imposables au Maroc au nom de ce destinataire, le crédit forfaitaire de 25 % pour les dividendes de source marocaine et son exclusion quand ni l’impôt des personnes ni celui des sociétés ne frappe ces dividendes avant redistribution, les plafonds de 15 % et de 10 % sur les intérêts, les plafonds de 5 % et de 10 % sur les redevances, les crédits forfaitaires de 10 % réservés aux emprunts d’organismes spécialisés et aux redevances de brevets payées par une personne dont le domicile est au Maroc, les cent quatre-vingt-trois jours de l’article 18 pour l’emploi temporaire, les six mois du chantier de montage, et les six mois de l’article 31, sont ceux du traité. Les 40 000 dirhams, les 4 000 dirhams, les 6 000 dirhams, les 8 000 dirhams, les 10 000 dirhams, les 3 000 dirhams, les 20 000 dirhams, les 1 000 dirhams, les 2 000 dirhams, les 12 000 dirhams et les 800 dirhams sont un exemple d’arithmétique. Le pourcentage réellement retenu par le code marocain l’année du paiement n’est pas recopié. Le guide du quatorzième lot, `consultant-fiscal-junior-maroc`, n’a pas de page anglaise ni arabe. Le délai ordinaire de trois mois après la clôture pour déposer le résultat d’une société est celui déjà indiqué pour les autres réécritures. Les taux de taxe, d’impôt et de cotisation, ainsi que le plafond du statut de la personne seule, ne sont pas recopiés. Le guide du quinzième lot, `is-deficits-reportables`, n’a pas de page anglaise ni arabe. Les quatre exercices qui suivent l’exercice déficitaire, l’exception de durée pour la fraction correspondant aux amortissements de l’article 10 (I-F-1°-b), le hors-champ de cette exception pour les non-valeurs de l’article 10 (I-F-1°-a), la perte du droit de déduire une dotation non inscrite, le dépôt dans les trois mois, l’état explicatif, les quinze jours et l’amende de 2 000 dirhams, le plancher dû même sans bénéfice, l’exonération de trente-six mois et la butée de soixante mois, ainsi que l’interdiction, sous le régime de l’article 162, de reporter les déficits cumulés autres que ceux des amortissements, sont ceux du code des impôts. Les 180 000, 110 000, 25 000, 45 000, 70 000, 40 000 et 30 000 dirhams sont un exemple d’arithmétique. Les taux du plancher et de l’impôt ne sont pas recopiés. Le guide du seizième lot, `taxe-sur-la-valeur-ajoutee-tva-au-maroc`, n’a pas de page anglaise ni arabe. Le champ de l’article 87, le lieu de l’article 88, les dispenses des articles 91 et 92, l’encaissement et l’option des débits de l’article 95, la naissance du droit à déduction et le délai d’une année de l’article 101, la conservation de soixante mois et de dix années de l’article 102, le report du crédit et les cadres de remboursement des articles 103 et 103 bis, le million de dirhams et le 31 janvier de l’article 108, le dépôt électronique avant la fin du mois ou du premier mois du trimestre des articles 110 et 111, le seuil de deux millions de dirhams de l’article 89 pour certains commerçants, et les trente jours de l’option des débits, sont ceux du code des impôts. Les 18 400, 11 200, 1 500, 5 700 et 40 000 dirhams sont un exemple d’arithmétique. Les taux de la taxe ne sont pas recopiés. Le guide du dix-septième lot, `commissariat-a-la-transformation`, n’a pas de page anglaise ni arabe. L’article 36 de la loi 17-95, les articles 2, 75 et 87 de la loi 5-96, l’article 43-2 ajouté par la loi 19-20, l’exclusion de l’article 36 pour la forme à actions simplifiée, le plancher de cinq actionnaires, les capitaux de 300 000 et 3 000 000 de dirhams, les huit jours au siège, et les articles 216 et 219 pour la sortie d’une société anonyme, sont ceux des textes consolidés. Les 120 000, 410 000, 300 000, 180 000, 250 000 et 200 000 dirhams sont un exemple d’arithmétique. Les honoraires de la mission ne sont pas recopiés. Le guide du dix-huitième lot, `heures-supplementaires-maroc`, n’a pas de page anglaise ni arabe. Les 2 288 heures et les 44 heures des activités non agricoles, les 2 496 heures des activités agricoles, les dix heures de l’article 184, les articles 196 à 203, les taux de 25 %, 50 % et 100 %, les horloges de 6 heures, 21 heures, 5 heures et 20 heures, le repos d’au moins vingt-quatre heures, les articles 217 et 223 à 226 pour le jour de fête, l’amende de 300 à 500 dirhams et le plafond de 20 000 dirhams, ainsi que les articles 370 à 373 sur le bulletin et le livre de paie, sont ceux du Code du travail. Les 80 heures, les 20 heures, le plafond de 100 heures, la journée agricole de 8 heures ou de 10 heures, l’information de l’inspection et l’affichage sont ceux du décret n° 2-04-570. L’exclusion des gardiens des entreprises de gardiennage hors des heures de présence, et le délai de neuf mois pour certains contrats déjà nés, sont ceux de la loi n° 032.26, publiée le 16 juillet 2026. L’article 56 et l’article 57 du code des impôts, et l’article 19 du dahir sur la sécurité sociale, servent à ranger la majoration dans le salaire imposable et dans l’assiette des cotisations. Les taux de cotisation, le plafond de la caisse, le barème de l’impôt sur le salaire et le salaire minimum ne sont pas recopiés. Les 5 200, 180, 12, 27,27 et 463,64 dirhams sont un exemple d’arithmétique. Le guide du dix-neuvième lot, `conventions-fiscales-maroc-afrique`, n’a pas de page anglaise ni arabe. Les dates d’entrée en vigueur retenues pour le Sénégal, la Côte d’Ivoire, le Gabon, le Mali, la Guinée, le Cameroun, l’Égypte, l’Éthiopie, le Rwanda, la Zambie et la convention de l’Union du Maghreb arabe, ainsi que les plafonds de 10 %, de 5 % et de 15 % cités pour le Sénégal, la Côte d’Ivoire, le Mali et le Gabon, les seuils de six mois et de deux mois, et la définition des redevances qui peut inclure l’assistance technique, sont ceux des résumés publiés par l’administration fiscale. La signature de l’instrument multilatéral le 25 juin 2019, et l’absence de dépôt de ratification sur la liste du 12 novembre 2026, sont celles de cette liste. L’article 5, l’article 6 sur l’abattement de 100 %, l’article 15, l’article 19 bis, le dépôt dans les trois mois de l’article 20, le domicile de l’article 23 et le seuil de 183 jours, la conservation de dix ans de l’article 211, le versement dans le mois de l’article 171, et la quatrième année de l’article 232, sont ceux du code des impôts. Les pourcentages internes de retenue de l’année du paiement ne sont pas recopiés. Les 80 000, 8 000, 120 000, 6 000 et 12 000 dirhams, les 30 % et les 10 % de détention, et les sept, trois et dix semaines sont un exemple d’arithmétique. Le guide du vingtième lot, `taxe-habitation-maroc`, n’a pas de page anglaise ni arabe. Les articles 19 à 28, 30 à 33, 35 et 36, 130, 132, 144, 145, 147, 160, 161 et 168 ter, le dahir n° 1-07-195 du 30 novembre 2007, la loi n° 07-20, la loi n° 131-12, l’abattement de 75 %, la hausse de 2 % tous les cinq ans, les taux de 10 %, 20 % et 30 %, les seuils de 5 000, 20 000 et 40 000 dirhams, le plancher de 200 dirhams, les taux de 10,50 % et 6,50 %, la pénalité de 10 %, les majorations de 5 %, 0,50 % et 15 %, le seuil de 1 000 dirhams, les cinq années d’exonération, les six ans de la commission, les trente jours, le 31 janvier, le mois de janvier, les six mois, les trente jours et les deux mois de réclamation, et les quatre ans de reprise, sont ceux de la loi n° 47-06 telle que modifiée jusqu’à la loi n° 14-25, et du résumé publié par l’administration fiscale. Les sommes à déduire de 500, 2 500 et 6 500 dirhams sont celles de ce résumé. La loi n° 14-25, le dahir n° 1-25-50 du 6 juin 2025, le Bulletin officiel n° 7412 du 12 juin 2025, le transfert de l’émission et du recouvrement, et le délai qui n’excédait pas deux mois, sont ceux de cette loi et de la page de la direction générale des collectivités territoriales. Le 1er juin 2026 et le 31 janvier 2026 sont les dates publiées par l’administration fiscale pour 2026. Les 48 000, 12 000, 700, 1 260, 7 900 et 5 040 dirhams sont un exemple d’arithmétique. Le guide du vingt et unième lot, `fiscalite-de-lindemnite-de-licenciement-au-maroc`, n’a pas de page anglaise ni arabe. Les six mois de l’article 52, les heures 96, 144, 192 et 240 de l’article 53, la moyenne des cinquante-deux semaines de l’article 55, le plancher de l’article 56, les éléments de l’article 57, la faute grave de l’article 61, le mois et demi par année et le plafond de trente-six mois de l’article 41, ainsi que la conciliation, les signatures légalisées et le contreseing de l’agent chargé de l’inspection du travail, sont ceux du Code du travail. Le million de dirhams de l’article 57-7, pour le total de l’indemnité de licenciement, de l’indemnité de départ volontaire et des dommages-intérêts de licenciement, est celui du code des impôts dans l’édition 2026. L’article 10 sur les charges de personnel, la provision de l’article 10, la retenue de l’article 156 et la déclaration avant le 1er mars de l’article 79 sont ceux du même code. L’article 19 du dahir n° 1-72-184, l’arrêté n° 1314-25 du 19 mai 2025, le Bulletin officiel n° 7443 du 29 septembre 2025, le rectificatif du Bulletin officiel n° 7464 du 11 décembre 2025, le million de la section 10 pour les trois canaux qu’elle nomme, et les multiplicateurs 2 080 et 260 de la section 11, sont ceux de ces textes. Les 780 jours, les 260 jours, les 70 %, les six mois et les soixante jours de l’indemnité pour perte d’emploi sont ceux déjà lus pour le guide de cette prestation. Les taux de cotisation, le plafond de la caisse, le barème de l’impôt sur le salaire, le salaire minimum et le taux de l’impôt sur les sociétés ne sont pas recopiés. Les 7 500, 35 874, 1 250 000, 1 000 000, 250 000, 9 000, 54 000, 18 126 et 72 126 dirhams, les 912 et 384 heures, et les 39,34 et 47,20 dirhams de l’heure, sont un exemple d’arithmétique. Le guide du vingt-deuxième lot, `taxe-professionnelle-au-maroc`, n’a pas de page anglaise ni arabe. Les articles 5 à 10, 12 à 16, 33 à 36, 130, 140, 141, 143, 147, 160, 161, 167, 167 bis et 168 ter, le dahir n° 1-07-195 du 30 novembre 2007, la loi n° 14-25, le dahir n° 1-25-50 du 6 juin 2025, le plancher de 3 %, les coefficients hôteliers de 2 %, 1,50 %, 1,25 % et 1 %, les seuils de 3 000 000, 6 000 000 et 12 000 000 de dirhams, les plafonds de 100 millions et de 50 millions, les taux de 10 %, 20 % et 30 %, les droits minima de 300, 600, 1 200, 200, 300 et 400 dirhams, le seuil d’émission de 200 dirhams, la réduction de 50 % pour l’ancienne province de Tanger, les cinq années d’exonération, les quinze années des zones d’accélération industrielle, les trente jours d’inscription, le 31 janvier, les quarante-cinq jours, les trois mois, la majoration de 15 %, le plancher de 500 dirhams, la pénalité de 10 %, les majorations de 5 % et de 0,50 %, le seuil de 1 000 dirhams réservé aux deux autres taxes, les six mois, les trente jours, les deux mois et les quatre ans, sont ceux de la loi n° 47-06 telle que modifiée jusqu’à la loi n° 14-25, et du résumé publié par l’administration fiscale. Les taux de 10,50 % et 6,50 % de la taxe de services sont ceux déjà lus pour le guide de cette taxe. Le 31 janvier 2026 et le 1er juin 2026 sont les dates publiées par l’administration fiscale pour 2026. Les 60 000, 6 300, 12 000, 6 000, 18 000, 36 000, 1 200 000, 24 000 et 4 000 000 dirhams sont un exemple d’arithmétique. Le guide du vingt-troisième lot, `periode-dessai`, n’a pas de page anglaise ni arabe. Les plafonds de l’article 14 pour le contrat à durée indéterminée, trois mois, un mois et demi et quinze jours, le renouvellement unique, la journée par semaine de travail dans la limite de deux semaines lorsque le contrat à durée déterminée dure moins de six mois, le mois lorsque cette durée dépasse six mois, la semaine de l’article 13, les délais de deux jours et de huit jours selon le rythme de paie, le plancher de huit jours après l’essai, les cas de l’article 16, l’année renouvelable une fois de l’article 17 hors agriculture, les six mois de l’article 80, les deux exemplaires et les signatures légalisées de l’article 15, l’interdiction de discrimination de l’article 9, le plancher de huit jours et la nullité d’une clause plus courte de l’article 43, l’indemnité de l’article 51, les six mois de l’article 52, le congé annuel après six mois de service de l’article 231, le salaire minimum de l’article 356 et le bulletin de l’article 370, sont ceux du Code du travail. Les préavis d’un mois, deux mois, trois mois, huit jours, un mois et deux mois selon la catégorie et l’ancienneté sont ceux du décret n° 2-04-469. L’affiliation de l’employeur et l’immatriculation des salariés et apprentis sont celles de l’article 15 du dahir n° 1-72-184. Les taux de cotisation, le plafond de la caisse et le montant du salaire minimum ne sont pas recopiés. Les dates du 2 mars et les quatre jours, huit jours et deux jours des exemples sont un comptage d’école. Le guide du vingt-quatrième lot, `holding-maroc-fiscalite-complete`, n’a pas de page anglaise ni arabe. L’abattement de 100 % de l’article 6 (I-C-1°), l’attestation de propriété avec le numéro d’identification, l’abattement ramené à 40 % pour certains OPCI ouverts au public et l’absence d’abattement pour les autres OPCI, les conditions de l’article 10 sur les intérêts des avances d’associés, le prorata de l’article 104 et l’écart d’un dixième pour une société nouvelle, le dépôt dans les trois mois de l’article 20, le versement de la retenue dans le mois de l’article 171, le seuil des deux tiers de l’article 161 bis, les seuils de 50 millions de dirhams de l’article 214 (III-A), et l’amende de 0,5 % avec le plancher de 200 000 dirhams de l’article 185 (IV), sont ceux du code des impôts dans l’édition 2026. Les taux d’impôt sur les sociétés, les pourcentages de retenue de l’année du paiement, les taux de la taxe et le taux d’intérêt fixé chaque année par arrêté ne sont pas recopiés. Les 400 000, 200 000, 800 000, 150 000, 100 000 et 50 000 dirhams, les 8 % et les 20 %, sont un exemple d’arithmétique. Le guide du vingt-cinquième lot, `societes-transparentes-immobilieres`, n’a pas de page anglaise ni arabe. Les deux portes de l’article 3-3°, le capital en parts ou actions nominatives, le retour au résultat fiscal de l’article 8-III-A, l’abattement de 40 % de l’article 64-II, les taux de 10 % et de 15 % de l’article 73 selon le seuil de 120 000 dirhams, le profit foncier de l’article 61-II sur la cession des parts, le taux de 20 % de l’article 73-II-F-6°, le plancher de 3 % de l’article 144-II, le seuil de 4 000 000 de dirhams, l’exonération de l’habitation principale depuis cinq ans, le plafond de 140 000 dirhams, le forfait de 15 % des frais d’acquisition, la prépondérance de 50 %, la déclaration dans les trente jours de l’article 83, le versement provisoire lié à 5 % du prix, l’amende de 10 000 dirhams de l’article 199, et la déclaration du revenu global avant le 1er mars, sont ceux du code des impôts dans l’édition 2026. Les noms portés sur le rôle de la taxe du logement pour ces sociétés sont ceux de l’article 20 de la loi n° 47-06. Les taux d’impôt sur les sociétés et les taux de la taxe sur la valeur ajoutée ne sont pas recopiés. Les 8 000, 96 000, 57 600, 9 600, 1 800 000, 1 500 000, 300 000, 60 000 et 54 000 dirhams sont un exemple d’arithmétique. Le guide du vingt-sixième lot, `expertise-judiciaire-au-maroc`, n’a pas de page anglaise ni arabe. Les articles 116 à 120 et 123 à 130 de la loi n° 58.25, le délai maximal de quinze jours pour le dépôt, le paiement par le greffe, le délai de dix jours pour récuser, le délai de cinq jours de la convocation, le nombre impair d’au moins trois spécialistes, l’amende égale au double des honoraires, l’entrée en vigueur six mois après la publication au Bulletin officiel n° 7485 du 23 février 2026, soit le 24 août 2026, et les articles 641 et 643 sur les actes déjà accomplis et les délais déjà commencés, sont ceux de cette loi. Les articles 2, 3, 4, 4 bis, 5, 7, 12, 13, 17, 18, 22, 23, 25, 27, 35 et 42 à 45 de la loi n° 45-00, l’âge de trente années, les cinq années d’inscription avant le tableau national, et l’ouverture de l’article 4 bis par la loi n° 44-22, sont ceux de la loi consolidée au 5 février 2026. Les barèmes d’honoraires, les taux d’impôt, les taux de taxe et les taux de cotisation ne sont pas recopiés. Les 18 000, 240 000, 36 000 et 12 000 dirhams sont un exemple d’arithmétique. Le guide du vingt-septième lot, `creer-une-societe-a-marrakech`, n’a pas de page anglaise ni arabe. Les articles 44 à 47, 49 à 52 et 62 de la loi n° 5-96, le capital librement fixé, le plafond de cinquante associés, le quart des apports en argent, l’appel dans les cinq ans, le compte bloqué et le dépôt dans les huit jours lorsque le capital dépasse 100 000 dirhams, le retrait dans les six mois, le gérant personne physique et le mandat de trois ans, sont ceux du texte consolidé au 22 août 2024. Les trois mois du certificat négatif et le dépôt gratuit unique dans les quinze jours d’un refus sont ceux de l’office de la propriété industrielle. Les articles 37, 38, 39, 74 et 75 du code de commerce, les quatre-vingt-dix jours du nom et les trois mois de l’immatriculation, sont ceux du texte consolidé. Les trente jours de l’article 148 et les trois mois de l’article 20 sont ceux du code des impôts dans l’édition 2026. Les trente jours d’inscription de l’article 12 sont ceux de la loi n° 47-06. L’affiliation de l’article 15 est celle du dahir n° 1-72-184. La dispense d’immatriculation de l’article 2 et le registre national de l’article 5 sont ceux de la loi n° 114-13. Les taux d’impôt, de taxe et de cotisation, les droits officiels et les plafonds de l’auto-entrepreneur ne sont pas recopiés. Les 80 000, 20 000, 100 000, 160 000, 40 000 et 120 000 dirhams, et les dates du 3 mars et du 1er juin, sont un exemple d’arithmétique. Le guide du vingt-huitième lot, `convention-fiscale-maroc-espagne-double-imposition`, n’a pas de page anglaise ni arabe. La convention signée à Madrid le 10 juillet 1978, l’entrée en vigueur le 16 mai 1985, le Bulletin officiel n° 3857 du 1er octobre 1986, l’échange de notes du 13 décembre 1983 et du 7 février 1984, les plafonds de 10 % et de 15 % sur les dividendes, la détention directe d’au moins 25 %, le plafond de 10 % sur les intérêts, les plafonds de 5 % et de 10 % sur les redevances, le chantier de douze mois, les seuils de 183 jours, les six mois de l’article 25, et la fenêtre de dix ans du crédit fictif de 10 % sur certains intérêts, sont ceux de ce texte et des lettres des 11 et 23 juin 2015. La convention de sécurité sociale du 8 novembre 1979 et le plafond de trois ans de son article 6 sont un autre texte. L’article 23 du code des impôts et le seuil de 183 jours sont ceux du droit interne déjà lus pour les autres réécritures. Les pourcentages internes de retenue, les taux d’impôt, de taxe et de cotisation ne sont pas recopiés. Les 50 000, 7 500, 5 000, 12 000, 1 200, 20 000, 1 000 et 2 000 dirhams, et les 30 %, sont un exemple d’arithmétique. Le guide du vingt-neuvième lot, `taxe-de-services-communaux-tsc`, n’a pas de page anglaise ni arabe. Les articles 33 à 38, le dahir n° 1-07-195 du 30 novembre 2007, la loi n° 07-20, la loi n° 131-12, les taux de 10,50 % et 6,50 %, la répartition de 95 % et 5 %, le plancher d’émission de 200 dirhams, la pénalité de 10 %, les majorations de 5 % et de 0,50 %, le seuil de 1 000 dirhams, les six mois, les trente jours, les deux mois et les quatre ans, sont ceux de la loi n° 47-06 telle que modifiée jusqu’à la loi n° 14-25, et du résumé publié par l’administration fiscale. La loi n° 14-25, le dahir n° 1-25-50 du 6 juin 2025, le Bulletin officiel n° 7412 du 12 juin 2025, le transfert de l’émission et du recouvrement, et le délai qui n’excédait pas deux mois, sont ceux de cette loi et de la page de la direction générale des collectivités territoriales. Le 1er juin 2026 est la date publiée par l’administration fiscale pour 2026. L’article 10-I-C, l’article 35 et l’abattement de 40 % de l’article 64-II sont ceux du code des impôts dans l’édition 2026. Le compte 61611 est celui du plan comptable. Les 72 000, 7 560, 36 000, 3 780, 2 340, 9 000, 945, 54 000 et 5 670 dirhams sont un exemple d’arithmétique. Le guide du trentième lot, `loi-de-finances-2025-au-maroc`, n’a pas de page anglaise ni arabe. Le dahir n° 1-24-65 du 13 décembre 2024, la loi n° 60-24, l’article 8 de cette loi, la note circulaire n° 736 du 7 mars 2025, le barème de l’article 73-I, la bande exonérée de 40 000 dirhams, les taux de 10 %, 20 %, 30 %, 34 % et 37 %, les sommes à déduire de 4 000, 10 000, 18 000, 22 000 et 27 400 dirhams, le seuil de 180 000 dirhams, la réduction pour charge de famille de 500 dirhams puis de 600 dirhams, les plafonds de 3 000 et 3 600 dirhams, le bon de nourriture de 40 dirhams et le plafond de 20 %, l’indemnité de stage de 6 000 dirhams pendant douze mois, le salaire de 10 000 dirhams pendant vingt-quatre mois et le taux de recrutement de 60 %, le plafond de 400 000 dirhams TTC et le taux de 20 %, les taux de passage de 2025 de 17,50 %, 18,75 %, 20 %, 21,50 %, 22,75 %, 34 % et 39,25 %, les seuils de 300 000, 1 000 000 et 100 000 000 de dirhams, les taux de retenue de 12,50 %, 11,25 % et 10 %, le seuil foncier de 40 000 dirhams, le taux libératoire de 20 %, l’abattement de 40 %, les délais de trente jours et de quinze jours, la réduction de 50 % des pensions de base en 2025 et l’exonération au 1er janvier 2026, le taux de TVA de 20 % sur la levure sèche, la part de 32 %, les contingents de 2025, le seuil des deux tiers, les cinq associés, les articles 293 à 297, le taux de 0,15 dirham par kilogramme, la contribution de 2 %, et le délai de 60 jours, sont ceux de la loi n° 60-24, des éditions 2025 et 2026 du code des impôts, de la note circulaire n° 736, et, pour la réduction de 600 dirhams et certaines pensions CIMR, de la loi n° 50-25. Les taux d’impôt sur les sociétés indiqués pour un exercice ouvert en 2026 sont ceux déjà indiqués par l’administration fiscale. Les taux de cotisation de la caisse et les plafonds de l’auto-entrepreneur ne sont pas recopiés. Les 72 000, 4 400, 500 000, 80 000, 10 000 et 9 000 dirhams sont un exemple d’arithmétique. Le guide du trente et unième lot, `programme-intilaka`, n’a pas de page anglaise ni arabe. Le plafond de risque de 1,2 million de dirhams, le chiffre d’affaires de 10 millions hors taxe, l’ancienneté de cinq ans, les quotités de 80 % et de 85 %, le prêt d’honneur de 300 000 dirhams, la validité de dix-huit mois, les seuils d’export vers l’Afrique de 20 % et de 10 %, Start-TPE à 20 % dans la limite de 50 000 dirhams, le crédit d’investissement d’au plus 300 000 dirhams, le taux nul, l’octroi unique et la franchise d’au plus cinq ans, sont ceux des fiches Tamwilcom relues le 20 décembre 2026. Les taux bancaires de 2 % et de 1,75 % hors taxe, et l’autofinancement minimal de 10 % d’un établissement, sont ceux affichés par des banques partenaires à cette date. La charte des TPE signée le 4 décembre 2025, en vigueur depuis le 1er janvier 2026, le desk du 30 novembre 2026 et le centre d’affaires ouvert le 17 décembre 2026 sont ceux des textes et des annonces de ces dates. Les 400 000, 320 000, 60 000, 200 000, 40 000 et 50 000 dirhams sont un exemple d’arithmétique.

| Guide | Avant | Après |
|---|---:|---:|
| `indemnite-de-licenciement-au-maroc` | 0.9660 | 0.0026 |
| `responsabilite-penale-des-dirigeants-maroc` | 0.9533 | 0.0002 |
| `sanctions-cndp-risques-penaux-amendes` | 0.9474 | 0.0004 |
| `regime-suspensif-tva-maroc` | 0.9414 | 0.0003 |
| `tva-sur-les-prestations-de-service` | 0.9413 | 0.0000 |
| `tva-produits-pharmaceutiques-maroc` | 0.9336 | 0.0000 |
| `territorialite-de-la-tva-ce-quil-faut-retenir` | 0.9318 | 0.0053 |
| `reglement-interieur-entreprise-maroc` | 0.9300 | 0.0017 |
| `periode-essai-maroc` | 0.9150 | 0.0027 |
| `tva-sur-les-operations-immobilieres-au-maroc` | 0.9147 | 0.0003 |
| `societe-par-actions-simplifiee-s-a-s` | 0.9047 | 0.0005 |
| `tva-services-numeriques-maroc` | 0.9028 | 0.0018 |
| `investissement-au-maroc` | 0.9015 | 0.0000 |
| `fait-generateur-exigibilite-tva-maroc` | 0.8975 | 0.0051 |
| `tva-agriculture-maroc` | 0.8955 | 0.0000 |
| `quelle-fiscalite-des-hotels` | 0.8950 | 0.0004 |
| `obligations-declaratives-tva-maroc` | 0.8947 | 0.0000 |
| `calcul-de-limpot-sur-les-societes` | 0.8879 | 0.0031 |
| `location-immobiliere-regime-de-tva` | 0.8839 | 0.0000 |
| `nantissement-fonds-commerce-maroc` | 0.8818 | 0.0008 |
| `tva-finance-participative-maroc` | 0.8798 | 0.0000 |
| `creation-entreprise-maroc` | 0.8792 | 0.0000 |
| `consultant-fiscal` | 0.8749 | 0.0000 |
| `tva-promoteurs-immobiliers-lotisseurs-maroc` | 0.8741 | 0.0004 |
| `transformation-sarl-en-sa` | 0.8675 | 0.0000 |
| `franchise-au-maroc` | 0.8653 | 0.0000 |
| `fiscalite-au-maroc` | 0.8613 | 0.0009 |
| `charte-investissement-maroc-2023` | 0.8508 | 0.0000 |
| `livraison-a-soi-meme-tva` | 0.8505 | 0.0000 |
| `exonerations-tva-avec-droit-deduction-article-92` | 0.8501 | 0.0000 |
| `transfert-de-siege-social-au-maroc` | 0.8490 | 0.0019 |
| `dissolution-de-societe-sarl-au-maroc` | 0.8475 | 0.0006 |
| `acomptes-provisionnels-dis-au-maroc` | 0.8454 | 0.0019 |
| `audit-paie-checklist-cnss` | 0.8451 | 0.0000 |
| `option-assujettissement-tva-article-90` | 0.8401 | 0.0000 |
| `societes-civiles-au-maroc` | 0.8343 | 0.0010 |
| `fiscaliste-dentreprise` | 0.8310 | 0.0000 |
| `elaborer-1-budget-au-maroc` | 0.8293 | 0.0000 |
| `tva-export-services-maroc` | 0.8258 | 0.0000 |
| `recruter-un-salarie-etranger` | 0.8226 | 0.0000 |
| `audit-social` | 0.8215 | 0.0000 |
| `regime-fiscal-startups-pme-maroc` | 0.8182 | 0.0000 |
| `assemblee-generale-ordinaire-annuelle-sa` | 0.8156 | 0.0000 |
| `nearshoring-strategies-externalisation` | 0.8140 | 0.0000 |
| `sanctions-penalites-tva-maroc` | 0.8138 | 0.0000 |
| `audit-fiscal-au-maroc` | 0.8117 | 0.0000 |
| `etat-explicatif-de-lorigine-du-deficit` | 0.8115 | 0.0000 |
| `detaxe-taxe-free-au-maroc` | 0.8043 | 0.0000 |
| `controleur-gestion-maroc` | 0.8011 | 0.0000 |
| `fonds-commerce-maroc` | 0.7963 | 0.0000 |
| `teletravail-au-maroc` | 0.7927 | 0.0000 |
| `representation-fiscale-au-maroc` | 0.7913 | 0.0000 |
| `automatisation-vba` | 0.7879 | 0.0000 |
| `impot-au-maroc` | 0.7844 | 0.0000 |
| `tva-au-maroc-champ-dapplication` | 0.7829 | 0.0013 |
| `succursale-au-maroc` | 0.7828 | 0.0000 |
| `documentation-des-prix-de-transfert` | 0.7785 | 0.0000 |
| `declarations-fiscales-de-fin-d-annee` | 0.7769 | 0.0004 |
| `augmentation-de-capital-sarl` | 0.7737 | 0.0004 |
| `cotisation-minimale-is-2026` | 0.7704 | 0.0000 |
| `provisions-deductibles-is-maroc` | 0.7607 | 0.0000 |
| `etablissements-stables-au-maroc` | 0.7519 | 0.0000 |
| `residence-fiscale-en-droit-marocain` | 0.7481 | 0.0009 |
| `commissariat-apports-fusion-maroc` | 0.7447 | 0.0005 |
| `prorata-de-deduction-de-la-tva` | 0.7440 | 0.0000 |
| `le-remboursement-de-credit-de-tva-au-maroc` | 0.7419 | 0.0000 |
| `introduction-en-bourse-maroc-avantages-fiscaux` | 0.7383 | 0.0000 |
| `autoliquidation-tva-maroc` | 0.7295 | 0.0004 |
| `reforme-tva-maroc-2024-2026` | 0.7248 | 0.0000 |
| `quitus-fiscal-pour-depart-definitif-procedure` | 0.7168 | 0.0004 |
| `licenciement-disciplinaire-au-maroc` | 0.7152 | 0.0021 |
| `pieces-justificatives-des-achats-article-146-du-cgi` | 0.7137 | 0.0000 |
| `operations-de-lotissement-de-terrain-tva` | 0.7089 | 0.0000 |
| `cartographie-des-risques` | 0.7048 | 0.0000 |
| `tva-sur-les-operations-de-banque-et-de-credit` | 0.7045 | 0.0000 |
| `directeur-financier` | 0.7014 | 0.0000 |
| `retenue-a-la-source-sur-dividendes-au-maroc` | 0.6961 | 0.0023 |
| `plus-values-cession-is-maroc` | 0.6938 | 0.0006 |
| `gerant-dune-sarl-au-maroc` | 0.6912 | 0.0000 |
| `declaration-is-maroc` | 0.6899 | 0.0000 |
| `charges-deductibles-i-s-au-maroc` | 0.6866 | 0.0002 |
| `smig-smag-salaire-minimum-au-maroc` | 0.6865 | 0.0004 |
| `notes-de-frais` | 0.6862 | 0.0007 |
| `tva-auto-entrepreneur-maroc` | 0.6830 | 0.0004 |
| `formes-juridiques-societes-maroc` | 0.6795 | 0.0011 |
| `retenue-a-la-source-quels-sont-les-produits-soumis` | 0.6753 | 0.0008 |
| `loi-de-finance-2024` | 0.6746 | 0.0004 |
| `embaucher-premier-salarie-maroc` | 0.6687 | 0.0006 |
| `tahfiz` | 0.6684 | 0.0000 |
| `fusion-et-acquisition-maroc` | 0.6661 | 0.0000 |
| `comment-determiner-valeur-entreprise` | 0.6659 | 0.0000 |
| `tva-au-maroc` | 0.6637 | 0.0000 |
| `deductions-tva-maroc` | 0.6623 | 0.0000 |
| `territorialite-de-l-is` | 0.6548 | 0.0000 |
| `revenus-capitaux-mobiliers-maroc` | 0.6548 | 0.0000 |
| `is-societes-etrangeres-maroc` | 0.6531 | 0.0000 |
| `regime-fiscal-des-cooperatives` | 0.6530 | 0.0000 |
| `credit-impot-double-imposition` | 0.6459 | 0.0000 |
| `professions-liberales-ir-is-maroc` | 0.6420 | 0.0000 |
| `comment-rediger-un-business-plan` | 0.6410 | 0.0000 |
| `auto-entrepreneur-vers-sarl` | 0.6388 | 0.0000 |
| `reduction-capital-maroc` | 0.6380 | 0.0000 |
| `sanctions-penalites-cnss-maroc` | 0.6310 | 0.0000 |
| `externalisation-paie-maroc-guide-2026` | 0.6310 | 0.0000 |
| `prix-de-transfert-au-maroc` | 0.6256 | 0.0000 |
| `charges-dexploitation` | 0.6247 | 0.0000 |
| `fiscalite-redevances-international` | 0.6228 | 0.0000 |
| `associations-fiscalite-is` | 0.6159 | 0.0000 |
| `simpl-is-ir-tva` | 0.6076 | 0.0000 |
| `operations-en-monnaies-etrangeres` | 0.6068 | 0.0000 |
| `brevet-dinvention-propriete-intellectuelle` | 0.6053 | 0.0000 |
| `sasu-maroc` | 0.5971 | 0.0000 |
| `ompic-au-maroc` | 0.5962 | 0.0000 |
| `convention-fiscale-maroc-france` | 0.5959 | 0.0000 |
| `consultant-fiscal-junior-maroc` | 0.5947 | 0.0000 |
| `is-deficits-reportables` | 0.5941 | 0.0056 |
| `taxe-sur-la-valeur-ajoutee-tva-au-maroc` | 0.5857 | 0.0013 |
| `commissariat-a-la-transformation` | 0.5849 | 0.0121 |
| `heures-supplementaires-maroc` | 0.5847 | 0.0039 |
| `conventions-fiscales-maroc-afrique` | 0.5830 | 0.0035 |
| `taxe-habitation-maroc` | 0.5814 | 0.0110 |
| `fiscalite-de-lindemnite-de-licenciement-au-maroc` | 0.5809 | 0.0090 |
| `taxe-professionnelle-au-maroc` | 0.5787 | 0.0109 |
| `periode-dessai` | 0.5773 | 0.0002 |
| `holding-maroc-fiscalite-complete` | 0.5744 | 0.0025 |
| `societes-transparentes-immobilieres` | 0.5731 | 0.0064 |
| `expertise-judiciaire-au-maroc` | 0.5688 | 0.0013 |
| `creer-une-societe-a-marrakech` | 0.5681 | 0.0002 |
| `convention-fiscale-maroc-espagne-double-imposition` | 0.5679 | 0.0000 |
| `taxe-de-services-communaux-tsc` | 0.5666 | 0.0153 |
| `loi-de-finances-2025-au-maroc` | 0.5635 | 0.0051 |
| `programme-intilaka` | 0.5610 | 0.0054 |

## Encore au-dessus du seuil

**97 guides publiés** restent en quasi-doublon. Chacun a `noindex, follow` et n’est plus dans le sitemap. L’adresse reste en ligne.

Guides publiés entre 0,10 et 0,20, laissés indexables :

- `conventions-fiscales-maroc` — 0.1924
- `registre-de-commerce-maroc` — 0.1802
- `bulletin-paie-maroc-mentions-obligatoires` — 0.1691
- `transfert-international-donnees-personnelles-maroc` — 0.1659
- `declaration-annuelle-ir-maroc` — 0.1605
- `voyages-etranger-dotations-change-maroc` — 0.1574
- `declarations-autorisations-cndp-guide-pratique` — 0.1434
- `bail-commercial-maroc` — 0.1228
- `mre-etranger` — 0.1207
- `export-biens-services-change-maroc` — 0.1144
- `investissements-marocains-etranger-change-maroc` — 0.1012

## Fichier complet

La liste triée par score décroissant est dans [guides-duplicate-report.csv](guides-duplicate-report.csv). La colonne `reference_path` identifie l’article comparé sans nommer de site.
