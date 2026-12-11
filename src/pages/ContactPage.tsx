import { useState } from 'react';
import { CONTACT_CONTENT, SITE_CONFIG } from '../data/site.js';
import { usePageSeo } from '../lib/seo';
import PageBanner from '../components/PageBanner';
import ContactForm from '../components/ContactForm';
import FadeInSection from '../components/FadeInSection';

export default function ContactPage() {
  usePageSeo('/contact');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.enquiryContact.local);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <PageBanner
        title={CONTACT_CONTENT.heading}
        subtitle={CONTACT_CONTENT.subheading}
      />

      <section className="py-16 lg:py-22 bg-white">
        <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Enquiries Card (Call + WhatsApp interconnected, NO email/address/hours) */}
          <FadeInSection className="lg:col-span-5">
            <div className="rounded-[16px] bg-[#0152A7] text-white p-7 sm:p-8 space-y-6 shadow-md">
              <div className="space-y-2">
                <h2 className="font-display font-bold text-2xl text-white">
                  {CONTACT_CONTENT.cardTitle}
                </h2>
                <p className="text-sm text-white/90 leading-relaxed">
                  {CONTACT_CONTENT.cardDescription}
                </p>
              </div>

              <div className="rounded-[12px] bg-[#013D7D] p-5 space-y-2.5 border border-white/15">
                <p className="text-xs font-medium text-[#FDD207]">
                  {SITE_CONFIG.enquiryContact.label}
                </p>
                <a
                  href={SITE_CONFIG.enquiryContact.telHref}
                  className="block text-xl sm:text-2xl font-display font-bold text-white hover:text-[#FDD207] transition-colors tabular-nums"
                >
                  {SITE_CONFIG.enquiryContact.local}
                </a>
                <p className="text-xs text-white/75 tabular-nums">
                  International: {SITE_CONFIG.enquiryContact.international}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={SITE_CONFIG.enquiryContact.telHref}
                  className="inline-flex items-center justify-center bg-[#FDD207] hover:bg-[#eab900] text-[#0B2545] font-display font-semibold text-sm px-5 py-3 rounded-[12px] transition-colors"
                >
                  Call {SITE_CONFIG.enquiryContact.local}
                </a>

                <a
                  href={SITE_CONFIG.enquiryContact.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center bg-white hover:bg-[#F7F6F2] text-[#0B2545] font-display font-semibold text-sm px-5 py-3 rounded-[12px] transition-colors"
                >
                  WhatsApp
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center border border-white/40 hover:bg-white hover:text-[#0B2545] text-white font-display font-semibold text-sm px-4 py-3 rounded-[12px] transition-colors cursor-pointer"
                >
                  {copied ? 'Copied' : 'Copy number'}
                </button>
              </div>
            </div>
          </FadeInSection>

          {/* Contact Form */}
          <FadeInSection delay={0.08} className="lg:col-span-7">
            <div className="rounded-[16px] bg-[#F7F6F2] border border-[#D6E4F5] p-6 sm:p-8 space-y-5">
              <h2 className="font-display font-bold text-xl sm:text-2xl text-[#0B2545]">
                Send an Enquiry
              </h2>
              <ContactForm idPrefix="page-contact" />
            </div>
          </FadeInSection>
        </div>
      </section>
    </>
  );
}
