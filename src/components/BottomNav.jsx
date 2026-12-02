import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, Store, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useLocale } from '../i18n/LocaleContext';

export default function BottomNav() {
  const { t, num } = useLocale();
  const { count } = useCart();
  const { user, openLogin } = useAuth();
  const { pathname } = useLocation();

  const items = [
    { key: 'home', to: '/', label: t('bottom.home'), Icon: Home },
    { key: 'shop', to: '/shop', label: t('bottom.shop'), Icon: Store },
    { key: 'cart', to: '/cart', label: t('bottom.cart'), Icon: ShoppingBag, badge: count },
  ];

  const base =
    'flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[10px] font-medium transition duration-200';

  return (
    <nav
      aria-label={t('nav.bottom')}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-blush-deep/70 bg-cream/95 pb-safe backdrop-blur-md lg:hidden"
    >
      <ul className="mx-auto flex max-w-md items-stretch">
        {items.map(({ key, to, label, Icon, badge }) => {
          const active = pathname === to;
          return (
            <li key={key} className="flex flex-1">
              <Link
                to={to}
                aria-current={active ? 'page' : undefined}
                className={`${base} ${active ? 'text-brand' : 'text-plum/65 hover:text-plum'}`}
              >
                <span className="relative">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  {badge ? (
                    <span className="absolute -end-2 -top-1.5 grid h-4 min-w-[16px] place-items-center rounded-full bg-brand px-1 text-[9px] font-bold text-white">
                      {num(badge)}
                    </span>
                  ) : null}
                </span>
                {label}
              </Link>
            </li>
          );
        })}

        <li className="flex flex-1">
          {user ? (
            <Link
              to="/account"
              aria-current={pathname === '/account' ? 'page' : undefined}
              className={`${base} ${
                pathname === '/account' ? 'text-brand' : 'text-plum/65 hover:text-plum'
              }`}
            >
              <span className="grid h-5 w-5 place-items-center rounded-full bg-brand text-[9px] font-bold text-white">
                {user.name?.[0] ?? 'و'}
              </span>
              {t('bottom.account')}
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => openLogin('signin')}
              className={`${base} text-plum/65 hover:text-plum`}
            >
              <User className="h-5 w-5" aria-hidden="true" />
              {t('bottom.account')}
            </button>
          )}
        </li>
      </ul>
    </nav>
  );
}
