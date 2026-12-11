import { SITE_CONFIG } from '../data/site.js';

interface PlaceholderProps {
  text?: string;
  className?: string;
}

export default function Placeholder({
  text = SITE_CONFIG.contentPendingPlaceholder,
  className = '',
}: PlaceholderProps) {
  return (
    <div
      className={`rounded-[12px] border border-dashed border-[#0152A7]/30 bg-[#F7F6F2] p-5 sm:p-6 text-[#0B2545] ${className}`}
    >
      <p className="text-sm sm:text-base font-medium leading-relaxed">{text}</p>
    </div>
  );
}
