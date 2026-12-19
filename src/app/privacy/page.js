import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServiceBanner from '@/components/ServiceBanner';
import { COMPANY } from '@/data/company';

export const metadata = {
  title: 'Privacy Policy | Atherminds',
  description:
    'How Atherminds collects, handles, and protects project inquiry details submitted through our website.',
  alternates: {
    canonical: '/privacy',
  },
  robots: { index: true, follow: true },
};

// TODO(owner): Review and finalize legal text with counsel before production launch.
export default function PrivacyPolicyPage() {
  return (
    <div className="relative w-full overflow-hidden flex flex-col min-h-screen bg-paper">
      <Navbar overDarkHero />

      <main id="main-content" className="flex-1 flex flex-col">
        <ServiceBanner
          order="LEGAL"
          title="Privacy Policy"
          subtitle="How we handle enquiry details and project information shared with Atherminds."
          icon="security"
          metricLabel="POLICY STATUS"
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
              {/* TODO(owner): Replace notice and verify governing entity details */}
              Draft placeholder for owner and legal review. Confirm registered entity details in
              Mangaluru, Karnataka, India and retention rules before publishing.
            </div>

            <div className="space-y-3">
              <h2 className="type-h2 text-ink">1. Information We Collect</h2>
              <p className="type-body">
                When you submit a project enquiry on atherminds.com, we collect the name, work
                email address, optional company name, optional phone number or role, selected
                service, and project summary you provide.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="type-h2 text-ink">2. How We Use Your Details</h2>
              <p className="type-body">
                Enquiry information is used solely to review your software requirements, prepare
                architectural estimates or mutual NDAs when requested, and reply to you directly. We
                do not sell or rent contact details to third parties.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="type-h2 text-ink">3. Data Storage &amp; Retention</h2>
              <p className="type-body">
                {/* TODO(owner): Confirm retention timeframe and contact email */}
                Enquiry emails are delivered to our engineering inbox and retained only as long as
                needed for project communication or active client engagements. To request deletion
                or correction of your contact records, email {COMPANY.email}.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="type-h2 text-ink">4. Cookies &amp; Analytics</h2>
              <p className="type-body">
                {/* TODO(owner): List any analytics provider added later */}
                This website avoids intrusive third-party advertising trackers. Essential server logs
                are used strictly for security and rate limiting on enquiry endpoints.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
