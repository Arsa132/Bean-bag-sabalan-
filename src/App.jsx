import { CartProvider } from './context/CartContext';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import HeroCarousel from './components/HeroCarousel';
import TrustStrip from './components/TrustStrip';
import CategoryGrid from './components/CategoryGrid';
import PromoBanner from './components/PromoBanner';
import BestSellers from './components/BestSellers';
import ServiceStrip from './components/ServiceStrip';
import Footer from './components/Footer';

export default function App() {
  return (
    <CartProvider>
      <a
        href="#main"
        className="sr-only rounded-lg bg-plum px-4 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]"
      >
        Skip to content
      </a>

      <div className="flex min-h-screen flex-col bg-cream">
        <AnnouncementBar />
        <Header />

        <main id="main">
          <HeroCarousel />

          <div id="about" className="scroll-mt-24">
            <TrustStrip />
          </div>

          <CategoryGrid />
          <PromoBanner />
          <BestSellers />
          <ServiceStrip />
        </main>

        <Footer />
      </div>
    </CartProvider>
  );
}
