import { AnimatedCounter, Reveal } from '../MotionPrimitives';

export default function NumbersBarSection() {
  // TODO: Pass numeric `value` props once verified operational figures are ready
  const metrics = [
    {
      placeholder: '{CITIES}',
      label: 'Cities & corridors',
    },
    {
      placeholder: '{DRIVERS}',
      label: 'Driver-partners',
    },
    {
      placeholder: '{RIDES}',
      label: 'Completed rides',
    },
    {
      placeholder: '{RATING}',
      label: 'Average rating',
    },
  ];

  return (
    <section
      aria-label="Platform metrics"
      className="bg-[var(--wolet-yellow)] text-[var(--navy)] py-16 sm:py-24"
    >
      <div className="wolet-container">
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
            {metrics.map((item) => (
              <div
                key={item.placeholder}
                className="border-t border-[var(--navy)]/20 pt-5 space-y-1.5"
              >
                <p className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.03em] text-[var(--navy)] tabular-nums">
                  <AnimatedCounter placeholder={item.placeholder} />
                </p>
                <p className="text-sm sm:text-base font-medium text-[var(--navy)]/80">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
