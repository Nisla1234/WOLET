import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HERO_SLIDES } from '../data/site.js';
import { WesternCoastMapIllustration } from './Illustrations';

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label="WOLET featured highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') prevSlide();
        if (e.key === 'ArrowRight') nextSlide();
      }}
      tabIndex={0}
      className="relative w-full min-h-[500px] sm:min-h-[560px] lg:min-h-[600px] bg-[#0152A7] overflow-hidden focus:outline-none"
    >
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          aria-hidden={idx !== activeIndex}
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            idx === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          {slide.visualType === 'photo' && slide.image ? (
            <img
              src={slide.image}
              alt={slide.alt}
              loading={idx === 0 ? 'eager' : 'lazy'}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#0152A7] via-[#013D7D] to-[#0B2545] flex items-center justify-end pr-6 lg:pr-20">
              <div className="hidden lg:block w-[420px] opacity-90">
                <WesternCoastMapIllustration />
              </div>
            </div>
          )}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B2545]/92 via-[#0152A7]/78 to-[#013D7D]/45"
          />
        </div>
      ))}

      <div className="relative z-20 section-container min-h-[500px] sm:min-h-[560px] lg:min-h-[600px] flex items-center py-16">
        <div className="max-w-2xl text-white space-y-5 pr-4 sm:pr-0">
          <p className="text-xs sm:text-sm font-semibold text-[#FDD207]">
            Sri Lanka Urban Mobility
          </p>

          <h1 className="hero-headline text-white">{currentSlide.headline}</h1>

          <p className="text-base sm:text-lg text-white/95 max-w-xl leading-relaxed">
            {currentSlide.subline}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            <Link
              to="/services"
              className="inline-flex items-center justify-center bg-[#FDD207] hover:bg-[#eab900] text-[#0B2545] font-display font-semibold text-sm px-6 py-3.5 rounded-[12px] transition-colors whitespace-nowrap shrink-0"
            >
              Explore Our Services
            </Link>

            <Link
              to="/driver-partners"
              className="inline-flex items-center justify-center border border-white/75 hover:bg-white hover:text-[#0B2545] text-white font-display font-semibold text-sm px-6 py-3.5 rounded-[12px] transition-colors whitespace-nowrap shrink-0"
            >
              Become a Driver-Partner
            </Link>
          </div>
        </div>
      </div>

      {/* Dots + clean Prev / Next text controls */}
      <div className="absolute bottom-6 inset-x-0 z-20 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="text-xs font-semibold text-white/85 hover:text-[#FDD207] px-2 py-1 cursor-pointer"
        >
          Prev
        </button>
        <div className="flex items-center gap-2">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show slide ${idx + 1}: ${slide.headline}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === activeIndex
                  ? 'w-8 bg-[#FDD207]'
                  : 'w-2.5 bg-white/50 hover:bg-white'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="text-xs font-semibold text-white/85 hover:text-[#FDD207] px-2 py-1 cursor-pointer"
        >
          Next
        </button>
      </div>
    </section>
  );
}
