import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ButtonLink } from '@/components/ui/Button';
import { SparkMark } from '@/components/SparkMotif';

export const metadata = {
  title: 'Page Not Found | Atherminds',
  description: 'The requested page could not be found on Atherminds.',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="relative w-full overflow-hidden flex flex-col min-h-screen bg-paper text-ink">
      <Navbar overDarkHero />

      <main
        id="main-content"
        className="flex-1 flex items-center justify-center section-pad pt-28 md:pt-32 bg-ink bg-grain text-white"
      >
        <div className="max-w-xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 type-mono-label text-sage-soft px-3 py-1.5 rounded-full border border-line-dark bg-night/70">
            <SparkMark className="w-3.5 h-3.5 shrink-0" />
            <span>Error 404</span>
          </div>

          <h1 className="type-display text-white">
            Page{' '}
            <span className="text-spark-gradient-dark">not found.</span>
          </h1>

          <div className="rule-spark mx-auto" aria-hidden="true" />

          <p className="type-body text-ink-muted mx-auto">
            The link you followed may have moved or no longer exists. Jump back to our homepage or
            reach our engineering team directly.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <ButtonLink href="/" variant="primary" icon="arrow_forward">
              Back to Home
            </ButtonLink>
            <ButtonLink href="/contact" variant="ghost" icon="arrow_outward">
              Contact Engineering
            </ButtonLink>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
