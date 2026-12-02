import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { LocaleProvider, useLocale } from './i18n/LocaleContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { ComplianceProvider } from './context/ComplianceContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import Footer from './components/Footer';
import BottomNav from './components/BottomNav';
import MiniCartDrawer from './components/MiniCartDrawer';
import LoginModal from './components/LoginModal';
import SupportButton from './components/SupportButton';
import ToastHost from './components/ToastHost';
import FlyToCart from './components/FlyToCart';
import LoadingScreen from './components/effects/LoadingScreen';
import CursorGlow from './components/effects/CursorGlow';
import ScrollReveal from './components/effects/ScrollReveal';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import TrackOrderPage from './pages/TrackOrderPage';
import AccountPage from './pages/AccountPage';
import LegalPage from './pages/LegalPage';
import SupportPage from './pages/SupportPage';
import InvoicePage from './pages/InvoicePage';
import AdminPage from './pages/AdminPage';
import CookieConsent from './components/CookieConsent';
import ErrorBoundary from './components/ErrorBoundary';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function NotFound() {
  const { t } = useLocale();
  return (
    <div className="mx-auto max-w-md px-5 py-24 text-center">
      <h1 className="font-serif text-2xl text-plum">{t('common.notFound')}</h1>
      <Link to="/" className="btn-primary mt-6">
        {t('common.backHome')}
      </Link>
    </div>
  );
}

function Shell() {
  const location = useLocation();
  const { t } = useLocale();

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <LoadingScreen />
      <CursorGlow />
      <a
        href="#main"
        className="sr-only rounded-lg bg-plum px-4 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[90]"
      >
        {t('common.skipToContent')}
      </a>

      <AnnouncementBar />
      <Header />

      <main id="main" className="flex-1 pb-16 lg:pb-0">
        <div key={location.pathname + location.search} className="page-enter">
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/product/:id" element={<ProductPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/order" element={<TrackOrderPage />} />
              <Route path="/order/:code" element={<TrackOrderPage />} />
              <Route path="/invoice/:code" element={<InvoicePage />} />
              <Route path="/account" element={<AccountPage />} />
              <Route path="/legal/:slug" element={<LegalPage />} />
              <Route path="/support" element={<SupportPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </ErrorBoundary>
        </div>
      </main>

      <Footer />
      <BottomNav />
      <MiniCartDrawer />
      <LoginModal />
      <SupportButton />
      <CookieConsent />
      <ToastHost />
      <FlyToCart />
      <ScrollReveal />
      <ScrollManager />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LocaleProvider>
        <ToastProvider>
          <AuthProvider>
            <ComplianceProvider>
              <CartProvider>
                <WishlistProvider>
                  <Shell />
                </WishlistProvider>
              </CartProvider>
            </ComplianceProvider>
          </AuthProvider>
        </ToastProvider>
      </LocaleProvider>
    </BrowserRouter>
  );
}
