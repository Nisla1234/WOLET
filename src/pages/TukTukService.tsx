import { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { Reveal, SafeImage, PillLink } from '../components/MotionPrimitives';
// REPLACE WITH REAL WOLET PHOTO
import tukStreetImg from '../assets/images/colombo_tuktuk_street_1796928485898.jpg';

export default function TukTukService() {
  usePageMetadata({
    title: 'Tuk Tuk Rides – Sri Lankan Three-Wheeler Transit | WOLET',
    description:
      'Learn about WOLET Tuk Tuk Rides in Sri Lanka—built for nimble city commutes, local area travel, and clear route enquiries.',
  });

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const benefits = [
    {
      title: 'Ideal for city traffic',
      desc: 'Move through peak-hour congestion with the agility of a local three-wheeler.',
    },
    {
      title: 'Local area drivers',
      desc: 'Connect with neighborhood driver-partners who know Sri Lankan urban routes well.',
    },
    {
      title: 'Transparent route guidance',
      desc: 'Clear distance and route information shown before you start your trip.',
    },
  ];

  const steps = [
    {
      num: '01',
      title: 'Set Your Location',
      desc: 'Enter your pickup point and destination using Sri Lanka address search.',
    },
    {
      num: '02',
      title: 'Select Tuk Tuk Rides',
      desc: 'Choose the Tuk Tuk category for nimble city and neighborhood travel.',
    },
    {
      num: '03',
      title: 'Preview & Submit',
      desc: 'Check your driving route on the interactive map and submit your enquiry.',
    },
  ];

  const faqs = [
    {
      q: 'What is WOLET Tuk Tuk Rides?',
      a: 'Tuk Tuk Rides is a local three-wheeler category built for convenient everyday travel across busy Sri Lankan streets and neighborhood lanes.',
    },
    {
      q: 'How can I plan a Tuk Tuk ride enquiry?',
      a: 'Visit the Ride page, select your Pickup Location and Destination using Sri Lanka address search, choose Tuk Tuk Rides, and submit your route enquiry.',
    },
    {
      q: 'How can tuk-tuk owners join as driver-partners?',
      a: 'Three-wheeler drivers can apply through the Drive with WOLET page and choose Tuk Tuk as their vehicle category.',
    },
  ];

  return (
    <div className="bg-[var(--paper)] text-[var(--navy)]">
      {/* Page Hero (--wolet-blue) */}
      <section className="bg-[var(--wolet-blue)] text-white py-14 sm:py-20 lg:py-24">
        <div className="wolet-container">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-yellow)]">
              Service Detail · Category 01
            </p>
            <h1 className="wolet-page-h1 text-white">
              Tuk Tuk <span className="text-[var(--wolet-yellow)]">Rides.</span>
            </h1>
            <p className="text-sm sm:text-lg text-[var(--muted-blue)] max-w-2xl leading-relaxed">
              Local Sri Lankan three-wheeler transit built for busy city avenues and neighborhood streets.
            </p>
          </div>
        </div>
      </section>

      {/* Main Split (--paper) */}
      <section className="wolet-section-pad bg-[var(--paper)]">
        <div className="wolet-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-blue)]">
                  Local City Mobility
                </p>
                <h2 className="wolet-section-h2 text-[var(--navy)]">
                  Navigate Sri Lankan streets with ease.
                </h2>
                <p className="text-[var(--muted-light)] leading-relaxed text-sm sm:text-base">
                  Navigate bustling city streets and neighborhood lanes quickly and affordably with our local tuk-tuk driver-partner network.
                </p>
              </div>

              <div className="space-y-3 pt-1">
                {benefits.map((b) => (
                  <div
                    key={b.title}
                    className="flex items-start gap-3.5 p-4 rounded-[20px] bg-white border border-[var(--line-light)]"
                  >
                    <CheckCircle2
                      strokeWidth={1.75}
                      className="w-5 h-5 text-[var(--wolet-blue)] shrink-0 mt-0.5"
                    />
                    <div>
                      <h3 className="font-display font-extrabold text-[var(--navy)] text-sm">
                        {b.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--muted-light)] mt-0.5 leading-relaxed">
                        {b.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <PillLink to="/ride?category=tuktuk" variant="primary">
                  Plan a Tuk Tuk Ride
                </PillLink>
                <PillLink to="/drive" variant="outline-light" showArrow={false}>
                  Register a Tuk Tuk
                </PillLink>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -bottom-4 -right-4 w-full h-full rounded-[20px] bg-[var(--wolet-yellow)]"
                />
                <div className="relative rounded-[20px] overflow-hidden border border-[var(--line-light)] bg-[var(--wolet-blue)] aspect-[4/3]">
                  {/* REPLACE WITH REAL WOLET PHOTO */}
                  <SafeImage
                    src={tukStreetImg}
                    alt="Sri Lankan three-wheeler tuk-tuk on Galle Road in Colombo"
                    width={800}
                    height={600}
                    className="w-full h-full object-cover object-center"
                    fallbackTitle="Tuk Tuk Rides"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* How It Works (--wolet-blue) */}
      <section className="wolet-section-pad bg-[var(--wolet-blue)] text-white">
        <div className="wolet-container space-y-10">
          <Reveal>
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-yellow)]">
                Passenger Journey
              </p>
              <h2 className="wolet-section-h2 text-white">
                How the Tuk Tuk journey works
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 0.06}>
                <div className="h-full bg-[var(--blue-dark)] p-6 sm:p-7 rounded-[20px] border border-[var(--line-blue)] space-y-3">
                  <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-[var(--wolet-yellow)] text-[var(--navy)] text-xs font-bold tabular-nums">
                    Step {step.num}
                  </span>
                  <h3 className="font-display font-extrabold text-white text-lg">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[var(--muted-blue)] leading-relaxed">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs (--paper) */}
      <section className="wolet-section-pad bg-[var(--paper)]">
        <div className="wolet-container max-w-4xl space-y-8">
          <div className="text-center space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-blue)]">
              Tuk Tuk FAQs
            </p>
            <h2 className="wolet-section-h2 text-[var(--navy)]">
              Frequently asked questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-[20px] border border-[var(--line-light)] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[56px] flex items-center justify-between gap-4 p-5 text-left font-bold text-sm sm:text-base text-[var(--navy)] hover:bg-[var(--paper)]/60 transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp strokeWidth={1.75} className="w-5 h-5 text-[var(--wolet-blue)] shrink-0" />
                    ) : (
                      <ChevronDown strokeWidth={1.75} className="w-5 h-5 text-[var(--muted-light)] shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-[var(--muted-light)] leading-relaxed border-t border-[var(--line-light)] pt-3.5">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
