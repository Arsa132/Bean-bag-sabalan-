import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import Toasts from './Toasts.jsx';
import CartDrawer from './CartDrawer.jsx';
import CookieNotice from './CookieNotice.jsx';

export default function Layout() {
  const { pathname, hash } = useLocation();
  const { t } = useI18n();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }, [pathname, hash]);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        {t('header.skip')}
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <Toasts />
      <CookieNotice />
    </div>
  );
}
