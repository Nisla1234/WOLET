import { Reveal } from '../MotionPrimitives';
import { WoletPinMark } from '../WoletBrandMark';
import PhoneMockup from '../PhoneMockup';
import AppStoreBadges from '../AppStoreBadges';

export default function AppDownloadSection() {
  const pinSlots = Array.from({ length: 12 });

  return (
    <section
      id="download-app"
      className="wolet-blue-surface relative bg-[var(--wolet-blue)] text-white wolet-section-pad overflow-hidden"
    >
      {/* Subtle low-contrast flat pin "O" pattern (blue on blue, no gradients) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 grid grid-cols-4 sm:grid-cols-6 gap-12 p-8 items-center justify-items-center"
      >
        {pinSlots.map((_, idx) => (
          <WoletPinMark
            key={idx}
            className="w-16 h-20 opacity-40"
            color="#014791"
            innerColor="#0152A7"
          />
        ))}
      </div>

      <div className="wolet-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-7 space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-yellow)]">
              Download the app
            </p>
            <h2 className="wolet-page-h1 text-white max-w-xl">
              Your next <span className="text-[var(--wolet-yellow)]">ride</span>, ready in a tap.
            </h2>
            <p className="text-base sm:text-lg text-[var(--muted-blue)] max-w-lg leading-relaxed">
              Book Tuk, Mini car, Car, or Van rides across Colombo, Gampaha, and Kalutara—or drive on your own schedule.
            </p>
            <div className="pt-2">
              <AppStoreBadges tone="blue" />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <PhoneMockup animateRoute={false} float />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
