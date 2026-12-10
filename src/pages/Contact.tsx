import { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  MessageCircle,
  Clock,
  AlertCircle,
} from 'lucide-react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { Reveal } from '../components/MotionPrimitives';

export default function Contact() {
  usePageMetadata({
    title: 'Contact Us – Colombo Support & Partner Enquiries | WOLET',
    description:
      'Contact WOLET in Colombo 03 via email (info@wolet.lk), phone (077 692 6922), WhatsApp, or submit passenger and driver-partner enquiry forms.',
  });

  const [passengerForm, setPassengerForm] = useState({ name: '', email: '', message: '' });
  const [partnerForm, setPartnerForm] = useState({ name: '', mobile: '', message: '' });

  const [passengerError, setPassengerError] = useState('');
  const [partnerError, setPartnerError] = useState('');

  const [passengerSubmitted, setPassengerSubmitted] = useState(false);
  const [partnerSubmitted, setPartnerSubmitted] = useState(false);

  const handlePassengerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(passengerForm.email.trim());
    if (!passengerForm.name.trim() || !passengerForm.email.trim() || !passengerForm.message.trim()) {
      setPassengerError('Please fill in your name, email address, and message.');
      return;
    }
    if (!emailValid) {
      setPassengerError('Please enter a valid email address.');
      return;
    }
    setPassengerError('');
    setPassengerSubmitted(true);
  };

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedMobile = partnerForm.mobile.replace(/[\s()-]/g, '');
    if (!partnerForm.name.trim() || !partnerForm.mobile.trim() || !partnerForm.message.trim()) {
      setPartnerError('Please fill in your full name, mobile number, and message.');
      return;
    }
    if (!/^\+?\d{9,15}$/.test(cleanedMobile)) {
      setPartnerError('Please enter a valid Sri Lankan or international mobile number.');
      return;
    }
    setPartnerError('');
    setPartnerSubmitted(true);
  };

  return (
    <div className="bg-[var(--paper)] text-[var(--navy)]">
      {/* Page Hero (--wolet-blue) */}
      <section className="bg-[var(--wolet-blue)] text-white py-14 sm:py-20 lg:py-24">
        <div className="wolet-container">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-yellow)]">
              Support Hub · Colombo 03
            </p>
            <h1 className="wolet-page-h1 text-white">
              Contact <span className="text-[var(--wolet-yellow)]">WOLET.</span>
            </h1>
            <p className="text-sm sm:text-lg text-[var(--muted-blue)] max-w-2xl leading-relaxed">
              Reach our Colombo support team directly or send a passenger or driver-partner enquiry below.
            </p>
          </div>
        </div>
      </section>

      {/* Support Hub & Forms (--paper) */}
      <section className="wolet-section-pad bg-[var(--paper)]">
        <div className="wolet-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
            {/* Column 1: Support Hub */}
            <Reveal className="md:col-span-2 lg:col-span-1 bg-white p-6 sm:p-7 lg:p-8 rounded-[20px] border border-[var(--line-light)] space-y-6">
              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-blue)]">
                  Support Hub
                </p>
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[var(--navy)]">
                  Get in touch
                </h2>
                <p className="text-[var(--muted-light)] text-sm">
                  Direct channels to reach our Colombo office.
                </p>
              </div>

              <div className="space-y-4 text-sm text-[var(--navy)]">
                <div className="flex items-start gap-3">
                  <MapPin
                    strokeWidth={1.75}
                    className="w-5 h-5 text-[var(--wolet-blue)] shrink-0 mt-0.5"
                  />
                  <div>
                    <span className="block font-bold">WOLET Office</span>
                    <span className="text-[var(--muted-light)]">
                      No. 123, Galle Road, Colombo 03, Sri Lanka
                    </span>
                  </div>
                </div>

                <a
                  href="mailto:info@wolet.lk"
                  className="flex items-center gap-3 min-h-[44px] hover:underline transition-colors break-all font-medium"
                >
                  <Mail strokeWidth={1.75} className="w-5 h-5 text-[var(--wolet-blue)] shrink-0" />
                  <span>info@wolet.lk</span>
                </a>

                <a
                  href="tel:+94776926922"
                  className="flex items-center gap-3 min-h-[44px] hover:underline transition-colors tabular-nums font-medium"
                >
                  <Phone strokeWidth={1.75} className="w-5 h-5 text-[var(--wolet-blue)] shrink-0" />
                  <span>077 692 6922</span>
                </a>
              </div>

              <a
                href="https://wa.me/94776926922"
                target="_blank"
                rel="noreferrer"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[var(--wolet-blue)] hover:bg-[var(--blue-dark)] text-white font-semibold text-sm transition-colors"
              >
                <MessageCircle
                  strokeWidth={1.75}
                  className="w-4 h-4 text-[var(--wolet-yellow)] shrink-0"
                />
                <span>Chat with us on WhatsApp</span>
              </a>

              <div className="pt-4 border-t border-[var(--line-light)]">
                <div className="p-4 rounded-[16px] bg-[var(--paper)] border border-[var(--line-light)] text-xs sm:text-sm space-y-1">
                  <div className="flex items-center gap-2 font-bold text-[var(--navy)]">
                    <Clock strokeWidth={1.75} className="w-4 h-4 text-[var(--wolet-blue)] shrink-0" />
                    <span>Support Hours</span>
                  </div>
                  <p className="text-[var(--muted-light)] tabular-nums">
                    Monday – Friday: 8:30 AM – 5:30 PM (IST)
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Column 2: Passenger Enquiry */}
            <Reveal
              delay={0.06}
              className="bg-white p-6 sm:p-7 lg:p-8 rounded-[20px] border border-[var(--line-light)] space-y-5"
            >
              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-blue)]">
                  For Passengers
                </p>
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[var(--navy)]">
                  Passenger Enquiry
                </h2>
                <p className="text-[var(--muted-light)] text-sm">
                  Send questions regarding rides, routes, or support.
                </p>
              </div>

              {passengerSubmitted ? (
                <div className="bg-[var(--paper)] border border-[var(--line-light)] p-6 rounded-[20px] text-center space-y-3">
                  <CheckCircle2 strokeWidth={1.75} className="w-10 h-10 text-emerald-700 mx-auto" />
                  <h3 className="font-display font-extrabold text-[var(--navy)]">Message Sent</h3>
                  <p className="text-xs sm:text-sm text-[var(--muted-light)] leading-relaxed">
                    Thank you, <strong className="text-[var(--navy)]">{passengerForm.name}</strong>. Our passenger support team will respond to {passengerForm.email} shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setPassengerSubmitted(false);
                      setPassengerForm({ name: '', email: '', message: '' });
                    }}
                    className="min-h-[44px] inline-flex items-center justify-center px-4 text-xs sm:text-sm font-semibold text-[var(--wolet-blue)] underline cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handlePassengerSubmit} className="space-y-4" noValidate>
                  {passengerError && (
                    <div
                      className="bg-rose-50 border border-rose-200 text-rose-700 p-3 rounded-[16px] text-xs flex items-start gap-2"
                      role="alert"
                    >
                      <AlertCircle strokeWidth={1.75} className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{passengerError}</span>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label
                      htmlFor="passenger-enquiry-name"
                      className="block text-xs font-semibold text-[var(--navy)]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="passenger-enquiry-name"
                      type="text"
                      required
                      placeholder="e.g. Nimasha Silva"
                      value={passengerForm.name}
                      onChange={(e) => setPassengerForm({ ...passengerForm, name: e.target.value })}
                      className="w-full min-h-[48px] bg-white border border-[var(--line-light)] rounded-[16px] px-4 py-2.5 text-base sm:text-sm text-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--wolet-yellow)] focus:border-[var(--wolet-blue)]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="passenger-enquiry-email"
                      className="block text-xs font-semibold text-[var(--navy)]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="passenger-enquiry-email"
                      type="email"
                      required
                      placeholder="e.g. nimasha@example.com"
                      value={passengerForm.email}
                      onChange={(e) => setPassengerForm({ ...passengerForm, email: e.target.value })}
                      className="w-full min-h-[48px] bg-white border border-[var(--line-light)] rounded-[16px] px-4 py-2.5 text-base sm:text-sm text-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--wolet-yellow)] focus:border-[var(--wolet-blue)]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="passenger-enquiry-message"
                      className="block text-xs font-semibold text-[var(--navy)]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="passenger-enquiry-message"
                      rows={3}
                      required
                      placeholder="How can we help you?"
                      value={passengerForm.message}
                      onChange={(e) =>
                        setPassengerForm({ ...passengerForm, message: e.target.value })
                      }
                      className="w-full bg-white border border-[var(--line-light)] rounded-[16px] px-4 py-2.5 text-base sm:text-sm text-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--wolet-yellow)] focus:border-[var(--wolet-blue)]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[48px] flex items-center justify-center gap-2 bg-[var(--wolet-yellow)] hover:bg-[var(--yellow-dark)] text-[var(--navy)] font-semibold py-3 px-4 rounded-full transition-colors text-sm cursor-pointer"
                  >
                    <span>Send Passenger Message</span>
                    <Send strokeWidth={1.75} className="w-4 h-4 shrink-0" />
                  </button>
                </form>
              )}
            </Reveal>

            {/* Column 3: Partner Enquiry */}
            <Reveal
              delay={0.12}
              className="bg-white p-6 sm:p-7 lg:p-8 rounded-[20px] border border-[var(--line-light)] space-y-5"
            >
              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-blue)]">
                  For Drivers &amp; Fleets
                </p>
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[var(--navy)]">
                  Partner Enquiry
                </h2>
                <p className="text-[var(--muted-light)] text-sm">
                  Inquire about onboarding or driver subscriptions.
                </p>
              </div>

              {partnerSubmitted ? (
                <div className="bg-[var(--paper)] border border-[var(--line-light)] p-6 rounded-[20px] text-center space-y-3">
                  <CheckCircle2 strokeWidth={1.75} className="w-10 h-10 text-emerald-700 mx-auto" />
                  <h3 className="font-display font-extrabold text-[var(--navy)]">Enquiry Received</h3>
                  <p className="text-xs sm:text-sm text-[var(--muted-light)] leading-relaxed">
                    Thank you, <strong className="text-[var(--navy)]">{partnerForm.name}</strong>. Our partnership team will reach out to <span className="tabular-nums text-[var(--navy)] font-semibold">{partnerForm.mobile}</span> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setPartnerSubmitted(false);
                      setPartnerForm({ name: '', mobile: '', message: '' });
                    }}
                    className="min-h-[44px] inline-flex items-center justify-center px-4 text-xs sm:text-sm font-semibold text-[var(--wolet-blue)] underline cursor-pointer"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handlePartnerSubmit} className="space-y-4" noValidate>
                  {partnerError && (
                    <div
                      className="bg-rose-50 border border-rose-200 text-rose-700 p-3 rounded-[16px] text-xs flex items-start gap-2"
                      role="alert"
                    >
                      <AlertCircle strokeWidth={1.75} className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{partnerError}</span>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label
                      htmlFor="partner-enquiry-name"
                      className="block text-xs font-semibold text-[var(--navy)]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="partner-enquiry-name"
                      type="text"
                      required
                      placeholder="e.g. Dinesh Kumara"
                      value={partnerForm.name}
                      onChange={(e) => setPartnerForm({ ...partnerForm, name: e.target.value })}
                      className="w-full min-h-[48px] bg-white border border-[var(--line-light)] rounded-[16px] px-4 py-2.5 text-base sm:text-sm text-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--wolet-yellow)] focus:border-[var(--wolet-blue)]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="partner-enquiry-mobile"
                      className="block text-xs font-semibold text-[var(--navy)]"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="partner-enquiry-mobile"
                      type="tel"
                      required
                      placeholder="e.g. +94 71 987 6543"
                      value={partnerForm.mobile}
                      onChange={(e) => setPartnerForm({ ...partnerForm, mobile: e.target.value })}
                      className="w-full min-h-[48px] bg-white border border-[var(--line-light)] rounded-[16px] px-4 py-2.5 text-base sm:text-sm text-[var(--navy)] tabular-nums focus:outline-none focus:ring-2 focus:ring-[var(--wolet-yellow)] focus:border-[var(--wolet-blue)]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="partner-enquiry-message"
                      className="block text-xs font-semibold text-[var(--navy)]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="partner-enquiry-message"
                      rows={3}
                      required
                      placeholder="Tell us about your vehicle or question..."
                      value={partnerForm.message}
                      onChange={(e) => setPartnerForm({ ...partnerForm, message: e.target.value })}
                      className="w-full bg-white border border-[var(--line-light)] rounded-[16px] px-4 py-2.5 text-base sm:text-sm text-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--wolet-yellow)] focus:border-[var(--wolet-blue)]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[48px] flex items-center justify-center gap-2 bg-[var(--wolet-yellow)] hover:bg-[var(--yellow-dark)] text-[var(--navy)] font-semibold py-3 px-4 rounded-full transition-colors text-sm cursor-pointer"
                  >
                    <span>Send Partner Enquiry</span>
                    <Send strokeWidth={1.75} className="w-4 h-4 shrink-0" />
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
