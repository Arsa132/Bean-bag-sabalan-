import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { makeId, readStore, writeStore } from '../lib/storage';
import { toEnDigits } from '../i18n/format';

const AuthContext = createContext(null);

export const isValidMobile = (value) => /^09\d{9}$/.test(toEnDigits(String(value || '')).trim());
export const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim());

function readUsers() {
  return readStore('users', []);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStore('session', null));
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginTab, setLoginTab] = useState('signin');
  const [addresses, setAddresses] = useState([]);

  const ownerKey = user?.id ?? 'guest';

  // Load this owner's saved addresses, absorbing any guest ones on first login.
  useEffect(() => {
    const mine = readStore(`addresses:${ownerKey}`, []);
    if (ownerKey === 'guest') {
      setAddresses(mine);
      return;
    }
    const guest = readStore('addresses:guest', []);
    const merged = [...mine, ...guest.filter((address) => !mine.some((item) => item.id === address.id))];
    setAddresses(merged);
    writeStore(`addresses:${ownerKey}`, merged);
    if (guest.length) writeStore('addresses:guest', []);
  }, [ownerKey]);

  const persistAddresses = useCallback(
    (next) => {
      setAddresses(next);
      writeStore(`addresses:${ownerKey}`, next);
    },
    [ownerKey],
  );

  const openLogin = useCallback((tab = 'signin') => {
    setLoginTab(tab);
    setLoginOpen(true);
  }, []);

  const closeLogin = useCallback(() => setLoginOpen(false), []);

  const startSession = useCallback((nextUser) => {
    const session = {
      id: nextUser.id,
      name: nextUser.name,
      mobile: nextUser.mobile,
      email: nextUser.email,
    };
    setUser(session);
    writeStore('session', session);
    setLoginOpen(false);
    return session;
  }, []);

  const signUp = useCallback(({ name, mobile, email, password }) => {
    const errors = {};
    if (!name || name.trim().length < 3) errors.name = 'auth.err.name';
    if (!isValidMobile(mobile)) errors.mobile = 'auth.err.mobile';
    if (!isValidEmail(email)) errors.email = 'auth.err.email';
    if (!password || password.length < 6) errors.password = 'auth.err.password';
    if (Object.keys(errors).length) return { ok: false, errors };

    const users = readUsers();
    const cleanMobile = toEnDigits(mobile).trim();
    const cleanEmail = email.trim().toLowerCase();
    const exists = users.some(
      (item) => item.mobile === cleanMobile || item.email === cleanEmail,
    );
    if (exists) return { ok: false, errors: { email: 'auth.err.exists' } };

    const created = {
      id: makeId('user'),
      name: name.trim(),
      mobile: cleanMobile,
      email: cleanEmail,
      password,
    };
    writeStore('users', [...users, created]);
    return { ok: true, user: startSession(created) };
  }, [startSession]);

  const signIn = useCallback(
    ({ identifier, password }) => {
      const raw = toEnDigits(identifier || '').trim();
      const isEmail = raw.includes('@');
      if (!isEmail && !isValidMobile(raw)) {
        return { ok: false, errors: { identifier: 'auth.err.identifier' } };
      }
      if (isEmail && !isValidEmail(raw)) {
        return { ok: false, errors: { identifier: 'auth.err.identifier' } };
      }
      if (!password || password.length < 6) {
        return { ok: false, errors: { password: 'auth.err.password' } };
      }

      const users = readUsers();
      const found = users.find(
        (item) =>
          (item.mobile === raw || item.email === raw.toLowerCase()) && item.password === password,
      );
      if (!found) return { ok: false, errors: { form: 'auth.err.credentials' } };
      return { ok: true, user: startSession(found) };
    },
    [startSession],
  );

  const signInWithGoogle = useCallback(
    () =>
      new Promise((resolve) => {
        window.setTimeout(() => {
          const users = readUsers();
          const googleUser =
            users.find((item) => item.email === 'negar@velvetique.demo') ?? {
              id: makeId('user'),
              name: 'نگار احمدی',
              mobile: '09120000000',
              email: 'negar@velvetique.demo',
              password: null,
              provider: 'google',
            };
          if (!users.some((item) => item.id === googleUser.id)) {
            writeStore('users', [...users, googleUser]);
          }
          resolve({ ok: true, user: startSession(googleUser) });
        }, 900);
      }),
    [startSession],
  );

  const signOut = useCallback(() => {
    setUser(null);
    writeStore('session', null);
  }, []);

  const saveAddress = useCallback(
    (address) => {
      const cleaned = { ...address, id: address.id || makeId('addr') };
      const exists = addresses.some((item) => item.id === cleaned.id);
      let next = exists
        ? addresses.map((item) => (item.id === cleaned.id ? cleaned : item))
        : [...addresses, cleaned];
      if (cleaned.isDefault || next.length === 1) {
        next = next.map((item) => ({ ...item, isDefault: item.id === cleaned.id }));
      }
      persistAddresses(next);
      return cleaned;
    },
    [addresses, persistAddresses],
  );

  const deleteAddress = useCallback(
    (id) => {
      const next = addresses.filter((item) => item.id !== id);
      const hasDefault = next.some((item) => item.isDefault);
      persistAddresses(
        !hasDefault && next.length ? next.map((item, index) => ({ ...item, isDefault: index === 0 })) : next,
      );
    },
    [addresses, persistAddresses],
  );

  const setDefaultAddress = useCallback(
    (id) => persistAddresses(addresses.map((item) => ({ ...item, isDefault: item.id === id }))),
    [addresses, persistAddresses],
  );

  const defaultAddress = useMemo(
    () => addresses.find((item) => item.isDefault) ?? addresses[0] ?? null,
    [addresses],
  );

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      loginOpen,
      loginTab,
      setLoginTab,
      openLogin,
      closeLogin,
      signUp,
      signIn,
      signInWithGoogle,
      signOut,
      addresses,
      defaultAddress,
      saveAddress,
      deleteAddress,
      setDefaultAddress,
    }),
    [
      user,
      loginOpen,
      loginTab,
      openLogin,
      closeLogin,
      signUp,
      signIn,
      signInWithGoogle,
      signOut,
      addresses,
      defaultAddress,
      saveAddress,
      deleteAddress,
      setDefaultAddress,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside an AuthProvider');
  return context;
}
