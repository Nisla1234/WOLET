import { Link } from 'react-router-dom';
import { POLICIES_CONTENT } from '../data/site.js';
import { usePageSeo } from '../lib/seo';
import PageBanner from '../components/PageBanner';
import Placeholder from '../components/Placeholder';
import CtaBand from '../components/CtaBand';

interface PolicyPageProps {
  policyKey: 'privacy' | 'terms' | 'service-information';
}

export default function PolicyPage({ policyKey }: PolicyPageProps) {
  const policy = POLICIES_CONTENT[policyKey];
  usePageSeo(`/policies/${policyKey}`, `${policy.title} | WOLET`);

  return (
    <>
      <PageBanner title={policy.title} />

      <section className="py-16 lg:py-22 bg-white">
        <div className="section-container max-w-3xl space-y-6">
          <Placeholder text={policy.body} />

          <div>
            <Link
              to="/"
              className="text-sm font-semibold text-[#0152A7] hover:text-[#013D7D] underline"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
