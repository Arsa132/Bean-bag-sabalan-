/**
 * Recorded previous prices. A "compare at" price is only shown when the item
 * really was sold at that price within the last 30 days — otherwise the store
 * hides it instead of implying a discount that never existed.
 */
export const priceHistory = {
  'oil-control-face-wash': { previous: 590000, changedAt: '2026-11-12' },
  'ritual-gift-set': { previous: 1588000, changedAt: '2026-09-20' },
};

export const COMPARE_AT_WINDOW_DAYS = 30;

export function honestCompareAt(product, now = new Date()) {
  if (!product?.compareAt) return null;
  const history = priceHistory[product.id];
  if (!history || history.previous !== product.compareAt) return null;
  const changed = new Date(history.changedAt);
  if (Number.isNaN(changed.getTime())) return null;
  const days = (now.getTime() - changed.getTime()) / (1000 * 60 * 60 * 24);
  return days >= 0 && days <= COMPARE_AT_WINDOW_DAYS ? product.compareAt : null;
}

export function previousPriceDate(product) {
  return priceHistory[product?.id]?.changedAt ?? null;
}
