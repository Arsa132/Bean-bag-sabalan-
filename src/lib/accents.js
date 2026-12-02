/**
 * Per-category accent palette. Each category keeps its own hue so tiles, badges
 * and hover glows feel distinct while the mauve/plum core stays the anchor.
 */
export const ACCENTS = {
  'cat.skincare': { hex: '#7FE0C3', soft: 'rgba(127, 224, 195, 0.38)' },
  'cat.makeup': { hex: '#FF6B8B', soft: 'rgba(255, 107, 139, 0.36)' },
  'cat.haircare': { hex: '#C86BDC', soft: 'rgba(200, 107, 220, 0.36)' },
  'cat.bodycare': { hex: '#FFB48A', soft: 'rgba(255, 180, 138, 0.4)' },
  'cat.suncare': { hex: '#F5C26B', soft: 'rgba(245, 194, 107, 0.42)' },
  'cat.gifts': { hex: '#B79CFF', soft: 'rgba(183, 156, 255, 0.4)' },
};

const FALLBACK = { hex: '#C86BDC', soft: 'rgba(200, 107, 220, 0.36)' };

export const accentFor = (catKey) => ACCENTS[catKey] ?? FALLBACK;
