import { ShieldCheck, Target, Heart, Eye, MapPin } from 'lucide-react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { Reveal, SafeImage, PillLink } from '../components/MotionPrimitives';
// REPLACE WITH REAL WOLET PHOTO
import colomboLotusCityscapeImg from '../assets/images/colombo-lotus-cityscape.png';

export default function About() {
  usePageMetadata({
    title: 'About WOLET – Mobility Across Sri Lanka',
    description:
      'Learn about WOLET, our vision and mission, core safety standards, and our operational focus in Colombo, Gampaha, and Kalutara.',
  });

  const values = [
    {
      num: '01',
      icon: ShieldCheck,
      title: 'Safety First',
      desc: 'We prioritize passenger and driver security through clear verification standards, respectful trip guidelines, and responsive local support.',
    },
    {
      num: '02',
      icon: Heart,
      title: 'Built Around Drivers',
      desc: 'Supporting independent driver-partners across Sri Lanka with respectful collaboration and straightforward subscription plans.',
    },
    {
      num: '03',
      icon: Target,
      title: 'Transparent Fares',
      desc: 'Removing guesswork with clear route previews, straightforward policies, and honest communication on every trip.',
    },
  ];

  const districts = [
    { name: 'Colombo', focus: 'Commercial center, urban corridors, and daily commuter networks.' },
    { name: 'Gampaha', focus: 'Suburban residential hubs, airport access, and regional routes.' },
    { name: 'Kalutara', focus: 'Coastal transit corridors connecting southern suburbs to Colombo.' },
  ];

  return (
    <div className="bg-[var(--paper)] text-[var(--navy)]">
      {/* Hero Banner (--wolet-blue) */}
      <section className="bg-[var(--wolet-blue)] text-white py-14 sm:py-20 lg:py-24">
        <div className="wolet-container">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-yellow)]">
              Your Smart Transit Partner
            </p>
            <h1 className="wolet-page-h1 text-white">
              About <span className="text-[var(--wolet-yellow)]">WOLET.</span>
            </h1>
            <p className="text-sm sm:text-lg text-[var(--muted-blue)] max-w-2xl leading-relaxed">
              A clearer, dependable way to connect passengers and independent driver-partners across Sri Lanka.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content + Vision & Mission (--paper) */}
      <section className="wolet-section-pad bg-[var(--paper)]">
        <div className="wolet-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-blue)]">
                  Who We Are
                </p>
                <h2 className="wolet-section-h2 text-[var(--navy)]">
                  Built for everyday travel in Sri Lanka.
                </h2>
                <p className="text-[var(--muted-light)] leading-relaxed text-sm sm:text-base">
                  WOLET is a Sri Lankan mobility platform connecting passengers with independent driver-partners across urban and suburban routes.
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-[var(--line-light)]">
                <div className="p-5 rounded-[20px] bg-white border border-[var(--line-light)] space-y-2">
                  <div className="flex items-center gap-2.5 text-[var(--navy)] font-bold">
                    <span className="w-8 h-8 rounded-[10px] bg-[var(--wolet-yellow)] flex items-center justify-center text-[var(--navy)] shrink-0">
                      <Eye strokeWidth={1.75} className="w-4 h-4" />
                    </span>
                    <span className="text-xs uppercase tracking-[0.08em] text-[var(--wolet-blue)]">
                      Our Vision
                    </span>
                  </div>
                  <p className="text-sm sm:text-base font-medium text-[var(--navy)]">
                    To be Sri Lanka&apos;s most trusted local mobility platform.
                  </p>
                </div>

                <div className="p-5 rounded-[20px] bg-white border border-[var(--line-light)] space-y-2">
                  <div className="flex items-center gap-2.5 text-[var(--navy)] font-bold">
                    <span className="w-8 h-8 rounded-[10px] bg-[var(--wolet-yellow)] flex items-center justify-center text-[var(--navy)] shrink-0">
                      <Target strokeWidth={1.75} className="w-4 h-4" />
                    </span>
                    <span className="text-xs uppercase tracking-[0.08em] text-[var(--wolet-blue)]">
                      Our Mission
                    </span>
                  </div>
                  <p className="text-sm sm:text-base font-medium text-[var(--navy)]">
                    To provide a convenient and transparent transport experience for everyone.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
                <PillLink to="/drive" variant="primary">
                  Become a Driver
                </PillLink>
                <PillLink to="/ride" variant="outline-light" showArrow={false}>
                  Book a Ride
                </PillLink>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -bottom-4 -right-4 w-full h-full rounded-[20px] bg-[var(--wolet-yellow)]"
                />
                <div className="relative rounded-[20px] overflow-hidden border border-[var(--line-light)] aspect-[4/3] bg-[var(--wolet-blue)]">
                  {/* REPLACE WITH REAL WOLET PHOTO */}
                  <SafeImage
                    src={colomboLotusCityscapeImg}
                    alt="Colombo Lotus Tower and Sri Lankan cityscape"
                    width={800}
                    height={600}
                    className="w-full h-full object-cover object-center"
                    fallbackTitle="Colombo Cityscape"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values (--wolet-blue) */}
      <section className="wolet-section-pad bg-[var(--wolet-blue)] text-white">
        <div className="wolet-container space-y-10">
          <Reveal>
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-yellow)]">
                Our Core Values
              </p>
              <h2 className="wolet-section-h2 text-white">
                What guides our work
              </h2>
              <p className="text-[var(--muted-blue)] text-sm sm:text-base leading-relaxed">
                Our principles shape every journey, driver partnership, and policy we publish.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <Reveal key={val.num} delay={idx * 0.06}>
                  <div className="h-full bg-[var(--blue-dark)] p-6 sm:p-8 rounded-[20px] border border-[var(--line-blue)] space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold tracking-[0.12em] text-[var(--wolet-yellow)] tabular-nums">
                        {val.num}
                      </span>
                      <div className="w-11 h-11 rounded-[12px] bg-[var(--wolet-yellow)] text-[var(--navy)] flex items-center justify-center">
                        <Icon strokeWidth={1.75} className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-extrabold text-white">
                      {val.title}
                    </h3>
                    <p className="text-[var(--muted-blue)] text-sm leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Operational Focus Areas (--paper) */}
      <section className="wolet-section-pad bg-[var(--paper)]">
        <div className="wolet-container space-y-8">
          <Reveal>
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-blue)]">
                Operational Focus
              </p>
              <h2 className="wolet-section-h2 text-[var(--navy)]">
                Western Province Coverage
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {districts.map((d) => (
              <div
                key={d.name}
                className="p-6 rounded-[20px] bg-white border border-[var(--line-light)] space-y-2 hover:-translate-y-1 hover:border-[var(--wolet-blue)] transition-all duration-300"
              >
                <div className="flex items-center gap-2 text-[var(--navy)] font-bold">
                  <MapPin strokeWidth={1.75} className="w-4 h-4 text-[var(--wolet-blue)] shrink-0" />
                  <h3 className="font-display font-extrabold text-lg">{d.name}</h3>
                </div>
                <p className="text-sm text-[var(--muted-light)] leading-relaxed">{d.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
