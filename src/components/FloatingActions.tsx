import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../data/site.js';
import EnquiryModal from './EnquiryModal';

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 340);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Fixed Right-Edge Text Action Stack */}
      <aside
        aria-label="Quick actions"
        className="fixed right-2.5 sm:right-3.5 top-1/2 -translate-y-1/2 z-30 flex flex-col bg-white border border-[#D6E4F5] rounded-[14px] shadow-lg overflow-hidden text-[11px] font-display font-semibold"
      >
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Home"
          className="px-3 py-2.5 text-center text-[#0B2545] hover:bg-[#0152A7] hover:text-white transition-colors border-b border-[#D6E4F5]"
        >
          Home
        </Link>

        <a
          href={SITE_CONFIG.enquiryContact.telHref}
          aria-label={SITE_CONFIG.enquiryContact.label}
          className="px-3 py-2.5 text-center text-[#0B2545] hover:bg-[#0152A7] hover:text-white transition-colors border-b border-[#D6E4F5]"
        >
          Call
        </a>

        <a
          href={SITE_CONFIG.enquiryContact.whatsappHref}
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp"
          className="px-3 py-2.5 text-center text-[#0B2545] hover:bg-[#0152A7] hover:text-white transition-colors border-b border-[#D6E4F5]"
        >
          WhatsApp
        </a>

        <button
          type="button"
          onClick={() => setEnquiryOpen(true)}
          aria-label="Enquire"
          className="px-3 py-2.5 text-center bg-[#FDD207] hover:bg-[#eab900] text-[#0B2545] transition-colors cursor-pointer"
        >
          Enquire
        </button>
      </aside>

      {/* Bottom-Left Scroll-to-Top Button */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="fixed left-4 bottom-4 z-30 px-3.5 py-2.5 rounded-[12px] bg-[#0B2545] hover:bg-[#0152A7] text-white text-xs font-display font-semibold shadow-lg border border-white/15 transition-colors cursor-pointer"
        >
          Top
        </button>
      )}

      <EnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </>
  );
}
