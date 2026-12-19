import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServiceBanner from '@/components/ServiceBanner';
import { COMPANY } from '@/data/company';

export const metadata = {
  title: 'Terms of Service | Atherminds',
  description:
    'Website terms of use and general project engagement terms for Atherminds.',
  alternates: {
    canonical: '/terms',
  },
  robots: { index: true, follow: true },
};

// TODO(owner): Review and finalize legal terms with counsel before production launch.
export default function TermsPage() {
  return (
    <div className="relative w-full overflow-hidden flex flex-col min-h-screen bg-paper">
      <Navbar overDarkHero />

      <main id="main-content" className="flex-1 flex flex-col">
        <ServiceBanner
          order="LEGAL"
          title="Terms of Service"
          subtitle="General website terms and statement-of-work governance for Atherminds engagements."
          icon="gavel"
          metricLabel="TERMS STATUS"
          metricValue="DRAFT FOR REVIEW"
          ctaLabel="Contact Us"
          ctaHref="/contact"
          parentLabel=""
          parentHref=""
          theme="ocean"
        />

        <section className="section-pad bg-paper">
          <div className="container-page max-w-3xl space-y-8 text-slate-ink">
            <div className="p-4 rounded-lg bg-sage-mist border border-sage/30 text-sm text-sage-deep font-medium">
              {/* TODO(owner): Confirm jurisdiction, entity registration, and arbitration clause */}
              Draft placeholder for owner and legal review. Confirm registered business details and
              governing jurisdiction (Mangaluru, Karnataka, India) before publishing.
            </div>

            <div className="space-y-3">
              <h2 className="type-h2 text-ink">1. Website Information &amp; Estimates</h2>
              <p className="type-body">
                Content, workflow illustrations, and timeline estimates on this website are provided
                for planning guidance. Exact scope, pricing, delivery milestones, and SLAs are
                governed strictly by a signed Statement of Work (SoW).
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="type-h2 text-ink">2. Client Code &amp; IP Ownership</h2>
              <p className="type-body">
                {/* TODO(owner): Verify payment-gated IP transfer clause with counsel */}
                Upon full payment of milestone invoices defined in the Statement of Work, custom
                application source code and deliverables created specifically for your project belong
                to the client, excluding open-source dependencies and pre-existing general utilities.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="type-h2 text-ink">3. Confidentiality</h2>
              <p className="type-body">
                Information marked confidential or shared under a mutually executed NDA is handled
                strictly for evaluating and delivering your requested software solution.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="type-h2 text-ink">4. Contact</h2>
              <p className="type-body">
                Questions regarding these terms can be sent to {COMPANY.email}.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
