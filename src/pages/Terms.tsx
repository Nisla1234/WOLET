import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageMetadata } from '../hooks/usePageMetadata';

export default function Terms() {
  usePageMetadata({
    title: 'Terms and Conditions | WOLET',
    description: 'Standard Terms and Conditions for the WOLET mobility platform in Sri Lanka.',
  });

  return (
    <div className="bg-[var(--paper)] text-[var(--navy)]">
      <section className="bg-[var(--wolet-blue)] text-white py-12 sm:py-16">
        <div className="wolet-container max-w-4xl space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-yellow)]">
            Legal Documentation
          </p>
          <h1 className="wolet-page-h1 text-white">Terms and Conditions</h1>
          <p className="text-[var(--muted-blue)] text-sm">
            WOLET Mobility Platform — Standard Terms
          </p>
        </div>
      </section>

      <div className="wolet-container max-w-4xl py-12 sm:py-16 space-y-8 text-sm sm:text-base text-[var(--muted-light)] leading-relaxed">
        <div className="bg-white rounded-[20px] border border-[var(--line-light)] p-6 sm:p-10 space-y-8">
          <p className="text-[var(--navy)]">
            These Terms and Conditions apply to services operated by WOLET (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;). By accessing our website or submitting an enquiry for passenger mobility or driver-partner onboarding, you agree to comply with and be bound by the terms below.
          </p>

          <section className="space-y-2 pt-5 border-t border-[var(--line-light)]">
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[var(--navy)]">
              1. Platform Overview
            </h2>
            <p>
              WOLET is a mobility platform connecting passengers with independent driver-partners across Sri Lanka, with focus areas including Colombo, Gampaha, and Kalutara. Information displayed on this website regarding ride categories and service coverage is subject to ongoing operational updates.
            </p>
          </section>

          <section className="space-y-2 pt-5 border-t border-[var(--line-light)]">
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[var(--navy)]">
              2. User Enquiries and Registrations
            </h2>
            <p>
              Submitting contact, ride planning, or driver-partner enquiry forms on this website records your interest in WOLET services. Such submissions do not create a binding transportation contract or employment relationship until specific onboarding or ride agreements are executed.
            </p>
          </section>

          <section className="space-y-2 pt-5 border-t border-[var(--line-light)]">
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[var(--navy)]">
              3. Intellectual Property
            </h2>
            <p>
              All branding, logos, trademarks, text, and visual assets associated with WOLET on this site are the property of WOLET and protected under applicable intellectual property laws.
            </p>
          </section>

          <section className="space-y-2 pt-5 border-t border-[var(--line-light)]">
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[var(--navy)]">
              4. Contact Information
            </h2>
            <p>
              For any questions regarding these Terms and Conditions, please contact us at{' '}
              <a
                href="mailto:info@wolet.lk"
                className="text-[var(--wolet-blue)] font-semibold underline"
              >
                info@wolet.lk
              </a>{' '}
              or visit our office at No. 123, Galle Road, Colombo 03, Sri Lanka.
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
