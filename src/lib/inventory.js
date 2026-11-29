import { getProduct } from '../data/products';
import { makeId, readStore, removeStore, writeStore } from './storage';

export const RESERVATION_MINUTES = 15;

/** Returns the lines whose requested quantity exceeds the live stock. */
export function validateStock(items) {
  return items
    .map((item) => {
      const product = getProduct(item.id);
      const available = product?.stock ?? 0;
      return { id: item.id, name: product?.name ?? null, qty: item.qty, available, ok: available >= item.qty };
    })
    .filter((line) => !line.ok);
}

/** Reserves stock for the checkout session; the hold expires automatically. */
export function reserveStock(items) {
  const now = Date.now();
  const reservation = {
    id: makeId('rsv'),
    createdAt: new Date(now).toISOString(),
    expiresAt: new Date(now + RESERVATION_MINUTES * 60 * 1000).toISOString(),
    items: items.map((item) => ({ id: item.id, qty: item.qty })),
  };
  writeStore('reservation', reservation);
  return reservation;
}

export function readReservation() {
  const reservation = readStore('reservation', null);
  if (!reservation) return null;
  return { ...reservation, expired: new Date(reservation.expiresAt).getTime() <= Date.now() };
}

export function releaseStock() {
  removeStore('reservation');
}
