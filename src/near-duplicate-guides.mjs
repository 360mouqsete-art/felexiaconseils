// Published French guides whose 5-word shingle Jaccard with the matched
// public article is at least 0.20. Rewritten guides are left out of this set.
export const nearDuplicateThreshold = 0.2;
export const nearDuplicateSlugs = new Set([
  'charges-non-deductibles-is-maroc',
  'dotations-office-des-changes-maroc-2026',
  'investissements-etrangers-change-maroc',
  'profit-foncier-cession-immobiliere-maroc',
  'reglementation-changes-maroc',
]);
