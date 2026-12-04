import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { deleteWishlistItem, fetchWishlist, saveWishlistItem } from './api.js';
import { productName, useI18n } from './i18n.jsx';

const CART_KEY = 'samanboy.cart.v1';
const WISHLIST_KEY = 'samanboy.wishlist.v1';
const USER_KEY = 'samanboy.user.v1';
const LEGACY_CART_KEY = 'ridex.cart.v1';
const LEGACY_WISHLIST_KEY = 'ridex.wishlist.v1';

const StoreContext = createContext(null);

function readStored(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function getUserKey() {
  try {
    const existing = localStorage.getItem(USER_KEY);
    if (existing && /^[A-Za-z0-9-]{8,64}$/.test(existing)) return existing;
    const key =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `anon-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(USER_KEY, key);
    return key;
  } catch {
    return 'anon-local-fallback';
  }
}

function normalizeCart(items) {
  if (!Array.isArray(items)) return [];
  return items
    .filter((item) => item && item.id)
    .map((item) => ({
      ...item,
      name_en: item.name_en || item.name || '',
      name_fa: item.name_fa || item.name_en || item.name || '',
    }));
}

function initialCart() {
  const current = readStored(CART_KEY, null);
  if (Array.isArray(current)) return normalizeCart(current);
  return normalizeCart(readStored(LEGACY_CART_KEY, []));
}

function initialWishlist() {
  const current = readStored(WISHLIST_KEY, null);
  if (Array.isArray(current)) return current;
  return readStored(LEGACY_WISHLIST_KEY, []);
}

export function StoreProvider({ children }) {
  const { t, lang } = useI18n();
  const [cart, setCart] = useState(initialCart);
  const [wishlist, setWishlist] = useState(initialWishlist);
  const [toasts, setToasts] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const nextId = useRef(0);
  const userKey = useRef(getUserKey());

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      /* storage may be unavailable */
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      /* storage may be unavailable */
    }
  }, [wishlist]);

  useEffect(() => {
    let alive = true;
    fetchWishlist(userKey.current)
      .then((data) => {
        if (!alive || !Array.isArray(data?.productIds)) return;
        setWishlist((list) => [...new Set([...list, ...data.productIds])]);
      })
      .catch(() => {
        /* the local wishlist still works without the API */
      });
    return () => {
      alive = false;
    };
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((list) => list.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    (message, tone = 'default') => {
      nextId.current += 1;
      const id = nextId.current;
      setToasts((list) => [...list.slice(-2), { id, message, tone }]);
      setTimeout(() => dismissToast(id), 2800);
    },
    [dismissToast],
  );

  const addToCart = useCallback(
    (product, qty = 1) => {
      setCart((list) => {
        const existing = list.find((item) => item.id === product.id);
        if (existing) {
          return list.map((item) =>
            item.id === product.id ? { ...item, qty: Math.min(20, item.qty + qty) } : item,
          );
        }
        return [
          ...list,
          {
            id: product.id,
            name_en: product.name_en || product.name || '',
            name_fa: product.name_fa || product.name_en || product.name || '',
            brand: product.brand,
            image: product.image,
            type: product.type,
            price: product.price,
            qty,
          },
        ];
      });
      toast(t('toast.added', { name: `${product.brand} ${productName(product, lang)}` }), 'success');
    },
    [toast, t, lang],
  );

  const setQty = useCallback((id, qty) => {
    setCart((list) =>
      qty <= 0
        ? list.filter((item) => item.id !== id)
        : list.map((item) => (item.id === id ? { ...item, qty: Math.min(20, qty) } : item)),
    );
  }, []);

  const removeFromCart = useCallback(
    (id) => {
      setCart((list) => list.filter((item) => item.id !== id));
      toast(t('toast.removed'));
    },
    [toast, t],
  );

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (product) => {
      const saved = wishlist.includes(product.id);
      const name = `${product.brand} ${productName(product, lang)}`;
      setWishlist((list) =>
        saved ? list.filter((id) => id !== product.id) : [...list, product.id],
      );
      toast(saved ? t('toast.wishRemoved', { name }) : t('toast.wishSaved', { name }), saved ? 'default' : 'success');
      const sync = saved
        ? deleteWishlistItem(userKey.current, product.id)
        : saveWishlistItem(userKey.current, product.id);
      sync.catch(() => {
        /* the local wishlist remains the source of truth if the API is unavailable */
      });
    },
    [wishlist, toast, t, lang],
  );

  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

  const value = useMemo(
    () => ({
      cart,
      count,
      subtotal,
      addToCart,
      setQty,
      removeFromCart,
      clearCart,
      wishlist,
      toggleWishlist,
      toasts,
      toast,
      dismissToast,
      drawerOpen,
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
    }),
    [
      cart,
      count,
      subtotal,
      addToCart,
      setQty,
      removeFromCart,
      clearCart,
      wishlist,
      toggleWishlist,
      toasts,
      toast,
      dismissToast,
      drawerOpen,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
