import { useState } from 'react';
import { ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';
import { Reveal } from '../MotionPrimitives';

// Toggle to true once verified passenger and driver testimonials are supplied
export const SHOW_TESTIMONIALS = false;

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!SHOW_TESTIMONIALS) {
    return null;
  }

  // TODO: Replace placeholder entries below with verified passenger and driver-partner quotes
  const testimonials = [
    {
      role: 'Passenger',
      quote: '{PASSENGER_QUOTE_1}',
      author: '{PASSENGER_NAME_1}',
      location: '{PASSENGER_CITY_1}',
    },
    {
      role: 'Driver-Partner',
      quote: '{DRIVER_QUOTE_1}',
      author: '{DRIVER_NAME_1}',
      location: '{DRIVER_CITY_1}',
    },
  ];

  const current = testimonials[activeIndex];

  return (
    <section className="bg-white text-[var(--navy)] wolet-section-pad">
      <div className="wolet-container space-y-10">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-blue)]">
                Testimonials
              </p>
              <h2 className="wolet-section-h2 text-[var(--navy)]">
                Stories from Sri Lankan roads.
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
                }
                className="w-11 h-11 rounded-full border border-[rgba(11,37,69,0.15)] inline-flex items-center justify-center text-[var(--navy)] hover:border-[var(--wolet-blue)] transition-colors cursor-pointer"
              >
                <ChevronLeft strokeWidth={1.75} className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() =>
                  setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
                }
                className="w-11 h-11 rounded-full border border-[rgba(11,37,69,0.15)] inline-flex items-center justify-center text-[var(--navy)] hover:border-[var(--wolet-blue)] transition-colors cursor-pointer"
              >
                <ChevronRight strokeWidth={1.75} className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Reveal>

        <article className="bg-[var(--paper)] rounded-[20px] border border-[rgba(11,37,69,0.10)] p-8 sm:p-10 space-y-6">
          <MessageSquare strokeWidth={1.75} className="w-5 h-5 text-[var(--wolet-blue)]" />
          <p className="font-display font-bold text-xl sm:text-2xl text-[var(--navy)] leading-snug">
            {current.quote}
          </p>
          <div className="pt-4 border-t border-[rgba(11,37,69,0.10)] text-sm text-[var(--muted-light)]">
            <span className="font-bold text-[var(--navy)]">{current.author}</span>
            <span className="mx-2">·</span>
            <span>
              {current.role} · {current.location}
            </span>
          </div>
        </article>
      </div>
    </section>
  );
}
