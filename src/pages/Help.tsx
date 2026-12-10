import { useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { Reveal, PillLink } from '../components/MotionPrimitives';

export default function Help() {
  usePageMetadata({
    title: 'Help & FAQs – Passenger & Driver Support | WOLET',
    description:
      'Find answers to frequently asked questions about WOLET passenger rides, Sri Lanka route planning, driver onboarding, payment methods, and privacy.',
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      category: 'general',
      q: 'What is WOLET?',
      a: 'WOLET is a ride-hailing and mobility platform built to connect passengers with independent driver-partners across Sri Lanka.',
    },
    {
      category: 'general',
      q: 'Which geographic areas does WOLET focus on?',
      a: 'Our initial operational focus areas include Colombo, Gampaha, and Kalutara.',
    },
    {
      category: 'passengers',
      q: 'How do I request a ride?',
      a: 'Passengers can use our Ride page to enter pickup and destination details, select a vehicle category, and submit ride enquiries.',
    },
    {
      category: 'passengers',
      q: 'What vehicle categories are available?',
      a: 'WOLET presents Passenger Rides (cars), local Sri Lankan Tuk Tuk Rides, and Bike Rides to suit varying daily commute needs.',
    },
    {
      category: 'drivers',
      q: 'How can drivers join the WOLET network?',
      a: 'Interested drivers and fleet owners can complete the partner application form on our "Drive with WOLET" page to begin onboarding.',
    },
    {
      category: 'drivers',
      q: 'What documents are required for driver onboarding?',
      a: "Prospective driver-partners require a valid Sri Lankan driver's license, vehicle registration, revenue license, insurance, and personal identification documents.",
    },
    {
      category: 'payments',
      q: 'What payment methods are supported?',
      a: 'WOLET supports cash payments, digital wallet transactions, and card payments.',
    },
    {
      category: 'privacy',
      q: 'How is my personal data protected?',
      a: 'We follow strict privacy and data protection standards. Personal data submitted via our enquiry forms is used solely for communication and onboarding.',
    },
  ];

  const categories = [
    { id: 'all', label: 'All Topics' },
    { id: 'general', label: 'General' },
    { id: 'passengers', label: 'Passengers' },
    { id: 'drivers', label: 'Drivers' },
    { id: 'payments', label: 'Payments' },
    { id: 'privacy', label: 'Privacy' },
  ];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCat = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch =
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.a.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="bg-[var(--paper)] text-[var(--navy)]">
      {/* Hero (--wolet-blue) */}
      <section className="bg-[var(--wolet-blue)] text-white py-14 sm:py-20 lg:py-24">
        <div className="wolet-container max-w-4xl text-center space-y-5">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-yellow)]">
            Help &amp; Support Center
          </p>
          <h1 className="wolet-page-h1 text-white">
            How can we <span className="text-[var(--wolet-yellow)]">help you?</span>
          </h1>
          <p className="text-sm sm:text-lg text-[var(--muted-blue)] max-w-2xl mx-auto leading-relaxed">
            Find answers to common questions about passenger routes, driver-partner onboarding, payments, and data privacy.
          </p>

          <div className="max-w-xl mx-auto pt-2">
            <div className="relative">
              <Search
                strokeWidth={1.75}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--wolet-blue)] pointer-events-none"
              />
              <input
                type="search"
                aria-label="Search help topics"
                placeholder="Search help topics (e.g. drivers, payment, rides)..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setOpenIndex(0);
                }}
                className="w-full min-h-[52px] bg-white text-[var(--navy)] pl-12 pr-5 py-3 rounded-full text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[var(--wolet-yellow)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories & FAQs (--paper) */}
      <section className="wolet-section-pad bg-[var(--paper)]">
        <div className="wolet-container max-w-4xl space-y-8">
          <div
            role="tablist"
            aria-label="Help Categories"
            className="flex flex-wrap items-center justify-center gap-2 p-2 bg-white border border-[var(--line-light)] rounded-[20px]"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setOpenIndex(0);
                  }}
                  className={`min-h-[44px] sm:min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[var(--wolet-blue)] text-[var(--wolet-yellow)]'
                      : 'text-[var(--muted-light)] hover:text-[var(--navy)] hover:bg-[var(--paper)]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="space-y-3">
            {filteredFaqs.length === 0 ? (
              <div className="text-center py-12 px-4 bg-white rounded-[20px] border border-[var(--line-light)] space-y-4">
                <p className="text-[var(--muted-light)] text-sm">
                  No matching help articles found for &ldquo;{searchQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                  }}
                  className="min-h-[44px] inline-flex items-center justify-center px-6 rounded-full bg-[var(--wolet-blue)] text-white text-xs sm:text-sm font-semibold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              filteredFaqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={faq.q}
                    className="bg-white rounded-[20px] border border-[var(--line-light)] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full min-h-[56px] flex items-center justify-between gap-4 p-5 text-left font-bold text-sm sm:text-base text-[var(--navy)] hover:bg-[var(--paper)]/50 transition-colors cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? (
                        <ChevronUp strokeWidth={1.75} className="w-5 h-5 text-[var(--wolet-blue)] shrink-0" />
                      ) : (
                        <ChevronDown strokeWidth={1.75} className="w-5 h-5 text-[var(--muted-light)] shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-xs sm:text-sm text-[var(--muted-light)] leading-relaxed border-t border-[var(--line-light)] pt-3.5 bg-white">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          <Reveal>
            <div className="bg-[var(--wolet-blue)] text-white p-6 sm:p-8 rounded-[20px] flex flex-col sm:flex-row items-center justify-between gap-5">
              <div className="space-y-1 text-center sm:text-left">
                <h2 className="font-display font-extrabold text-lg sm:text-xl text-[var(--wolet-yellow)]">
                  Still have questions?
                </h2>
                <p className="text-[var(--muted-blue)] text-xs sm:text-sm">
                  Our Colombo support team is available Monday through Friday, 8:30 AM – 5:30 PM (IST).
                </p>
              </div>
              <PillLink to="/contact" variant="primary">
                Contact Us
              </PillLink>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
