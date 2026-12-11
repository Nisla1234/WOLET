import { NAVIGATION, SITE_CONFIG } from '../data/site.js';

export default function TopBar() {
  return (
    <div className="bg-[#0B2545] text-white border-b border-white/10 text-xs">
      <div className="section-container min-h-9 py-1.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <p className="text-white/90 font-medium whitespace-nowrap">
          {NAVIGATION.topBarLocationText}
        </p>

        <div className="flex items-center gap-4 whitespace-nowrap shrink-0 tabular-nums">
          <a
            href={SITE_CONFIG.enquiryContact.telHref}
            className="text-white hover:text-[#FDD207] transition-colors font-medium"
          >
            {SITE_CONFIG.enquiryContact.label}: {SITE_CONFIG.enquiryContact.local}
          </a>
          <span aria-hidden="true" className="text-white/30">|</span>
          <a
            href={SITE_CONFIG.enquiryContact.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="text-[#FDD207] hover:underline font-semibold"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
