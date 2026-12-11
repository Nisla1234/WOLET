import { Link } from 'react-router-dom';
import { usePageSeo } from '../lib/seo';
import PageBanner from '../components/PageBanner';

export default function NotFoundPage() {
  usePageSeo('/', 'Page Not Found | WOLET');

  return (
    <>
      <PageBanner
        title="Page Not Found"
        subtitle="The page you requested could not be found."
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="section-container text-center max-w-xl mx-auto space-y-6">
          <p className="text-base text-[#0B2545]/80">
            Use the links below to return to the WOLET homepage or view our vehicle options.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center justify-center bg-[#0152A7] hover:bg-[#013D7D] text-white font-display font-semibold text-sm px-6 py-3 rounded-[12px] transition-colors"
            >
              Back to Home
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center bg-[#FDD207] hover:bg-[#eab900] text-[#0B2545] font-display font-semibold text-sm px-6 py-3 rounded-[12px] transition-colors"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
