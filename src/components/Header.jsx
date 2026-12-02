import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Search, ShoppingBag, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import LanguageSwitcher from './LanguageSwitcher';
import UserMenu from './UserMenu';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useLocale } from '../i18n/LocaleContext';

export default function Header() {
  const { t, num } = useLocale();
  const { count, openCart, cartButtonRef } = useCart();
  const { user, openLogin, signOut } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: t('nav.home'), to: '/' },
    {
      label: t('nav.shop'),
      to: '/shop',
      children: [
        { label: t('nav.subSkincare'), to: '/shop?cat=skincare' },
        { label: t('nav.subMakeup'), to: '/shop?cat=makeup' },
        { label: t('nav.subHaircare'), to: '/shop?cat=haircare' },
        { label: t('nav.subBodycare'), to: '/shop?cat=bodycare' },
        { label: t('nav.subSuncare'), to: '/shop?cat=suncare' },
        { label: t('nav.subGifts'), to: '/shop?cat=gifts' },
      ],
    },
    {
      label: t('nav.collections'),
      to: '/shop?collection=new',
      children: [
        { label: t('nav.subBestsellers'), to: '/shop?collection=bestsellers' },
        { label: t('nav.subNew'), to: '/shop?collection=new' },
        { label: t('nav.subRitual'), to: '/product/ritual-gift-set' },
        { label: t('nav.subGifting'), to: '/shop?cat=gifts' },
      ],
    },
    { label: t('nav.about'), to: '/#about' },
    { label: t('nav.blog'), to: '/#faq' },
    { label: t('nav.contact'), to: '/#contact' },
  ];

  const isActive = (item) => {
    if (item.to === '/') return location.pathname === '/' && !location.hash;
    if (item.to.startsWith('/shop')) return location.pathname === '/shop';
    return false;
  };

  const linkBase =
    'relative text-[12px] font-medium text-plum/75 transition duration-200 hover:text-plum';

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-cream/95 shadow-soft backdrop-blur-md' : 'bg-cream'
      }`}
    >
      <div className="mx-auto flex max-w-shell items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-8 sm:py-3.5 lg:px-10">
        <Link
          to="/"
          className="shrink-0 rounded-lg"
          aria-label={t('brand.full')}
        >
          <BrandLogo />
        </Link>

        <nav aria-label={t('header.mainNav')} className="hidden lg:block">
          <ul className="flex items-center gap-6 xl:gap-8">
            {navItems.map((item) =>
              item.children ? (
                <li key={item.label} className="group relative">
                  <Link
                    to={item.to}
                    aria-haspopup="true"
                    className={`${linkBase} flex items-center gap-1 ${
                      isActive(item) ? 'text-plum' : ''
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className="h-3 w-3 transition duration-200 group-hover:rotate-180"
                      aria-hidden="true"
                    />
                  </Link>
                  <div className="invisible absolute start-0 top-full z-10 w-52 pt-4 opacity-0 transition duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <ul className="rounded-xl border border-blush-deep/60 bg-white p-2 shadow-lift">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <Link
                            to={child.to}
                            className="block rounded-lg px-3 py-2 text-[12px] text-plum/75 transition duration-200 hover:bg-blush hover:text-plum"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    aria-current={isActive(item) ? 'page' : undefined}
                    className={`${linkBase} inline-block pb-1 ${
                      isActive(item)
                        ? 'text-plum after:absolute after:-bottom-0.5 after:start-0 after:h-[2px] after:w-full after:bg-brand after:content-[""]'
                        : ''
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-0.5 sm:gap-1.5">
          <LanguageSwitcher className="me-0.5" />

          <button
            type="button"
            aria-label={t('header.search')}
            className="hidden h-10 w-10 place-items-center rounded-full text-plum transition duration-200 hover:bg-blush hover:text-brand sm:grid"
          >
            <Search className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>

          <UserMenu />

          <button
            ref={cartButtonRef}
            type="button"
            onClick={openCart}
            aria-label={t('header.cartCount', { count: num(count) })}
            className="relative grid h-10 w-10 place-items-center rounded-full text-plum transition duration-200 hover:bg-blush hover:text-brand"
          >
            <span key={`icon-${count}`} className={count > 0 ? 'animate-cart-bump' : ''}>
              <ShoppingBag className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            <span
              key={count}
              aria-hidden="true"
              className={`absolute end-1 top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-brand px-1 text-[10px] font-semibold leading-none text-white ${
                count > 0 ? 'animate-badge-pop' : ''
              }`}
            >
              {num(count)}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t('header.closeMenu') : t('header.openMenu')}
            className="grid h-10 w-10 place-items-center rounded-full text-plum transition duration-200 hover:bg-blush hover:text-brand lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden bg-cream transition-[max-height,visibility] duration-300 ease-out lg:hidden ${
          menuOpen
            ? 'visible max-h-[72vh] overflow-y-auto border-t border-blush-deep/70'
            : 'invisible max-h-0'
        }`}
      >
        <nav aria-label={t('header.mobileNav')} className="px-3 pb-5 pt-2 sm:px-8">
          <ul className="space-y-0.5">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  className="flex items-center justify-between rounded-lg px-3 py-3 text-[13px] font-medium text-plum transition hover:bg-blush"
                >
                  {item.label}
                  {item.children ? (
                    <ChevronDown className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  ) : null}
                </Link>
                {item.children ? (
                  <ul className="mb-1 ms-4 space-y-0.5 border-s border-blush-deep ps-3">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <Link
                          to={child.to}
                          className="block rounded px-2 py-2 text-[12px] text-muted transition hover:text-brand"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>

          <div className="mt-3 border-t border-blush-deep/70 pt-3">
            {user ? (
              <div className="flex items-center justify-between gap-3 px-3 py-1">
                <Link to="/account" className="flex items-center gap-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-sm font-bold text-white">
                    {user.name?.[0] ?? 'و'}
                  </span>
                  <span className="text-[13px] font-medium text-plum">{user.name}</span>
                </Link>
                <button
                  type="button"
                  onClick={signOut}
                  className="text-[12px] text-brand hover:underline"
                >
                  {t('user.logout')}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => openLogin('signin')}
                className="btn-primary w-full"
              >
                {t('auth.signIn')} / {t('auth.signUp')}
              </button>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
