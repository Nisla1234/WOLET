import { usePageSeo } from '../lib/seo';
import HeroSlider from '../components/HeroSlider';
import VehicleCards from '../components/VehicleCards';
import ValuesStrip from '../components/ValuesStrip';
import WhoWeAre from '../components/WhoWeAre';
import HowItWorks from '../components/HowItWorks';
import LocationsBanner from '../components/LocationsBanner';
import SplitAudience from '../components/SplitAudience';
import WhyWolet from '../components/WhyWolet';
import CtaBand from '../components/CtaBand';

export default function HomePage() {
  usePageSeo('/');

  return (
    <>
      <HeroSlider />
      <VehicleCards />
      <ValuesStrip />
      <WhoWeAre />
      <HowItWorks />
      <LocationsBanner />
      <SplitAudience />
      <WhyWolet />
      <CtaBand />
    </>
  );
}
