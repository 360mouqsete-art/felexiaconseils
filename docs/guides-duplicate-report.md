# Guides français et similarité textuelle

Mesure du 2026-12-15, mise à jour après le cinquième lot de réécritures. Chaque guide français a été rapproché, quand un article de référence existait, du texte déjà apparié. Le corps comparé exclut le menu, le pied de page et l’encadré d’auteur.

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
| Réécrits, score sous 0,10, noindex retiré | 68 |
| Encore en noindex, follow, hors sitemap | 161 |

Les pages non publiées ne reçoivent pas de balise nouvelle : elles ne sont déjà plus servies. Les lignes marquées `arabic-page-not-scored-as-french` ou `thin-french-extract` ne prouvent pas qu’un guide est original.

## Réécritures

Soixante-huit guides ont été réécrits en français : autre plan, cas à Marrakech, SARL ou SARL AU, auto-entrepreneur, investisseurs MRE, fiscalité, CNSS ou domiciliation selon le sujet, étapes et questions. Les taux qui bougent ne sont pas recopiés. Les durées de la période d’essai, le plancher de capital de la société anonyme, la majorité des trois quarts des parts pour modifier les statuts d’une SARL, le délai de six mois pour l’assemblée annuelle d’une société anonyme, le seuil de 183 jours de présence pour une personne sans foyer permanent, et les taux d’impôt sur les sociétés repris ici sont ceux du Code du travail, de la loi sur la société à responsabilité limitée, de la loi sur la société anonyme, du code des impôts, ou ceux déjà indiqués par l’administration fiscale dans le site. Aucun autre cabinet n’est nommé. Le contact dans le corps est « Téléphone/WhatsApp : 06 61 40 03 52 ». L’ancienneté est « expérience depuis 2013 ». Les dix guides du troisième lot, les vingt du quatrième et les vingt du cinquième n’ont pas de page anglaise ni arabe.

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

## Encore au-dessus du seuil

**161 guides publiés** restent en quasi-doublon. Chacun a `noindex, follow` et n’est plus dans le sitemap. L’adresse reste en ligne.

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
