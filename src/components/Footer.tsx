import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
} from 'lucide-react';
import WoletBrandMark from './WoletBrandMark';

export default function Footer() {
  return (
    <footer className="wolet-blue-surface relative bg-[var(--navy)] text-white pt-16 sm:pt-24 pb-8 overflow-hidden">
      <div className="wolet-container relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/15">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <Link to="/" aria-label="WOLET Home" className="inline-block">
              <WoletBrandMark tone="yellow" size="lg" />
            </Link>
            <p className="text-sm text-[var(--muted-blue)] leading-relaxed max-w-xs">
              Connecting passengers with independent driver-partners across Sri Lanka.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#social-facebook"
                aria-label="WOLET on Facebook"
                className="w-10 h-10 rounded-full border border-white/20 inline-flex items-center justify-center text-white hover:text-[var(--navy)] hover:bg-[var(--wolet-yellow)] hover:border-[var(--wolet-yellow)] transition-colors"
              >
                <Facebook strokeWidth={1.75} className="w-4 h-4" />
              </a>
              <a
                href="#social-instagram"
                aria-label="WOLET on Instagram"
                className="w-10 h-10 rounded-full border border-white/20 inline-flex items-center justify-center text-white hover:text-[var(--navy)] hover:bg-[var(--wolet-yellow)] hover:border-[var(--wolet-yellow)] transition-colors"
              >
                <Instagram strokeWidth={1.75} className="w-4 h-4" />
              </a>
              <a
                href="#social-linkedin"
                aria-label="WOLET on LinkedIn"
                className="w-10 h-10 rounded-full border border-white/20 inline-flex items-center justify-center text-white hover:text-[var(--navy)] hover:bg-[var(--wolet-yellow)] hover:border-[var(--wolet-yellow)] transition-colors"
              >
                <Linkedin strokeWidth={1.75} className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Ride Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.12em] text-[var(--wolet-yellow)] font-bold">
              Ride
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Plan a Ride', to: '/ride' },
                { label: 'Vehicle Options', to: '/services' },
                { label: 'Tuk Tuk Rides', to: '/services/tuktuk' },
                { label: 'Safety', to: '/#safety' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-[var(--muted-blue)] hover:text-[var(--wolet-yellow)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Drive Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.12em] text-[var(--wolet-yellow)] font-bold">
              Drive
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Become a Driver', to: '/drive' },
                { label: 'Subscription Plans', to: '/driver-subscription-policy' },
                { label: 'Cancellation Policy', to: '/cancellation' },
                { label: 'Refund Policy', to: '/refund' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-[var(--muted-blue)] hover:text-[var(--wolet-yellow)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.12em] text-[var(--wolet-yellow)] font-bold">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'About WOLET', to: '/about' },
                { label: 'Terms & Conditions', to: '/terms' },
                { label: 'Privacy Policy', to: '/privacy' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-[var(--muted-blue)] hover:text-[var(--wolet-yellow)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Column */}
          <div className="sm:col-span-2 lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.12em] text-[var(--wolet-yellow)] font-bold">
              Support
            </h3>
            <ul className="space-y-3 text-sm text-[var(--muted-blue)]">
              <li>
                <Link to="/help" className="hover:text-[var(--wolet-yellow)] transition-colors">
                  Help &amp; FAQs
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[var(--wolet-yellow)] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  strokeWidth={1.75}
                  className="w-4 h-4 text-[var(--wolet-yellow)] shrink-0 mt-0.5"
                />
                <span>Colombo 03, Sri Lanka</span>
              </li>
              <li>
                <a
                  href="mailto:info@wolet.lk"
                  className="inline-flex items-center gap-2.5 hover:text-[var(--wolet-yellow)] transition-colors"
                >
                  <Mail strokeWidth={1.75} className="w-4 h-4 text-[var(--wolet-yellow)] shrink-0" />
                  <span>info@wolet.lk</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+94776926922"
                  className="inline-flex items-center gap-2.5 hover:text-[var(--wolet-yellow)] transition-colors tabular-nums"
                >
                  <Phone strokeWidth={1.75} className="w-4 h-4 text-[var(--wolet-yellow)] shrink-0" />
                  <span>077 692 6922</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--muted-blue)]/80">
          <p>© 2026 WOLET. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/terms" className="hover:text-[var(--wolet-yellow)] transition-colors">
              Terms
            </Link>
            <Link to="/privacy" className="hover:text-[var(--wolet-yellow)] transition-colors">
              Privacy
            </Link>
            <Link to="/refund" className="hover:text-[var(--wolet-yellow)] transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>

      {/* Giant WOLET Wordmark in slightly lighter navy across bottom edge */}
      <div
        aria-hidden="true"
        className="mt-10 sm:mt-14 select-none pointer-events-none overflow-hidden text-center"
      >
        <span className="font-display font-extrabold tracking-[-0.04em] text-[22vw] leading-[0.82] text-[#13335D] block">
          WOLET
        </span>
      </div>
    </footer>
  );
}
