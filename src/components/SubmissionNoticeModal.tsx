import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '../data/site.js';

interface SubmissionNoticeModalProps {
  open: boolean;
  message: string;
  onClose: () => void;
}

export default function SubmissionNoticeModal({
  open,
  message,
  onClose,
}: SubmissionNoticeModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2545]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="submission-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white rounded-[16px] border border-[#D6E4F5] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0152A7] text-white px-6 py-4 flex items-center justify-between gap-4">
          <h3 id="submission-modal-title" className="font-display font-semibold text-base sm:text-lg">
            {SITE_CONFIG.enquiryContact.label}
          </h3>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-[8px] bg-white/10 hover:bg-[#FDD207] hover:text-[#0B2545] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-sm sm:text-base text-[#0B2545] leading-relaxed font-medium">
            {message}
          </p>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-[12px] border border-[#D6E4F5] text-sm font-semibold text-[#0B2545] hover:bg-[#F7F6F2] transition-colors cursor-pointer"
            >
              Close
            </button>
            <a
              href={SITE_CONFIG.enquiryContact.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center bg-[#0152A7] hover:bg-[#013D7D] text-white font-display font-semibold text-sm px-4 py-2.5 rounded-[12px] transition-colors tabular-nums"
            >
              WhatsApp
            </a>
            <a
              href={SITE_CONFIG.enquiryContact.telHref}
              className="inline-flex items-center justify-center bg-[#FDD207] hover:bg-[#eab900] text-[#0B2545] font-display font-semibold text-sm px-5 py-2.5 rounded-[12px] transition-colors tabular-nums"
            >
              Call {SITE_CONFIG.enquiryContact.local}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
