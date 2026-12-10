import { Smartphone } from 'lucide-react';

interface AppStoreBadgesProps {
  tone?: 'blue' | 'light';
}

export default function AppStoreBadges({ tone = 'blue' }: AppStoreBadgesProps) {
  const isBlue = tone === 'blue';
  const badgeStyle = isBlue
    ? 'border border-white/25 bg-[var(--blue-dark)] hover:border-[var(--wolet-yellow)] text-white'
    : 'border border-[rgba(11,37,69,0.15)] bg-white hover:border-[var(--wolet-blue)] text-[var(--navy)]';

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* TODO: Replace href="#" with live Apple App Store URL */}
      <a
        href="#"
        aria-label="Download WOLET on the App Store"
        className={`inline-flex items-center gap-3 rounded-full px-5 min-h-[48px] text-left transition-colors duration-200 ${badgeStyle}`}
      >
        <Smartphone
          strokeWidth={1.75}
          className={`w-4 h-4 shrink-0 ${
            isBlue ? 'text-[var(--wolet-yellow)]' : 'text-[var(--wolet-blue)]'
          }`}
        />
        <span className="leading-tight">
          <span className="block text-[10px] opacity-80">Download on the</span>
          <span className="block text-xs font-semibold">App Store</span>
        </span>
      </a>

      {/* TODO: Replace href="#" with live Google Play Store URL */}
      <a
        href="#"
        aria-label="Get WOLET on Google Play"
        className={`inline-flex items-center gap-3 rounded-full px-5 min-h-[48px] text-left transition-colors duration-200 ${badgeStyle}`}
      >
        <Smartphone
          strokeWidth={1.75}
          className={`w-4 h-4 shrink-0 ${
            isBlue ? 'text-[var(--wolet-yellow)]' : 'text-[var(--wolet-blue)]'
          }`}
        />
        <span className="leading-tight">
          <span className="block text-[10px] opacity-80">Get it on</span>
          <span className="block text-xs font-semibold">Google Play</span>
        </span>
      </a>
    </div>
  );
}
