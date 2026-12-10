import { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, MapPin, Phone, Mail, Loader2 } from 'lucide-react';
import { Reveal } from '../MotionPrimitives';

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    phone?: string;
    email?: string;
    message?: string;
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: typeof fieldErrors = {};
    const cleanedPhone = form.phone.replace(/[\s()-]/g, '');
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());

    if (!form.name.trim()) {
      errors.name = 'Please enter your name.';
    }
    if (!form.phone.trim()) {
      errors.phone = 'Please enter your phone number.';
    } else if (!/^\+?\d{9,15}$/.test(cleanedPhone)) {
      errors.phone = 'Enter a valid Sri Lankan or international number.';
    }
    if (!form.email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!emailValid) {
      errors.email = 'Enter a valid email address.';
    }
    if (!form.message.trim()) {
      errors.message = 'Please enter a short message.';
    }

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 350);
  };

  return (
    <section
      id="contact"
      className="bg-[var(--paper)] text-[var(--navy)] wolet-section-pad"
    >
      <div className="wolet-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column Info */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-blue)]">
                Contact
              </p>
              <h2 className="wolet-section-h2 text-[var(--navy)]">
                Talk to our Colombo team.
              </h2>
              <p className="text-base text-[var(--muted-light)] leading-relaxed">
                Questions about passenger rides, fleet partnerships, or driver onboarding? Send us a message directly.
              </p>
            </div>

            <div className="space-y-4 pt-5 border-t border-[rgba(11,37,69,0.10)] text-sm">
              <div className="flex items-start gap-3">
                <MapPin
                  strokeWidth={1.75}
                  className="w-4 h-4 text-[var(--wolet-blue)] shrink-0 mt-1"
                />
                <span>No. 123, Galle Road, Colombo 03, Sri Lanka</span>
              </div>
              <a
                href="tel:+94776926922"
                className="flex items-center gap-3 hover:text-[var(--wolet-blue)] transition-colors tabular-nums font-medium"
              >
                <Phone strokeWidth={1.75} className="w-4 h-4 text-[var(--wolet-blue)] shrink-0" />
                <span>077 692 6922</span>
              </a>
              <a
                href="mailto:info@wolet.lk"
                className="flex items-center gap-3 hover:text-[var(--wolet-blue)] transition-colors font-medium"
              >
                <Mail strokeWidth={1.75} className="w-4 h-4 text-[var(--wolet-blue)] shrink-0" />
                <span>info@wolet.lk</span>
              </a>
            </div>
          </Reveal>

          {/* Right Column Form */}
          <Reveal
            delay={0.08}
            className="lg:col-span-7 bg-white rounded-[20px] border border-[rgba(11,37,69,0.10)] p-6 sm:p-8 lg:p-10"
          >
            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <CheckCircle2 strokeWidth={1.75} className="w-10 h-10 text-emerald-700 mx-auto" />
                <h3 className="font-display font-extrabold text-2xl text-[var(--navy)]">
                  Message received
                </h3>
                <p className="text-sm text-[var(--muted-light)] max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-[var(--navy)]">{form.name}</strong>. Our support team will reply to {form.email} or call {form.phone} shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', phone: '', email: '', message: '' });
                    setFieldErrors({});
                  }}
                  className="inline-flex items-center justify-center rounded-full bg-[var(--wolet-blue)] text-white font-semibold text-sm px-6 min-h-[48px] hover:bg-[var(--blue-dark)] transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="home-contact-name"
                      className="block text-xs font-semibold text-[var(--navy)]"
                    >
                      Name *
                    </label>
                    <input
                      id="home-contact-name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (fieldErrors.name) setFieldErrors({ ...fieldErrors, name: undefined });
                      }}
                      className={`w-full min-h-[48px] bg-[var(--paper)] border rounded-[14px] px-4 py-2.5 text-sm text-[var(--navy)] focus:outline-none ${
                        fieldErrors.name
                          ? 'border-rose-500'
                          : 'border-[rgba(11,37,69,0.14)] focus:border-[var(--wolet-blue)]'
                      }`}
                    />
                    {fieldErrors.name && (
                      <p className="text-xs text-rose-600 flex items-center gap-1" role="alert">
                        <AlertCircle strokeWidth={1.75} className="w-3.5 h-3.5 shrink-0" />
                        <span>{fieldErrors.name}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="home-contact-phone"
                      className="block text-xs font-semibold text-[var(--navy)]"
                    >
                      Phone *
                    </label>
                    <input
                      id="home-contact-phone"
                      type="tel"
                      required
                      placeholder="+94 77 123 4567"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (fieldErrors.phone) setFieldErrors({ ...fieldErrors, phone: undefined });
                      }}
                      className={`w-full min-h-[48px] bg-[var(--paper)] border rounded-[14px] px-4 py-2.5 text-sm text-[var(--navy)] tabular-nums focus:outline-none ${
                        fieldErrors.phone
                          ? 'border-rose-500'
                          : 'border-[rgba(11,37,69,0.14)] focus:border-[var(--wolet-blue)]'
                      }`}
                    />
                    {fieldErrors.phone && (
                      <p className="text-xs text-rose-600 flex items-center gap-1" role="alert">
                        <AlertCircle strokeWidth={1.75} className="w-3.5 h-3.5 shrink-0" />
                        <span>{fieldErrors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="home-contact-email"
                    className="block text-xs font-semibold text-[var(--navy)]"
                  >
                    Email *
                  </label>
                  <input
                    id="home-contact-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: undefined });
                    }}
                    className={`w-full min-h-[48px] bg-[var(--paper)] border rounded-[14px] px-4 py-2.5 text-sm text-[var(--navy)] focus:outline-none ${
                      fieldErrors.email
                        ? 'border-rose-500'
                        : 'border-[rgba(11,37,69,0.14)] focus:border-[var(--wolet-blue)]'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p className="text-xs text-rose-600 flex items-center gap-1" role="alert">
                      <AlertCircle strokeWidth={1.75} className="w-3.5 h-3.5 shrink-0" />
                      <span>{fieldErrors.email}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="home-contact-message"
                    className="block text-xs font-semibold text-[var(--navy)]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="home-contact-message"
                    rows={3}
                    required
                    placeholder="How can we help?"
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (fieldErrors.message) {
                        setFieldErrors({ ...fieldErrors, message: undefined });
                      }
                    }}
                    className={`w-full bg-[var(--paper)] border rounded-[14px] px-4 py-3 text-sm text-[var(--navy)] focus:outline-none ${
                      fieldErrors.message
                        ? 'border-rose-500'
                        : 'border-[rgba(11,37,69,0.14)] focus:border-[var(--wolet-blue)]'
                    }`}
                  />
                  {fieldErrors.message && (
                    <p className="text-xs text-rose-600 flex items-center gap-1" role="alert">
                      <AlertCircle strokeWidth={1.75} className="w-3.5 h-3.5 shrink-0" />
                      <span>{fieldErrors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--wolet-yellow)] text-[var(--navy)] font-bold text-sm px-7 min-h-[48px] active:scale-[0.98] disabled:opacity-75 cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] bg-[var(--yellow-dark)]"
                  />
                  <span className="relative z-10 inline-flex items-center gap-2.5">
                    {isSubmitting ? (
                      <>
                        <Loader2 strokeWidth={1.75} className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send message</span>
                        <ArrowRight
                          strokeWidth={1.75}
                          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </span>
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
