import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

const CART_KEY = 'ridex.cart.v1';
const WISHLIST_KEY = 'ridex.wishlist.v1';

const StoreContext = createContext(null);

function readStored(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStored(CART_KEY, []));
  const [wishlist, setWishlist] = useState(() => readStored(WISHLIST_KEY, []));
  const [toasts, setToasts] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const nextId = useRef(0);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  const dismissToast = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id));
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
            name: product.name,
            brand: product.brand,
            image: product.image,
            type: product.type,
            price: product.price,
            qty,
          },
        ];
      });
      toast(`${product.brand} ${product.name} added to cart`, 'success');
    },
    [toast],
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
      toast('Removed from cart');
    },
    [toast],
  );

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (product) => {
      setWishlist((list) => {
        const saved = list.includes(product.id);
        toast(
          saved ? `${product.name} removed from wishlist` : `${product.name} saved to wishlist`,
          saved ? 'default' : 'success',
        );
        return saved ? list.filter((id) => id !== product.id) : [...list, product.id];
      });
    },
    [toast],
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
