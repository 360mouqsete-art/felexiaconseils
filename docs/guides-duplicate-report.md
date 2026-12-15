# Guides français et similarité textuelle

Mesure du 2026-12-15. Chaque guide français publié ou conservé dans les sources du dépôt a été rapproché, quand c’était possible, d’un article public de upsilon-consulting.com. Le rapprochement utilise l’URL déjà enregistrée pour les 300 guides importés. Pour les autres guides, l’URL n’est retenue que si le slug est identique ou si les mots du slug se recouvrent fortement. Le texte comparé est le corps de l’article, sans menu, sans pied de page et sans encadré d’auteur.

## Méthode

Le score est un indice de Jaccard sur des shingles de 5 mots. Le texte est passé en minuscules, les accents sont retirés, la ponctuation est retirée. L’indice vaut le nombre de suites de 5 mots communes, divisé par le nombre de suites distinctes présentes dans l’un ou l’autre texte. 0 signifie qu’aucune suite de 5 mots n’est commune. 1 signifie que les deux textes ont les mêmes suites.

Deux contrôles accompagnent le score, sans servir de seuil : le Jaccard sur des suites de 8 mots, et la part des suites de 5 mots du guide qui se retrouvent dans l’article source. Le recouvrement de vocabulaire isolé n’est pas le score. Deux articles du même sujet partagent des mots sans partager des phrases.

## Seuil retenu : 0,20

Un guide publié dont le Jaccard à 5 mots atteint **0,20** est traité comme un quasi-doublon.

À ce niveau, dans ce corpus, la part des suites du guide retrouvées dans la source reste d’environ 0,36 ou plus, et le Jaccard à 8 mots reste d’environ 0,15 ou plus. Ce sont des phrases reprises, pas un simple voisinage de sujet. À l’autre bout, des guides importés déjà très reformulés restent sous 0,05 alors que les deux textes sont longs : facturation électronique (0,032), jours fériés (0,014), pages de villes. Le seuil ne classe donc pas « deux articles parlent de TVA » comme un doublon.

En dessous de 0,20, la page reste indexable. Les guides publiés entre 0,10 et 0,20 gardent parfois une reprise de phrases encore visible. Ils sont listés plus bas. Ils ne sont pas en noindex dans ce lot, parce qu’ils sont sous la ligne choisie.

## Ce que la mesure dit

L’audit est confirmé pour le stock importé. Il ne l’est pas pour l’ensemble des guides du site.

| Ensemble | Nombre |
|---|---:|
| Guides examinés | 360 |
| Dont guides importés, chacun avec une URL source | 300 |
| Comparaison chiffrée fiable (page française exploitable) | 302 |
| Guides publiés avec un score fiable | 249 |
| Guides publiés à 0,20 ou plus | 229 |
| Dont score d’au moins 0,80 (reprise quasi littérale) | 49 |
| Guides importés publiés à 0,20 ou plus | 229 |
| Mis en noindex, follow, et retirés du sitemap | 221 |
| Réécrits dans ce lot, score redescendu, noindex retiré | 8 |
| Guides publiés encore au-dessus du seuil | 221 |

Les pages non publiées (sujets retirés du site, ou anciennes adresses redirigées) ne sont pas mises en noindex : elles ne sont déjà plus servies comme articles. Leurs scores figurent dans le CSV.

Les comparaisons marquées `arabic-url-not-scored-as-french` ou `thin-french-extract` ne prouvent pas qu’un guide est original. Le slug a rencontré une page arabe ou un extrait français trop court pour cette méthode. Elles ne sont pas comptées dans les scores fiables.

## Réécritures

Huit guides, les plus proches du texte source, ont été réécrits en français : autre plan, cas à Marrakech ou de MRE, étapes, exemple de méthode quand le Code du travail le permet, questions. Les taux qui bougent avec la loi de finances ne sont pas recopiés. Les articles du Code du travail cités (indemnité de licenciement, règlement intérieur) viennent du code. Ils ne sont pas repris phrase par phrase. Aucun autre cabinet n’est nommé. La formule de contact dans le corps est « Téléphone/WhatsApp : 06 61 40 03 52 ». L’ancienneté, quand elle est dite, est « expérience depuis 2013 ».

| Guide | Score avant | Score après | URL comparée |
|---|---:|---:|---|
| `indemnite-de-licenciement-au-maroc` | 0.9660 | 0.0026 | https://www.upsilon-consulting.com/indemnite-de-licenciement-au-maroc/ |
| `responsabilite-penale-des-dirigeants-maroc` | 0.9533 | 0.0002 | https://www.upsilon-consulting.com/responsabilite-penale-des-dirigeants-maroc/ |
| `sanctions-cndp-risques-penaux-amendes` | 0.9474 | 0.0004 | https://www.upsilon-consulting.com/sanctions-cndp-risques-penaux-amendes/ |
| `regime-suspensif-tva-maroc` | 0.9414 | 0.0003 | https://www.upsilon-consulting.com/regime-suspensif-tva-maroc/ |
| `tva-sur-les-prestations-de-service` | 0.9413 | 0.0000 | https://www.upsilon-consulting.com/tva-sur-les-prestations-de-service/ |
| `tva-produits-pharmaceutiques-maroc` | 0.9336 | 0.0000 | https://www.upsilon-consulting.com/tva-produits-pharmaceutiques-maroc/ |
| `territorialite-de-la-tva-ce-quil-faut-retenir` | 0.9318 | 0.0053 | https://www.upsilon-consulting.com/territorialite-de-la-tva-ce-quil-faut-retenir/ |
| `reglement-interieur-entreprise-maroc` | 0.9300 | 0.0017 | https://www.upsilon-consulting.com/reglement-interieur-entreprise-maroc/ |

Le score après utilise le même indice, sur le nouveau corps, face au même article en cache. Tous sont très en dessous de 0,20. Ces huit adresses restent en ligne, retrouvent l’indexation et reviennent dans le sitemap.

## Encore au-dessus du seuil

**221 guides publiés** restent en quasi-doublon. Chacun a `noindex, follow` et n’est plus dans le sitemap. L’URL répond toujours. Le CSV les liste avec `noindex` à yes.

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

La liste triée par score décroissant, avec l’URL, les scores et le sort de chaque guide, est dans [guides-duplicate-report.csv](guides-duplicate-report.csv).
