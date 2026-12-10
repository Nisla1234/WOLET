import { usePageMetadata } from '../hooks/usePageMetadata';
import { BigRunningBar } from '../components/MotionPrimitives';
import HeroSection from '../components/home/HeroSection';
import HowItWorksSection from '../components/home/HowItWorksSection';
import RideOptionsSection from '../components/home/RideOptionsSection';
import ForDriversSection from '../components/home/ForDriversSection';
import SafetySection from '../components/home/SafetySection';
import NumbersBarSection from '../components/home/NumbersBarSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import AppDownloadSection from '../components/home/AppDownloadSection';
import ContactSection from '../components/home/ContactSection';

export default function Home() {
  usePageMetadata({
    title: 'WOLET – Your Smart Transit Partner in Sri Lanka',
    description:
      'Get a ride in minutes across Sri Lanka. WOLET connects passengers with verified driver-partners for fair fares and clear travel.',
  });

  return (
    <div className="bg-[var(--paper)] text-[var(--navy)]">
      <HeroSection />
      <BigRunningBar />
      <HowItWorksSection />
      <RideOptionsSection />
      <ForDriversSection />
      <SafetySection />
      <NumbersBarSection />
      <TestimonialsSection />
      <AppDownloadSection />
      <ContactSection />
    </div>
  );
}
