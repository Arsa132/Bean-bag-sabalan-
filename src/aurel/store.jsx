import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { PRICE, translator } from './i18n';

const KEY = 'aurel.store.v1';

const uid = () => Math.random().toString(36).slice(2, 10);
const stamp = () => new Date().toISOString();
const inDays = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString();
};

export function blankDraft() {
  return {
    step: 1,
    mode: 'create',
    account: { name: '', email: '', password: '' },
    home: {
      homeName: '',
      rooms: ['living'],
      quietFrom: '22:00',
      quietTo: '07:00',
      unit: 'C',
      notifications: true,
    },
    order: {
      color: 'sage',
      quantity: 1,
      address: { name: '', street: '', city: '', postal: '', country: '' },
      payment: 'card',
    },
  };
}

const initial = () => ({ lang: 'en', users: [], preorders: [], waitlist: [], draft: null });

function hydrate(raw) {
  if (!raw) return initial();
  const base = blankDraft();
  const draft = raw.draft
    ? {
        ...base,
        ...raw.draft,
        account: { ...base.account, ...(raw.draft.account || {}) },
        home: { ...base.home, ...(raw.draft.home || {}) },
        order: {
          ...base.order,
          ...(raw.draft.order || {}),
          address: { ...base.order.address, ...((raw.draft.order || {}).address || {}) },
        },
      }
    : null;
  return { ...initial(), ...raw, draft };
}

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    return hydrate(raw ? JSON.parse(raw) : null);
  } catch {
    return initial();
  }
}

const Ctx = createContext(null);

export function AurelProvider({ children }) {
  const [state, setState] = useState(read);
  const [toasts, setToasts] = useState([]);
  const timers = useRef([]);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage can be unavailable in private mode — the session still works */
    }
  }, [state]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const toast = useCallback((message) => {
    const id = uid();
    setToasts((list) => [...list, { id, message }]);
    timers.current.push(setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 2800));
  }, []);

  const t = useMemo(() => translator(state.lang), [state.lang]);

  const setLang = useCallback((lang) => setState((s) => ({ ...s, lang })), []);

  const startFlow = useCallback(() => {
    setState((s) =>
      s.draft && s.draft.mode === 'create' ? s : { ...s, draft: blankDraft() },
    );
  }, []);

  const startSignIn = useCallback(() => {
    setState((s) => ({ ...s, draft: { ...blankDraft(), mode: 'signin' } }));
  }, []);

  const startCreate = useCallback(() => {
    setState((s) => ({ ...s, draft: { ...blankDraft(), mode: 'create' } }));
  }, []);

  const patchDraft = useCallback((patch) => {
    setState((s) => (s.draft ? { ...s, draft: { ...s.draft, ...patch } } : s));
  }, []);

  const patchSection = useCallback((section, patch) => {
    setState((s) =>
      s.draft ? { ...s, draft: { ...s.draft, [section]: { ...s.draft[section], ...patch } } } : s,
    );
  }, []);

  const setStep = useCallback((step) => {
    setState((s) => (s.draft ? { ...s, draft: { ...s.draft, step } } : s));
  }, []);

  const resetDraft = useCallback(() => setState((s) => ({ ...s, draft: null })), []);

  const signIn = useCallback(
    (email) => {
      const needle = email.trim().toLowerCase();
      const user = state.users.find((u) => u.email.toLowerCase() === needle);
      if (!user) return null;
      const preorder = [...state.preorders].reverse().find((p) => p.user === user.id) || null;
      setState((s) => ({ ...s, draft: null }));
      return { user, preorder };
    },
    [state.users, state.preorders],
  );

  const confirmOrder = useCallback((draftInput) => {
    const draft = draftInput || state.draft;
    if (!draft) return null;
    const createdAt = stamp();
    const user = {
      id: uid(),
      name: draft.account.name.trim(),
      email: draft.account.email.trim(),
      home_name: draft.home.homeName.trim(),
      rooms: draft.home.rooms,
      preferences: {
        quietFrom: draft.home.quietFrom,
        quietTo: draft.home.quietTo,
        unit: draft.home.unit,
        notifications: draft.home.notifications,
      },
      created_at: createdAt,
    };
    const preorder = {
      id: uid(),
      user: user.id,
      color: draft.order.color,
      quantity: draft.order.quantity,
      address: { ...draft.order.address, name: draft.order.address.name || user.name },
      payment_method: draft.order.payment,
      status: 'confirmed',
      order_number: `AUR-${Math.floor(100000 + Math.random() * 900000)}`,
      unit_price: PRICE,
      total: PRICE * draft.order.quantity,
      delivery_from: inDays(21),
      delivery_to: inDays(27),
      created_at: createdAt,
    };
    setState((s) => ({
      ...s,
      users: [...s.users, user],
      preorders: [...s.preorders, preorder],
      draft: null,
    }));
    return { user, preorder };
  }, [state.draft]);

  const updateHome = useCallback((userId, home) => {
    const existing = state.users.find((u) => u.id === userId);
    if (!existing) return null;
    const updated = {
      ...existing,
      home_name: home.homeName.trim(),
      rooms: home.rooms,
      preferences: {
        quietFrom: home.quietFrom,
        quietTo: home.quietTo,
        unit: home.unit,
        notifications: home.notifications,
      },
    };
    setState((s) => ({ ...s, users: s.users.map((u) => (u.id === userId ? updated : u)) }));
    return updated;
  }, [state.users]);

  const startEditHome = useCallback((user) => {
    setState((s) => ({
      ...s,
      draft: {
        ...blankDraft(),
        step: 3,
        mode: 'edit',
        account: { name: user.name, email: user.email, password: '' },
        home: {
          homeName: user.home_name,
          rooms: user.rooms,
          quietFrom: user.preferences.quietFrom,
          quietTo: user.preferences.quietTo,
          unit: user.preferences.unit,
          notifications: user.preferences.notifications,
        },
      },
    }));
  }, []);

  const joinWaitlist = useCallback((email) => {
    const needle = email.trim().toLowerCase();
    let added = false;
    setState((s) => {
      if (s.waitlist.some((w) => w.email.toLowerCase() === needle)) return s;
      added = true;
      return { ...s, waitlist: [...s.waitlist, { id: uid(), email: email.trim(), created_at: stamp() }] };
    });
    return added;
  }, []);

  const value = useMemo(
    () => ({
      state,
      lang: state.lang,
      draft: state.draft,
      t,
      toasts,
      toast,
      setLang,
      startFlow,
      startSignIn,
      startCreate,
      patchDraft,
      patchSection,
      setStep,
      resetDraft,
      signIn,
      confirmOrder,
      updateHome,
      startEditHome,
      joinWaitlist,
    }),
    [
      state,
      t,
      toasts,
      toast,
      setLang,
      startFlow,
      startSignIn,
      startCreate,
      patchDraft,
      patchSection,
      setStep,
      resetDraft,
      signIn,
      confirmOrder,
      updateHome,
      startEditHome,
      joinWaitlist,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAurel() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAurel must be used inside AurelProvider');
  return ctx;
}
