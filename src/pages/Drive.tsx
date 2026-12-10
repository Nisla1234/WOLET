import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ShieldCheck,
  Send,
  Clock,
  FileText,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { Reveal, SafeImage } from '../components/MotionPrimitives';
// REPLACE WITH REAL WOLET PHOTO
import driverPartnerImg from '../assets/images/driver-partner.png';

export default function Drive() {
  usePageMetadata({
    title: 'Drive with WOLET – Driver-Partner Network & Onboarding',
    description:
      'Apply to join the WOLET driver-partner network across Colombo, Gampaha, and Kalutara with transparent subscription plans starting at Rs. 99/day.',
  });

  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    emailAddress: '',
    district: 'Colombo',
    vehicleCategory: 'Car / Sedan',
    vehicleMake: '',
    vehicleModel: '',
    preference: 'Full-Time',
    message: '',
    consent: false,
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedMobile = formData.mobileNumber.replace(/[\s()-]/g, '');
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.emailAddress.trim());

    if (!formData.fullName.trim() || !formData.mobileNumber.trim() || !formData.emailAddress.trim()) {
      setError('Please fill in your full name, mobile number, and email address.');
      return;
    }
    if (!/^\+?\d{9,15}$/.test(cleanedMobile)) {
      setError('Please enter a valid Sri Lankan or international mobile number.');
      return;
    }
    if (!emailValid) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!formData.consent) {
      setError('Please agree to the onboarding contact consent to proceed.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const plans = [
    { name: 'Daily Plan', price: 'Rs. 99', duration: 'Valid for 1 day / 24 hours' },
    { name: 'Weekly Plan', price: 'Rs. 675', duration: 'Valid for 7 consecutive days' },
    { name: 'Monthly Plan', price: 'Rs. 2,820', duration: 'Valid for 30 consecutive days' },
  ];

  const requiredDocs = [
    "Valid Sri Lankan driver's licence",
    'Vehicle registration certificate',
    'Current revenue licence & insurance',
    'National Identity Card (NIC)',
  ];

  return (
    <div className="bg-[var(--paper)] text-[var(--navy)]">
      {/* Page Hero (--wolet-blue) */}
      <section className="bg-[var(--wolet-blue)] text-white py-14 sm:py-20 lg:py-24">
        <div className="wolet-container">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-yellow)]">
              Driver &amp; Fleet Onboarding
            </p>
            <h1 className="wolet-page-h1 text-white">
              Drive on your <span className="text-[var(--wolet-yellow)]">own schedule.</span>
            </h1>
            <p className="text-sm sm:text-lg text-[var(--muted-blue)] max-w-2xl leading-relaxed">
              Join WOLET across Colombo, Gampaha, and Kalutara with straightforward daily, weekly, and monthly subscription tiers.
            </p>
          </div>
        </div>
      </section>

      {/* Subscription Tier Overview Strip (--paper) */}
      <section className="bg-[var(--paper)] border-b border-[var(--line-light)] py-12 sm:py-16">
        <div className="wolet-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-blue)]">
                Driver Subscription Plans
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--navy)] mt-1">
                Simple, transparent access tiers
              </h2>
            </div>
            <Link
              to="/driver-subscription-policy"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--wolet-blue)] hover:text-[var(--blue-dark)] whitespace-nowrap"
            >
              <span>Read Full Subscription &amp; Refund Policy</span>
              <ArrowRight
                strokeWidth={1.75}
                className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className="bg-white rounded-[20px] border border-[var(--line-light)] p-6 flex items-center justify-between gap-4 hover:-translate-y-1 hover:border-[var(--wolet-blue)] transition-all duration-300"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--wolet-blue)]">
                    {plan.name}
                  </p>
                  <p className="font-display font-extrabold text-3xl sm:text-4xl text-[var(--navy)] mt-1.5 tabular-nums">
                    {plan.price}
                  </p>
                  <p className="text-xs text-[var(--muted-light)] mt-1.5">{plan.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Advantages + Application Form (--wolet-blue) */}
      <section className="wolet-section-pad bg-[var(--wolet-blue)] text-white">
        <div className="wolet-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-yellow)]">
                  Partner Advantages
                </p>
                <h2 className="wolet-section-h2 text-white">
                  Why drive with WOLET?
                </h2>
                <p className="text-[var(--muted-blue)] text-sm sm:text-base leading-relaxed">
                  We work directly with independent driver-partners, offering clear subscription terms, flexible hours, and Colombo support.
                </p>
              </div>

              <div className="relative">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -bottom-3 -left-3 w-full h-full rounded-[20px] bg-[var(--wolet-yellow)]"
                />
                <div className="relative rounded-[20px] overflow-hidden border border-[var(--line-blue)] aspect-[16/10] bg-[var(--blue-dark)]">
                  {/* REPLACE WITH REAL WOLET PHOTO */}
                  <SafeImage
                    src={driverPartnerImg}
                    alt="Sri Lankan Driver Partner"
                    width={720}
                    height={450}
                    className="w-full h-full object-cover object-[50%_20%]"
                    fallbackTitle="Driver Partner"
                  />
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <div className="flex items-start gap-3.5 p-4 rounded-[20px] bg-[var(--blue-dark)] border border-[var(--line-blue)]">
                  <div className="w-10 h-10 rounded-[12px] bg-[var(--wolet-yellow)] text-[var(--navy)] flex items-center justify-center shrink-0">
                    <Clock strokeWidth={1.75} className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-white text-sm">
                      Flexible Schedule
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--muted-blue)] leading-relaxed mt-0.5">
                      Drive on your own terms—full-time or part-time, whenever it suits you.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-[20px] bg-[var(--blue-dark)] border border-[var(--line-blue)]">
                  <div className="w-10 h-10 rounded-[12px] bg-[var(--wolet-yellow)] text-[var(--navy)] flex items-center justify-center shrink-0">
                    <ShieldCheck strokeWidth={1.75} className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-white text-sm">
                      Direct Local Support
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--muted-blue)] leading-relaxed mt-0.5">
                      Dedicated Sri Lankan onboarding assistance from our Colombo 03 office.
                    </p>
                  </div>
                </div>
              </div>

              {/* Required Documents Checklist */}
              <div className="p-5 rounded-[20px] border border-[var(--line-blue)] bg-[var(--blue-dark)] space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <FileText strokeWidth={1.75} className="w-4 h-4 text-[var(--wolet-yellow)]" />
                  <span>Standard Onboarding Documents</span>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-[var(--muted-blue)]">
                  {requiredDocs.map((doc) => (
                    <li key={doc} className="flex items-center gap-2.5">
                      <CheckCircle2
                        strokeWidth={1.75}
                        className="w-4 h-4 text-[var(--wolet-yellow)] shrink-0"
                      />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Right Column: Driver Application Form (crisp paper card on --wolet-blue) */}
            <Reveal
              delay={0.08}
              className="lg:col-span-7 bg-[var(--paper)] text-[var(--navy)] p-6 sm:p-8 lg:p-10 rounded-[20px]"
            >
              <div className="space-y-1.5 mb-6">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-blue)]">
                  Partner Application
                </p>
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[var(--navy)]">
                  Driver-Partner Registration
                </h2>
                <p className="text-xs sm:text-sm text-[var(--muted-light)]">
                  Submit your vehicle and contact details to start onboarding with WOLET.
                </p>
              </div>

              {submitted ? (
                <div className="bg-white border border-[var(--line-light)] p-6 sm:p-8 rounded-[20px] text-center space-y-4">
                  <CheckCircle2 strokeWidth={1.75} className="w-12 h-12 text-emerald-700 mx-auto" />
                  <h3 className="font-display font-extrabold text-xl text-[var(--navy)]">
                    Application Received
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--muted-light)] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-[var(--navy)]">{formData.fullName}</strong>. Our driver-partner onboarding team has recorded your details for <strong className="text-[var(--navy)]">{formData.district}</strong> and will reach out to <strong className="tabular-nums text-[var(--navy)]">{formData.mobileNumber}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: '',
                        mobileNumber: '',
                        emailAddress: '',
                        district: 'Colombo',
                        vehicleCategory: 'Car / Sedan',
                        vehicleMake: '',
                        vehicleModel: '',
                        preference: 'Full-Time',
                        message: '',
                        consent: false,
                      });
                    }}
                    className="bg-[var(--wolet-blue)] hover:bg-[var(--blue-dark)] text-white font-semibold px-6 min-h-[48px] rounded-full text-sm transition-colors cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {error && (
                    <div
                      className="bg-rose-50 border border-rose-200 text-rose-700 p-3.5 rounded-[16px] text-xs sm:text-sm flex items-start gap-2"
                      role="alert"
                    >
                      <AlertCircle strokeWidth={1.75} className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="driver-full-name"
                        className="block text-xs font-semibold text-[var(--navy)]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="driver-full-name"
                        type="text"
                        required
                        placeholder="e.g. Nuwan Perera"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full min-h-[48px] bg-white border border-[var(--line-light)] rounded-[16px] px-4 py-2.5 text-base sm:text-sm text-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--wolet-yellow)] focus:border-[var(--wolet-blue)]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="driver-mobile"
                        className="block text-xs font-semibold text-[var(--navy)]"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="driver-mobile"
                        type="tel"
                        required
                        placeholder="+94 77 123 4567"
                        value={formData.mobileNumber}
                        onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                        className="w-full min-h-[48px] bg-white border border-[var(--line-light)] rounded-[16px] px-4 py-2.5 text-base sm:text-sm text-[var(--navy)] tabular-nums focus:outline-none focus:ring-2 focus:ring-[var(--wolet-yellow)] focus:border-[var(--wolet-blue)]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="driver-email"
                        className="block text-xs font-semibold text-[var(--navy)]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="driver-email"
                        type="email"
                        required
                        placeholder="e.g. nuwan@example.com"
                        value={formData.emailAddress}
                        onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
                        className="w-full min-h-[48px] bg-white border border-[var(--line-light)] rounded-[16px] px-4 py-2.5 text-base sm:text-sm text-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--wolet-yellow)] focus:border-[var(--wolet-blue)]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="driver-district"
                        className="block text-xs font-semibold text-[var(--navy)]"
                      >
                        District *
                      </label>
                      <select
                        id="driver-district"
                        value={formData.district}
                        onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                        className="w-full min-h-[48px] bg-white border border-[var(--line-light)] rounded-[16px] px-4 py-2.5 text-base sm:text-sm text-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--wolet-yellow)] focus:border-[var(--wolet-blue)]"
                      >
                        <option value="Colombo">Colombo</option>
                        <option value="Gampaha">Gampaha</option>
                        <option value="Kalutara">Kalutara</option>
                        <option value="Other">Other District</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="driver-vehicle-category"
                        className="block text-xs font-semibold text-[var(--navy)]"
                      >
                        Vehicle Category
                      </label>
                      <select
                        id="driver-vehicle-category"
                        value={formData.vehicleCategory}
                        onChange={(e) =>
                          setFormData({ ...formData, vehicleCategory: e.target.value })
                        }
                        className="w-full min-h-[48px] bg-white border border-[var(--line-light)] rounded-[16px] px-4 py-2.5 text-base sm:text-sm text-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--wolet-yellow)] focus:border-[var(--wolet-blue)]"
                      >
                        <option value="Car / Sedan">Car / Sedan</option>
                        <option value="Tuk Tuk">Tuk Tuk</option>
                        <option value="Motorbike">Motorbike</option>
                        <option value="Van / SUV">Van / SUV</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="driver-vehicle-make"
                        className="block text-xs font-semibold text-[var(--navy)]"
                      >
                        Vehicle Make
                      </label>
                      <input
                        id="driver-vehicle-make"
                        type="text"
                        placeholder="e.g. Toyota"
                        value={formData.vehicleMake}
                        onChange={(e) => setFormData({ ...formData, vehicleMake: e.target.value })}
                        className="w-full min-h-[48px] bg-white border border-[var(--line-light)] rounded-[16px] px-4 py-2.5 text-base sm:text-sm text-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--wolet-yellow)] focus:border-[var(--wolet-blue)]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="driver-vehicle-model"
                        className="block text-xs font-semibold text-[var(--navy)]"
                      >
                        Vehicle Model
                      </label>
                      <input
                        id="driver-vehicle-model"
                        type="text"
                        placeholder="e.g. Prius / Aqua"
                        value={formData.vehicleModel}
                        onChange={(e) => setFormData({ ...formData, vehicleModel: e.target.value })}
                        className="w-full min-h-[48px] bg-white border border-[var(--line-light)] rounded-[16px] px-4 py-2.5 text-base sm:text-sm text-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--wolet-yellow)] focus:border-[var(--wolet-blue)]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="driver-preference"
                      className="block text-xs font-semibold text-[var(--navy)]"
                    >
                      Driving Preference
                    </label>
                    <select
                      id="driver-preference"
                      value={formData.preference}
                      onChange={(e) => setFormData({ ...formData, preference: e.target.value })}
                      className="w-full min-h-[48px] bg-white border border-[var(--line-light)] rounded-[16px] px-4 py-2.5 text-base sm:text-sm text-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--wolet-yellow)] focus:border-[var(--wolet-blue)]"
                    >
                      <option value="Full-Time">Full-Time Driver</option>
                      <option value="Part-Time">Part-Time Driver</option>
                      <option value="Fleet Owner">Fleet Owner</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="driver-message"
                      className="block text-xs font-semibold text-[var(--navy)]"
                    >
                      Additional Message
                    </label>
                    <textarea
                      id="driver-message"
                      rows={2}
                      placeholder="Tell us about your driving experience or questions..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-white border border-[var(--line-light)] rounded-[16px] px-4 py-2.5 text-base sm:text-sm text-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--wolet-yellow)] focus:border-[var(--wolet-blue)]"
                    />
                  </div>

                  <label
                    htmlFor="consent"
                    className="flex items-start gap-3 pt-2 min-h-[44px] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      id="consent"
                      checked={formData.consent}
                      onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                      className="mt-0.5 w-5 h-5 accent-[var(--wolet-blue)] border-[var(--line-light)] rounded shrink-0"
                    />
                    <span className="text-xs sm:text-sm text-[var(--muted-light)] leading-relaxed">
                      I consent to being contacted regarding WOLET driver-partner onboarding and updates. *
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="w-full min-h-[48px] flex items-center justify-center gap-2 bg-[var(--wolet-yellow)] hover:bg-[var(--yellow-dark)] text-[var(--navy)] font-semibold py-3.5 px-6 rounded-full transition-colors text-sm cursor-pointer"
                  >
                    <span>Submit Partner Application</span>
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
