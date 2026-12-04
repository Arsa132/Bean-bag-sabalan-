import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';
import { useStore } from '../store.jsx';
import AccentPicker from './AccentPicker.jsx';
import { IconCart, IconClose, IconMenu } from './icons.jsx';
import TestRideDialog from './TestRideDialog.jsx';

const LINKS = [
  { to: '/', label: 'nav.home', key: 'home' },
  { to: '/bikes', label: 'nav.bikes', key: 'bikes' },
  { to: '/accessories', label: 'nav.accessories', key: 'accessories' },
  { to: '/accessories', label: 'nav.gear', key: 'gear', highlight: false },
  { to: '/#community', label: 'nav.community', key: 'community' },
  { to: '/#about', label: 'nav.about', key: 'about' },
];

export default function Header() {
  const { count, openDrawer } = useStore();
  const { t, lang, setLang } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const [testRideOpen, setTestRideOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => event.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const isActive = (link) => {
    if (link.highlight === false) return false;
    if (link.to.includes('#')) return location.pathname === '/' && location.hash === link.to.slice(1);
    if (link.to === '/') return location.pathname === '/' && !location.hash;
    return location.pathname === link.to;
  };

  return (
    <>
      <header className="site-header">
        <div className="shell header-inner">
          <Link to="/" className="logo" aria-label={t('brand.home')}>
            <span className="logo-first">{t('brand.first')}</span>
            <span className="logo-accent">{t('brand.last')}</span>
          </Link>

          <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main">
            {LINKS.map((link) => (
              <NavLink
                key={link.key}
                to={link.to}
                className={`nav-link${isActive(link) ? ' is-active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {t(link.label)}
              </NavLink>
            ))}
            <button type="button" className="btn btn-primary btn-sm nav-cta" onClick={() => setTestRideOpen(true)}>
              {t('nav.testRide')}
            </button>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="lang-btn"
              onClick={() => setLang(lang === 'en' ? 'fa' : 'en')}
              aria-label={t('header.lang')}
              lang={lang === 'en' ? 'fa' : 'en'}
            >
              {lang === 'en' ? 'فا' : 'EN'}
            </button>

            <AccentPicker />

            <button
              type="button"
              className="icon-btn"
              onClick={openDrawer}
              aria-label={t('header.openCart', { count })}
            >
              <IconCart />
              {count > 0 && <span className="cart-badge">{count}</span>}
            </button>

            <button type="button" className="btn btn-primary btn-sm header-cta" onClick={() => setTestRideOpen(true)}>
              {t('nav.testRide')}
            </button>

            <button
              type="button"
              className="icon-btn menu-toggle"
              onClick={() => setMenuOpen((value) => !value)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? t('header.closeMenu') : t('header.openMenu')}
            >
              {menuOpen ? <IconClose /> : <IconMenu />}
            </button>
          </div>
        </div>
      </header>

      <TestRideDialog open={testRideOpen} onClose={() => setTestRideOpen(false)} />
    </>
  );
}
