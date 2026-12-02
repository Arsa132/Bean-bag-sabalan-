import { makeId, readStore, writeStore } from './storage';

const KEY = 'orders';

export function readOrders() {
  return readStore(KEY, []);
}

export function saveOrder(order) {
  const next = [order, ...readOrders()];
  writeStore(KEY, next);
  return order;
}

export function updateOrder(code, patch) {
  const next = readOrders().map((order) =>
    order.code === code || order.number === code ? { ...order, ...patch } : order,
  );
  writeStore(KEY, next);
  return next;
}

export function findOrder(code) {
  const needle = String(code || '').trim().toLowerCase();
  if (!needle) return null;
  return (
    readOrders().find(
      (order) =>
        order.code?.toLowerCase() === needle || order.number?.toLowerCase() === needle,
    ) ?? null
  );
}

export function makeOrderCodes() {
  const digits = Math.floor(100000 + Math.random() * 900000);
  return {
    number: `VT-${digits}`,
    code: `VQ${makeId('').replace(/[^a-z0-9]/gi, '').slice(-6).toUpperCase()}`,
  };
}

export const ORDER_STATUSES = ['placed', 'paid', 'processing', 'shipped', 'delivered'];

export function statusIndex(status) {
  if (status === 'pending') return 0;
  const index = ORDER_STATUSES.indexOf(status);
  return index === -1 ? 0 : index;
}
