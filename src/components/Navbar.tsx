import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import WoletBrandMark from './WoletBrandMark';
import { TopRunningBar, PillLink, WOLET_EASE } from './MotionPrimitives';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 40;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };

    window.addEventListener('keydown', handleKey);
    window.addEventListener('resize', handleResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen]);

  const handleHashNav = (hash: string) => {
    setIsOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/');
    setTimeout(() => {
      const el = document.getElementById(hash);
      el?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const navItems = [
    { label: 'Ride', type: 'route' as const, target: '/ride' },
    { label: 'Drive', type: 'route' as const, target: '/drive' },
    { label: 'Safety', type: 'hash' as const, target: 'safety' },
    { label: 'About', type: 'route' as const, target: '/about' },
    { label: 'Contact', type: 'route' as const, target: '/contact' },
  ];

  const isHome = location.pathname === '/';

  return (
    <>
      {isHome && <TopRunningBar />}

      <header
        className={`wolet-blue-surface sticky top-0 inset-x-0 z-50 transition-[background-color,border-color] duration-300 ${
          scrolled
            ? 'bg-[var(--blue-dark)] border-b border-white/15'
            : 'bg-[var(--wolet-blue)] border-b border-transparent'
        }`}
      >
        <div className="wolet-container">
          <div
            className={`flex items-center justify-between gap-8 transition-[height] duration-300 ${
              scrolled ? 'h-16' : 'h-[68px] lg:h-[78px]'
            }`}
          >
            <Link
              to="/"
              aria-label="WOLET Home"
              className="inline-flex items-center min-h-[44px] rounded-lg whitespace-nowrap shrink-0"
            >
              <WoletBrandMark tone="yellow" size="md" />
            </Link>

            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-8"
            >
              {navItems.map((item) => {
                const isActive =
                  item.type === 'route' && location.pathname === item.target;

                if (item.type === 'hash') {
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleHashNav(item.target)}
                      className="text-sm font-medium text-white hover:text-[var(--wolet-yellow)] transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {item.label}
                    </button>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    to={item.target}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative text-sm font-medium transition-colors py-2 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-[var(--wolet-yellow)]'
                        : 'text-white hover:text-[var(--wolet-yellow)]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--wolet-yellow)]"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden lg:flex items-center shrink-0">
              <PillLink
                to={isHome ? '#download-app' : '/#download-app'}
                onClick={isHome ? () => handleHashNav('download-app') : undefined}
                variant="primary"
                showArrow={false}
                className="!px-5 !min-h-[42px] !text-sm"
              >
                Download app
              </PillLink>
            </div>

            <div className="lg:hidden flex items-center gap-2 shrink-0">
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setIsOpen((v) => !v)}
                aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isOpen}
                aria-controls="mobile-fullscreen-menu"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full text-white hover:text-[var(--wolet-yellow)] hover:bg-white/10 transition-colors"
              >
                {isOpen ? (
                  <X strokeWidth={1.75} className="w-6 h-6" />
                ) : (
                  <Menu strokeWidth={1.75} className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Bold Blue Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="mobile-fullscreen-menu"
            aria-label="Mobile Navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: WOLET_EASE }}
            className="wolet-blue-surface lg:hidden fixed inset-0 z-40 bg-[var(--wolet-blue)] text-white flex flex-col justify-between pt-24 pb-10 px-6 overflow-y-auto"
          >
            <div className="space-y-1 pt-4">
              {[
                { label: 'Home', type: 'route' as const, target: '/' },
                ...navItems,
                { label: 'Services', type: 'route' as const, target: '/services' },
                { label: 'Help & FAQs', type: 'route' as const, target: '/help' },
              ].map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: WOLET_EASE,
                  }}
                >
                  {item.type === 'hash' ? (
                    <button
                      type="button"
                      onClick={() => handleHashNav(item.target)}
                      className="w-full text-left font-display text-3xl font-extrabold tracking-[-0.03em] py-3 border-b border-white/15 text-white hover:text-[var(--wolet-yellow)] transition-colors"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <Link
                      to={item.target}
                      onClick={() => setIsOpen(false)}
                      className="block font-display text-3xl font-extrabold tracking-[-0.03em] py-3 border-b border-white/15 text-white hover:text-[var(--wolet-yellow)] transition-colors"
                    >
                      {item.label}
                    </Link>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="pt-8 space-y-3">
              <PillLink
                to="/ride"
                onClick={() => setIsOpen(false)}
                variant="primary"
                className="w-full"
              >
                Book a ride
              </PillLink>
              <PillLink
                to="/drive"
                onClick={() => setIsOpen(false)}
                variant="outline-blue"
                className="w-full"
              >
                Become a driver
              </PillLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
