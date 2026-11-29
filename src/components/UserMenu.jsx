import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, LogOut, Package, ShieldCheck, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLocale } from '../i18n/LocaleContext';

export default function UserMenu({ compact = false }) {
  const { user, isAdmin, openLogin, signOut } = useAuth();
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const wrapper = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (wrapper.current && !wrapper.current.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (!user) {
    return (
      <button
        type="button"
        onClick={() => openLogin('signin')}
        aria-label={t('header.account')}
        className={`${compact ? 'grid h-9 w-9 place-items-center rounded-full' : 'hidden h-10 w-10 place-items-center rounded-full sm:grid'} text-plum transition duration-200 hover:bg-blush hover:text-brand`}
      >
        <User className="h-[18px] w-[18px]" aria-hidden="true" />
      </button>
    );
  }

  const initial = user.name?.trim()?.[0] ?? 'و';
  const item =
    'flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[13px] text-plum transition hover:bg-blush';

  return (
    <div ref={wrapper} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={t('user.hello', { name: user.name })}
        className="flex items-center gap-2 rounded-full py-1 ps-1 pe-2 text-plum transition duration-200 hover:bg-blush"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-sm font-bold text-white">
          {initial}
        </span>
        <span className="hidden max-w-[7rem] truncate text-[12px] font-medium lg:block">
          {user.name.split(' ')[0]}
        </span>
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute end-0 top-full z-50 mt-2 w-56 animate-pop-in rounded-xl border border-blush-deep/60 bg-white p-2 shadow-lift"
        >
          <p className="px-3 py-2 text-[11px] text-muted">
            {t('user.hello', { name: user.name })}
          </p>
          <Link to="/account" role="menuitem" onClick={() => setOpen(false)} className={item}>
            <User className="h-4 w-4 text-brand" aria-hidden="true" />
            {t('user.myAccount')}
          </Link>
          <Link
            to="/account?tab=orders"
            role="menuitem"
            onClick={() => setOpen(false)}
            className={item}
          >
            <Package className="h-4 w-4 text-brand" aria-hidden="true" />
            {t('user.orders')}
          </Link>
          <Link
            to="/account?tab=wishlist"
            role="menuitem"
            onClick={() => setOpen(false)}
            className={item}
          >
            <Heart className="h-4 w-4 text-brand" aria-hidden="true" />
            {t('user.wishlist')}
          </Link>
          {isAdmin ? (
            <Link to="/admin" role="menuitem" onClick={() => setOpen(false)} className={item}>
              <ShieldCheck className="h-4 w-4 text-brand" aria-hidden="true" />
              {t('admin.title')}
            </Link>
          ) : null}
          <div className="my-1 h-px bg-blush-deep/70" />
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              signOut();
            }}
            className={`${item} w-full text-start`}
          >
            <LogOut className="h-4 w-4 text-brand" aria-hidden="true" />
            {t('user.logout')}
          </button>
        </div>
      ) : null}
    </div>
  );
}
