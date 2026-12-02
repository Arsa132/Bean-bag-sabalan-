import HeroCarousel from '../components/HeroCarousel';
import TrustStrip from '../components/TrustStrip';
import CategoryGrid from '../components/CategoryGrid';
import PromoBanner from '../components/PromoBanner';
import BestSellers from '../components/BestSellers';
import ServiceStrip from '../components/ServiceStrip';
import FaqSection from '../components/FaqSection';

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <div id="about" className="scroll-mt-24">
        <TrustStrip />
      </div>
      <CategoryGrid />
      <PromoBanner />
      <BestSellers />
      <ServiceStrip />
      <FaqSection />
    </>
  );
}
