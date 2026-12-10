// Guides removed from the public site. Their addresses redirect to the guides hub.
export const withdrawnGuideSlugs = [
  'brief-besoins-avant-choix-erp',
  'erp-needs-brief-before-selection',
  'موجز-الاحتياجات-قبل-اختيار-نظام-تدبير'
];

// Near-duplicate public guides. The value is the page that stays.
// Accounting duplicates are already unpublished and point at the guides hub.
export const duplicateGuideRedirects = {
  'calcul-de-lis': 'calcul-de-limpot-sur-les-societes',
  'calcul-impot-societes-bareme-progressif': 'calcul-de-limpot-sur-les-societes',
  'impot-sur-les-societes-au-maroc': 'calcul-de-limpot-sur-les-societes',
  'taux-de-retenue-a-la-source-sur-dividendes': 'retenue-a-la-source-sur-dividendes-au-maroc',
  'cotisations-cnss-2026-taux-assiettes': 'cotisations-cnss-maroc-2026'
};
