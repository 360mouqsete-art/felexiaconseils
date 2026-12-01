// One public URL per intent. The duplicate keeps its old address as a 301.
// Pages that answer a different question stay: the IS overview, the VAT scope,
// the foreign-company branch procedure, city formation guides, and the
// Marrakech domiciliation note.
export const duplicateGuideRedirects = [
  {slug: 'calcul-de-lis', destination: 'calcul-de-limpot-sur-les-societes'},
  {slug: 'cotisations-cnss-2026-taux-assiettes', destination: 'cotisations-cnss-maroc-2026'},
  {slug: 'taxe-sur-la-valeur-ajoutee-tva-au-maroc', destination: 'tva-au-maroc'},
  {slug: 'succursale-au-maroc', destination: 'filiale-ou-succursale-maroc'}
];

export const duplicateGuideSlugs = duplicateGuideRedirects.map(item => item.slug);
