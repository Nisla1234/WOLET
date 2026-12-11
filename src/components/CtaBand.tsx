import { HOME_SECTIONS, SITE_CONFIG } from '../data/site.js';

export default function CtaBand() {
  return (
    <section className="py-12 lg:py-14 bg-[#FDD207] text-[#0B2545]">
      <div className="section-container flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <h2 className="font-display font-bold text-xl sm:text-2xl lg:text-3xl text-[#0B2545]">
          {HOME_SECTIONS.ctaBand.text}
        </h2>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={SITE_CONFIG.enquiryContact.telHref}
            className="inline-flex items-center justify-center bg-[#0B2545] hover:bg-[#013D7D] text-white font-display font-semibold text-sm sm:text-base px-6 py-3.5 rounded-[12px] transition-colors whitespace-nowrap tabular-nums shadow-sm"
          >
            {HOME_SECTIONS.ctaBand.buttonLabel}
          </a>

          <a
            href={SITE_CONFIG.enquiryContact.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center bg-white hover:bg-[#F7F6F2] text-[#0B2545] font-display font-semibold text-sm sm:text-base px-6 py-3.5 rounded-[12px] transition-colors whitespace-nowrap tabular-nums shadow-sm"
          >
            {HOME_SECTIONS.ctaBand.whatsappLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
