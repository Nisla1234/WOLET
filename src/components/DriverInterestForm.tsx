import { useState } from 'react';
import { submitForm } from '../lib/forms.js';
import SubmissionNoticeModal from './SubmissionNoticeModal';

const SL_PHONE_REGEX = /^(07\d{8}|\+947\d{8})$/;

export default function DriverInterestForm() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    area: 'Colombo',
    vehicleCategory: 'Tuk Tuk',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [noticeMessage, setNoticeMessage] = useState('');
  const [noticeOpen, setNoticeOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }

    const normalizedPhone = form.phone.replace(/[\s-]/g, '');
    if (!form.phone.trim()) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (!SL_PHONE_REGEX.test(normalizedPhone)) {
      nextErrors.phone = 'Use a valid Sri Lankan mobile format (07XXXXXXXX or +947XXXXXXXX).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const result = await submitForm({
      formType: 'driver-partner-interest',
      ...form,
      phone: normalizedPhone,
    });

    setNoticeMessage(result.message);
    setNoticeOpen(true);
  };

  const baseInput =
    'w-full px-3.5 py-2.5 text-sm rounded-[12px] border bg-white text-[#0B2545] focus:outline-none focus:ring-2';
  const okInput = 'border-[#D6E4F5] focus:border-[#0152A7] focus:ring-[#FDD207]/50';
  const errInput = 'border-red-500 focus:border-red-600 focus:ring-red-200';

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label htmlFor="driver-name" className="block text-xs font-semibold text-[#0B2545]">
              Name *
            </label>
            <input
              id="driver-name"
              type="text"
              placeholder="Your full name"
              value={form.name}
              onChange={(e) => {
                setForm({ ...form, name: e.target.value });
                if (errors.name) setErrors({ ...errors, name: '' });
              }}
              className={`${baseInput} ${errors.name ? errInput : okInput}`}
            />
            {errors.name && (
              <p className="text-xs text-red-600" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label htmlFor="driver-phone" className="block text-xs font-semibold text-[#0B2545]">
              Phone *
            </label>
            <input
              id="driver-phone"
              type="tel"
              placeholder="077 000 0000"
              value={form.phone}
              onChange={(e) => {
                setForm({ ...form, phone: e.target.value });
                if (errors.phone) setErrors({ ...errors, phone: '' });
              }}
              className={`${baseInput} tabular-nums ${errors.phone ? errInput : okInput}`}
            />
            {errors.phone && (
              <p className="text-xs text-red-600" role="alert">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label htmlFor="driver-area" className="block text-xs font-semibold text-[#0B2545]">
              Area
            </label>
            <select
              id="driver-area"
              value={form.area}
              onChange={(e) => setForm({ ...form, area: e.target.value })}
              className={`${baseInput} ${okInput}`}
            >
              <option value="Colombo">Colombo</option>
              <option value="Gampaha">Gampaha</option>
              <option value="Kalutara">Kalutara</option>
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="driver-vehicle" className="block text-xs font-semibold text-[#0B2545]">
              Vehicle category
            </label>
            <select
              id="driver-vehicle"
              value={form.vehicleCategory}
              onChange={(e) => setForm({ ...form, vehicleCategory: e.target.value })}
              className={`${baseInput} ${okInput}`}
            >
              <option value="Tuk Tuk">Tuk Tuk</option>
              <option value="Motorbike">Motorbike</option>
              <option value="Car">Car</option>
            </select>
          </div>
        </div>

        <div className="space-y-1">
          <label htmlFor="driver-message" className="block text-xs font-semibold text-[#0B2545]">
            Message (optional)
          </label>
          <textarea
            id="driver-message"
            rows={3}
            placeholder="Any brief notes"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className={`${baseInput} ${okInput}`}
          />
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center bg-[#FDD207] hover:bg-[#eab900] text-[#0B2545] font-display font-semibold text-sm px-6 py-3.5 rounded-[12px] transition-colors cursor-pointer"
        >
          Register Interest
        </button>
      </form>

      <SubmissionNoticeModal
        open={noticeOpen}
        message={noticeMessage}
        onClose={() => setNoticeOpen(false)}
      />
    </>
  );
}
