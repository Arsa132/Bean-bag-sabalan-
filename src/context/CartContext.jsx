import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { getProduct } from '../data/products';
import { makeId, readStore, writeStore } from '../lib/storage';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const FREE_SHIPPING_THRESHOLD = 999000;
export const FREE_GIFT_THRESHOLD = 1200000;
export const COUPON_CODE = 'GLOW15';
export const COUPON_RATE = 0.15;

export const DELIVERY_METHODS = {
  standard: { id: 'standard', price: 49000, minDays: 3, maxDays: 5 },
  express: { id: 'express', price: 99000, minDays: 1, maxDays: 2 },
};

function mergeItems(target, source) {
  const map = new Map(target.map((item) => [item.id, { ...item }]));
  source.forEach((item) => {
    const existing = map.get(item.id);
    map.set(item.id, existing ? { ...existing, qty: existing.qty + item.qty } : { ...item });
  });
  return [...map.values()];
}

export function CartProvider({ children }) {
  const { user } = useAuth();
  const ownerKey = user?.id ?? 'guest';

  const [items, setItems] = useState(() => readStore(`cart:${ownerKey}`, []));
  const [saved, setSaved] = useState(() => readStore(`saved:${ownerKey}`, []));
  const [coupon, setCoupon] = useState(() => readStore(`coupon:${ownerKey}`, null));
  const [deliveryMethod, setDeliveryMethod] = useState('standard');
  const [isOpen, setOpen] = useState(false);
  const [flyers, setFlyers] = useState([]);
  const cartButtonRef = useRef(null);

  // On sign-in, fold the guest cart into the signed-in cart.
  useEffect(() => {
    const mine = readStore(`cart:${ownerKey}`, []);
    if (ownerKey === 'guest') {
      setItems(mine);
      setSaved(readStore('saved:guest', []));
      setCoupon(readStore('coupon:guest', null));
      return;
    }
    const guest = readStore('cart:guest', []);
    const merged = mergeItems(mine, guest);
    setItems(merged);
    setSaved(readStore(`saved:${ownerKey}`, []));
    setCoupon(readStore(`coupon:${ownerKey}`, null));
    writeStore(`cart:${ownerKey}`, merged);
    if (guest.length) writeStore('cart:guest', []);
  }, [ownerKey]);

  useEffect(() => {
    writeStore(`cart:${ownerKey}`, items);
  }, [items, ownerKey]);

  useEffect(() => {
    writeStore(`saved:${ownerKey}`, saved);
  }, [saved, ownerKey]);

  useEffect(() => {
    writeStore(`coupon:${ownerKey}`, coupon);
  }, [coupon, ownerKey]);

  const lineItems = useMemo(
    () =>
      items
        .map((item) => {
          const product = getProduct(item.id);
          return product ? { ...product, qty: item.qty } : null;
        })
        .filter(Boolean),
    [items],
  );

  const savedProducts = useMemo(
    () => saved.map((id) => getProduct(id)).filter(Boolean),
    [saved],
  );

  const count = useMemo(() => items.reduce((total, item) => total + item.qty, 0), [items]);
  const subtotal = useMemo(
    () => lineItems.reduce((total, item) => total + item.price * item.qty, 0),
    [lineItems],
  );
  const discount = coupon ? Math.round(subtotal * COUPON_RATE) : 0;
  const net = Math.max(0, subtotal - discount);

  const shippingFor = useCallback(
    (method = deliveryMethod) =>
      net >= FREE_SHIPPING_THRESHOLD ? 0 : DELIVERY_METHODS[method].price,
    [net, deliveryMethod],
  );

  const shipping = shippingFor(deliveryMethod);
  const total = net + shipping;

  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - net);
  const freeShippingProgress = Math.min(1, net / FREE_SHIPPING_THRESHOLD);
  const freeGift = net >= FREE_GIFT_THRESHOLD;
  const freeGiftRemaining = Math.max(0, FREE_GIFT_THRESHOLD - net);

  const add = useCallback((product, qty = 1, originEl = null) => {
    if (!product) return;
    setItems((current) => {
      const existing = current.find((item) => item.id === product.id);
      const max = product.stock ?? 99;
      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, qty: Math.min(max, item.qty + qty) }
            : item,
        );
      }
      return [...current, { id: product.id, qty: Math.min(max, qty) }];
    });

    if (originEl && cartButtonRef.current) {
      const from = originEl.getBoundingClientRect();
      const to = cartButtonRef.current.getBoundingClientRect();
      const flyer = {
        id: makeId('fly'),
        image: product.image,
        from: { x: from.left + from.width / 2, y: from.top + from.height / 2 },
        to: { x: to.left + to.width / 2, y: to.top + to.height / 2 },
      };
      setFlyers((current) => [...current, flyer]);
      window.setTimeout(
        () => setFlyers((current) => current.filter((item) => item.id !== flyer.id)),
        820,
      );
    }
  }, []);

  const setQty = useCallback((id, qty) => {
    const product = getProduct(id);
    const max = product?.stock ?? 99;
    setItems((current) =>
      qty <= 0
        ? current.filter((item) => item.id !== id)
        : current.map((item) =>
            item.id === id ? { ...item, qty: Math.min(max, qty) } : item,
          ),
    );
  }, []);

  const remove = useCallback((id) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const saveForLater = useCallback((id) => {
    setItems((current) => current.filter((item) => item.id !== id));
    setSaved((current) => (current.includes(id) ? current : [...current, id]));
  }, []);

  const moveToCart = useCallback((id) => {
    const product = getProduct(id);
    setSaved((current) => current.filter((item) => item !== id));
    if (product) {
      setItems((current) =>
        current.some((item) => item.id === id)
          ? current
          : [...current, { id, qty: 1 }],
      );
    }
  }, []);

  const removeSaved = useCallback((id) => {
    setSaved((current) => current.filter((item) => item !== id));
  }, []);

  const applyCoupon = useCallback((code) => {
    const normalized = String(code || '').trim().toUpperCase();
    if (normalized === COUPON_CODE) {
      setCoupon(COUPON_CODE);
      return true;
    }
    return false;
  }, []);

  const removeCoupon = useCallback(() => setCoupon(null), []);

  const clear = useCallback(() => {
    setItems([]);
    setCoupon(null);
  }, []);

  const openCart = useCallback(() => setOpen(true), []);
  const closeCart = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({
      items: lineItems,
      rawItems: items,
      savedProducts,
      count,
      subtotal,
      discount,
      coupon,
      shipping,
      shippingFor,
      total,
      net,
      deliveryMethod,
      setDeliveryMethod,
      freeShippingRemaining,
      freeShippingProgress,
      freeGift,
      freeGiftRemaining,
      add,
      setQty,
      remove,
      saveForLater,
      moveToCart,
      removeSaved,
      applyCoupon,
      removeCoupon,
      clear,
      isOpen,
      openCart,
      closeCart,
      cartButtonRef,
      flyers,
    }),
    [
      lineItems,
      items,
      savedProducts,
      count,
      subtotal,
      discount,
      coupon,
      shipping,
      shippingFor,
      total,
      net,
      deliveryMethod,
      freeShippingRemaining,
      freeShippingProgress,
      freeGift,
      freeGiftRemaining,
      add,
      setQty,
      remove,
      saveForLater,
      moveToCart,
      removeSaved,
      applyCoupon,
      removeCoupon,
      clear,
      isOpen,
      openCart,
      closeCart,
      flyers,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside a CartProvider');
  return context;
}
