import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAVIGATION, SITE_CONFIG, VEHICLE_CATEGORIES } from '../data/site.js';
import BrandLogo from './BrandLogo';
import MegaMenu from './MegaMenu';

type DropdownKey = 'about' | 'services' | 'locations' | null;

export default function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<DropdownKey>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const closeAll = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  return (
    <header
      onMouseLeave={() => setOpenDropdown(null)}
      className={`sticky top-0 z-40 bg-white border-b border-[#D6E4F5] transition-shadow duration-200 ${
        scrolled ? 'shadow-md' : 'shadow-none'
      }`}
    >
      <div className="section-container h-16 lg:h-[74px] flex items-center justify-between gap-4">
        {/* Left: Official logo + tagline on desktop */}
        <Link
          to="/"
          onClick={closeAll}
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0"
          aria-label={`${SITE_CONFIG.brand} — ${SITE_CONFIG.tagline}`}
        >
          <BrandLogo variant="header" />
          <span className="hidden lg:inline text-xs font-medium text-[#0B2545]/80 border-l border-[#D6E4F5] pl-3">
            {SITE_CONFIG.tagline}
          </span>
        </Link>

        {/* Center: Clean Symbol-Free Desktop Tabs */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-6">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-2 border-b-2 ${
              pathname === '/'
                ? 'text-[#0152A7] border-[#FDD207]'
                : 'text-[#0B2545] border-transparent hover:text-[#0152A7]'
            }`}
          >
            Home
          </Link>

          {/* About Tab */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('about')}
          >
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={openDropdown === 'about'}
              onClick={() => setOpenDropdown(openDropdown === 'about' ? null : 'about')}
              className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-2 cursor-pointer border-b-2 ${
                pathname === '/about'
                  ? 'text-[#0152A7] border-[#FDD207]'
                  : 'text-[#0B2545] border-transparent hover:text-[#0152A7]'
              }`}
            >
              About
            </button>
            {openDropdown === 'about' && (
              <div className="absolute left-0 top-full pt-2 w-52 z-50">
                <div className="bg-white rounded-[12px] border border-[#D6E4F5] shadow-lg p-2 space-y-1">
                  {NAVIGATION.aboutLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={closeAll}
                      className="block px-3 py-2 rounded-[8px] text-sm text-[#0B2545] hover:bg-[#F7F6F2] hover:text-[#0152A7] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Services Tab */}
          <div
            className="static"
            onMouseEnter={() => setOpenDropdown('services')}
          >
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={openDropdown === 'services'}
              onClick={() => setOpenDropdown(openDropdown === 'services' ? null : 'services')}
              className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-2 cursor-pointer border-b-2 ${
                pathname === '/services'
                  ? 'text-[#0152A7] border-[#FDD207]'
                  : 'text-[#0B2545] border-transparent hover:text-[#0152A7]'
              }`}
            >
              Services
            </button>
            {openDropdown === 'services' && <MegaMenu onNavigate={closeAll} />}
          </div>

          <Link
            to="/passengers"
            className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-2 border-b-2 ${
              pathname === '/passengers'
                ? 'text-[#0152A7] border-[#FDD207]'
                : 'text-[#0B2545] border-transparent hover:text-[#0152A7]'
            }`}
          >
            Passengers
          </Link>

          <Link
            to="/driver-partners"
            className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-2 border-b-2 ${
              pathname === '/driver-partners'
                ? 'text-[#0152A7] border-[#FDD207]'
                : 'text-[#0B2545] border-transparent hover:text-[#0152A7]'
            }`}
          >
            Driver-Partners
          </Link>

          {/* Locations Tab */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('locations')}
          >
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={openDropdown === 'locations'}
              onClick={() => setOpenDropdown(openDropdown === 'locations' ? null : 'locations')}
              className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-2 cursor-pointer border-b-2 ${
                pathname === '/locations'
                  ? 'text-[#0152A7] border-[#FDD207]'
                  : 'text-[#0B2545] border-transparent hover:text-[#0152A7]'
              }`}
            >
              Locations
            </button>
            {openDropdown === 'locations' && (
              <div className="absolute left-0 top-full pt-2 w-48 z-50">
                <div className="bg-white rounded-[12px] border border-[#D6E4F5] shadow-lg p-2 space-y-1">
                  {NAVIGATION.locationLinks.map((loc) => (
                    <Link
                      key={loc.to}
                      to={loc.to}
                      onClick={closeAll}
                      className="block px-3 py-2 rounded-[8px] text-sm text-[#0B2545] hover:bg-[#F7F6F2] hover:text-[#0152A7] transition-colors"
                    >
                      {loc.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/contact"
            className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-2 border-b-2 ${
              pathname === '/contact'
                ? 'text-[#0152A7] border-[#FDD207]'
                : 'text-[#0B2545] border-transparent hover:text-[#0152A7]'
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Right: Yellow CTA Button + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to={NAVIGATION.headerCta.to}
            onClick={closeAll}
            className="hidden sm:inline-flex items-center justify-center bg-[#FDD207] hover:bg-[#eab900] text-[#0B2545] font-display font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-[12px] transition-colors whitespace-nowrap shrink-0 shadow-xs"
          >
            {NAVIGATION.headerCta.label}
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden w-11 h-11 rounded-[12px] border border-[#D6E4F5] text-[#0B2545] flex items-center justify-center cursor-pointer hover:bg-[#F7F6F2]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-In Drawer */}
      {mobileOpen && (
        <div
          className="xl:hidden fixed inset-0 z-50 flex justify-end bg-[#0B2545]/50 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="w-full max-w-sm h-full bg-white shadow-2xl flex flex-col overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 h-16 border-b border-[#D6E4F5] flex items-center justify-between shrink-0">
              <BrandLogo variant="header" />
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
                className="w-11 h-11 rounded-[12px] border border-[#D6E4F5] text-[#0B2545] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 flex-grow space-y-2">
              <Link
                to="/"
                onClick={closeAll}
                className="block py-2.5 text-base font-semibold text-[#0B2545] hover:text-[#0152A7]"
              >
                Home
              </Link>

              <div className="border-t border-[#D6E4F5] pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion(mobileAccordion === 'about' ? null : 'about')
                  }
                  className="w-full flex items-center justify-between py-2.5 text-base font-semibold text-[#0B2545] cursor-pointer"
                >
                  <span>About</span>
                  <span className="text-xs font-medium text-[#0152A7]">
                    {mobileAccordion === 'about' ? 'Hide' : 'Show'}
                  </span>
                </button>
                {mobileAccordion === 'about' && (
                  <div className="pl-3 pb-2 space-y-1.5">
                    {NAVIGATION.aboutLinks.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={closeAll}
                        className="block py-1.5 text-sm text-[#0B2545]/80 hover:text-[#0152A7]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-t border-[#D6E4F5] pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion(mobileAccordion === 'services' ? null : 'services')
                  }
                  className="w-full flex items-center justify-between py-2.5 text-base font-semibold text-[#0B2545] cursor-pointer"
                >
                  <span>Services</span>
                  <span className="text-xs font-medium text-[#0152A7]">
                    {mobileAccordion === 'services' ? 'Hide' : 'Show'}
                  </span>
                </button>
                {mobileAccordion === 'services' && (
                  <div className="pl-3 pb-2 space-y-2">
                    {VEHICLE_CATEGORIES.map((v) => (
                      <Link
                        key={v.id}
                        to={v.href}
                        onClick={closeAll}
                        className="block py-1.5"
                      >
                        <span className="block text-sm font-semibold text-[#0152A7]">
                          {v.name}
                        </span>
                        <span className="block text-xs text-[#0B2545]/75">
                          {v.description}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/passengers"
                onClick={closeAll}
                className="block border-t border-[#D6E4F5] py-3 text-base font-semibold text-[#0B2545] hover:text-[#0152A7]"
              >
                Passengers
              </Link>

              <Link
                to="/driver-partners"
                onClick={closeAll}
                className="block border-t border-[#D6E4F5] py-3 text-base font-semibold text-[#0B2545] hover:text-[#0152A7]"
              >
                Driver-Partners
              </Link>

              <div className="border-t border-[#D6E4F5] pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion(mobileAccordion === 'locations' ? null : 'locations')
                  }
                  className="w-full flex items-center justify-between py-2.5 text-base font-semibold text-[#0B2545] cursor-pointer"
                >
                  <span>Locations</span>
                  <span className="text-xs font-medium text-[#0152A7]">
                    {mobileAccordion === 'locations' ? 'Hide' : 'Show'}
                  </span>
                </button>
                {mobileAccordion === 'locations' && (
                  <div className="pl-3 pb-2 space-y-1.5">
                    {NAVIGATION.locationLinks.map((loc) => (
                      <Link
                        key={loc.to}
                        to={loc.to}
                        onClick={closeAll}
                        className="block py-1.5 text-sm text-[#0B2545]/80 hover:text-[#0152A7]"
                      >
                        {loc.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/contact"
                onClick={closeAll}
                className="block border-t border-[#D6E4F5] py-3 text-base font-semibold text-[#0B2545] hover:text-[#0152A7]"
              >
                Contact
              </Link>
            </div>

            <div className="p-5 border-t border-[#D6E4F5] bg-[#F7F6F2] space-y-3 shrink-0">
              <Link
                to={NAVIGATION.headerCta.to}
                onClick={closeAll}
                className="w-full inline-flex items-center justify-center bg-[#FDD207] hover:bg-[#eab900] text-[#0B2545] font-display font-semibold text-sm py-3 px-4 rounded-[12px] transition-colors"
              >
                {NAVIGATION.headerCta.label}
              </Link>
              <p className="text-xs text-center text-[#0B2545]/80">
                {SITE_CONFIG.enquiryContact.label}:{' '}
                <a
                  href={SITE_CONFIG.enquiryContact.telHref}
                  className="font-semibold text-[#0152A7] underline tabular-nums"
                >
                  {SITE_CONFIG.enquiryContact.local}
                </a>
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
