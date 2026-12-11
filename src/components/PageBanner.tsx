import { RouteLineDivider } from './Illustrations';

interface PageBannerProps {
  title: string;
  subtitle?: string;
}

export default function PageBanner({ title, subtitle }: PageBannerProps) {
  return (
    <section className="bg-[#0152A7] text-white pt-14 pb-10">
      <div className="section-container space-y-3">
        <h1 className="hero-headline text-white">{title}</h1>
        {subtitle && (
          <p className="text-base sm:text-lg text-white/90 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      <div className="mt-8">
        <RouteLineDivider />
      </div>
    </section>
  );
}
