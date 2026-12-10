import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageMetadata } from '../hooks/usePageMetadata';

export default function Cancellation() {
  usePageMetadata({
    title: 'Cancellation Policy | WOLET',
    description: 'Trip and enquiry cancellation guidelines for the WOLET mobility platform.',
  });

  return (
    <div className="bg-[var(--paper)] text-[var(--navy)]">
      <section className="bg-[var(--wolet-blue)] text-white py-12 sm:py-16">
        <div className="wolet-container max-w-4xl space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-yellow)]">
            Legal Documentation
          </p>
          <h1 className="wolet-page-h1 text-white">Cancellation Policy</h1>
          <p className="text-[var(--muted-blue)] text-sm">
            WOLET Mobility Platform — Cancellation Guidelines
          </p>
        </div>
      </section>

      <div className="wolet-container max-w-4xl py-12 sm:py-16 text-sm sm:text-base text-[var(--muted-light)] leading-relaxed">
        <div className="bg-white rounded-[20px] border border-[var(--line-light)] p-6 sm:p-10 space-y-8">
          <p className="text-[var(--navy)]">
            This website supports ride route planning enquiries and partner applications without processing live driver dispatches or chargeable ride bookings.
          </p>

          <section className="space-y-2 pt-5 border-t border-[var(--line-light)]">
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[var(--navy)]">
              1. Ride Cancellation Guidelines
            </h2>
            <p>
              Passenger and driver cancellation guidelines—including any applicable grace windows or cancellation terms within the WOLET mobile platform—are communicated transparently prior to trip confirmation.
            </p>
          </section>

          <section className="space-y-2 pt-5 border-t border-[var(--line-light)]">
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[var(--navy)]">
              2. Contact
            </h2>
            <p>
              For further information, please contact us at{' '}
              <a
                href="mailto:info@wolet.lk"
                className="text-[var(--wolet-blue)] font-semibold underline"
              >
                info@wolet.lk
              </a>
              .
            </p>
          </section>

          <div className="pt-5 border-t border-[var(--line-light)]">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--wolet-blue)] hover:underline"
            >
              <ArrowLeft strokeWidth={1.75} className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
