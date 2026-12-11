import { Link } from 'react-router-dom';
import {
  NAVIGATION,
  OPERATING_LOCATIONS,
  SITE_CONFIG,
  VEHICLE_CATEGORIES,
} from '../data/site.js';
import BrandLogo from './BrandLogo';
import { RouteLineDivider } from './Illustrations';

export default function Footer() {
  return (
    <footer className="bg-[#0B2545] text-white">
      <RouteLineDivider />

      <div className="section-container py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Logo + tagline + description */}
          <div className="space-y-4">
            <Link to="/" className="inline-block" aria-label={SITE_CONFIG.brand}>
              <BrandLogo variant="footer" />
            </Link>
            <p className="text-sm font-semibold text-[#FDD207]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              {SITE_CONFIG.summary}
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-sm text-[#FDD207]">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-white/85">
              {NAVIGATION.footerQuickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-[#FDD207] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Operating Areas & Vehicles */}
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-sm text-[#FDD207]">
              Areas &amp; Vehicles
            </h3>
            <div className="space-y-3 text-sm text-white/85">
              <div>
                <p className="text-xs text-white/60 mb-1">Operating Areas</p>
                <p>{OPERATING_LOCATIONS.map((loc) => loc.name).join(' · ')}</p>
              </div>
              <div>
                <p className="text-xs text-white/60 mb-1">Vehicles</p>
                <p>{VEHICLE_CATEGORIES.map((v) => v.name).join(' · ')}</p>
              </div>
            </div>
          </div>

          {/* Col 4: Enquiries & WhatsApp */}
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-sm text-[#FDD207]">
              {SITE_CONFIG.enquiryContact.label}
            </h3>
            <div className="space-y-2.5 text-sm text-white/90">
              <p>
                <a
                  href={SITE_CONFIG.enquiryContact.telHref}
                  className="font-semibold hover:text-[#FDD207] transition-colors tabular-nums"
                >
                  {SITE_CONFIG.enquiryContact.local}
                </a>
              </p>
              <p className="text-xs text-white/75 tabular-nums">
                International:{' '}
                <a
                  href={SITE_CONFIG.enquiryContact.telHref}
                  className="hover:text-[#FDD207] underline"
                >
                  {SITE_CONFIG.enquiryContact.international}
                </a>
              </p>
              <p className="text-xs">
                <a
                  href={SITE_CONFIG.enquiryContact.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#FDD207] hover:underline font-semibold"
                >
                  WhatsApp {SITE_CONFIG.enquiryContact.local}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#071931]">
        <div className="section-container py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/80">
          <p>{SITE_CONFIG.copyright}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            {NAVIGATION.policyLinks.map((policy, idx) => (
              <span key={policy.to} className="inline-flex items-center gap-4">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-white/30">
                    |
                  </span>
                )}
                <Link
                  to={policy.to}
                  className="hover:text-[#FDD207] transition-colors"
                >
                  {policy.label}
                </Link>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
