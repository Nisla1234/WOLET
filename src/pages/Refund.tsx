import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageMetadata } from '../hooks/usePageMetadata';

export default function Refund() {
  usePageMetadata({
    title: 'Refund Policy | WOLET',
    description: 'Payment and refund guidelines for the WOLET mobility platform in Sri Lanka.',
  });

  return (
    <div className="bg-[var(--paper)] text-[var(--navy)]">
      <section className="bg-[var(--wolet-blue)] text-white py-12 sm:py-16">
        <div className="wolet-container max-w-4xl space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-yellow)]">
            Legal Documentation
          </p>
          <h1 className="wolet-page-h1 text-white">Refund Policy</h1>
          <p className="text-[var(--muted-blue)] text-sm">
            WOLET Mobility Platform — Payment &amp; Refund Guidelines
          </p>
        </div>
      </section>

      <div className="wolet-container max-w-4xl py-12 sm:py-16 text-sm sm:text-base text-[var(--muted-light)] leading-relaxed">
        <div className="bg-white rounded-[20px] border border-[var(--line-light)] p-6 sm:p-10 space-y-8">
          <p className="text-[var(--navy)]">
            This website serves as WOLET&apos;s informational and enquiry portal; no online financial transactions or card payments are processed directly through these web enquiry forms.
          </p>

          <section className="space-y-2 pt-5 border-t border-[var(--line-light)]">
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[var(--navy)]">
              1. Ride Payment &amp; Refund Guidelines
            </h2>
            <p>
              Applicable fare adjustments, digital payment reversals, and refund eligibility for trips arranged through the WOLET mobile application follow Sri Lankan consumer protection standards and applicable payment partner policies.
            </p>
          </section>

          <section className="space-y-2 pt-5 border-t border-[var(--line-light)]">
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[var(--navy)]">
              2. Driver Subscriptions
            </h2>
            <p>
              For refund terms covering Daily, Weekly, and Monthly driver-partner subscriptions, please review our dedicated{' '}
              <Link
                to="/driver-subscription-policy"
                className="text-[var(--wolet-blue)] font-semibold underline"
              >
                Driver Subscription &amp; Refund Policy
              </Link>
              .
            </p>
          </section>

          <section className="space-y-2 pt-5 border-t border-[var(--line-light)]">
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[var(--navy)]">
              3. Contact
            </h2>
            <p>
              For questions regarding payments or refund policies, please reach out to{' '}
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
