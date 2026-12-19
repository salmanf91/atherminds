import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import PlatformTrustStrip from '@/components/PlatformTrustStrip';
import ServicesBento from '@/components/ServicesBento';
import WhyCustomSoftware from '@/components/WhyCustomSoftware';
import OwnedVsRented from '@/components/OwnedVsRented';
import Methodology from '@/components/Methodology';
import CaseStudies from '@/components/CaseStudies';
import Estimator from '@/components/Estimator';
import Testimonials from '@/components/Testimonials';
import TrustAndTeam from '@/components/TrustAndTeam';
import HomeFaq from '@/components/HomeFaq';
import FinalCta from '@/components/FinalCta';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';

export default function Home() {
  return (
    <div className="relative w-full overflow-hidden flex flex-col min-h-screen bg-paper text-ink">
      <Navbar overDarkHero />

      <main className="flex-1 flex flex-col m-0 p-0" id="main-content">
        <Hero />
        <PlatformTrustStrip />
        <Reveal>
          <ServicesBento />
        </Reveal>
        <Reveal>
          <WhyCustomSoftware />
        </Reveal>
        <Reveal>
          <OwnedVsRented />
        </Reveal>
        <Reveal>
          <Methodology />
        </Reveal>
        <Reveal>
          <CaseStudies />
        </Reveal>
        <Reveal>
          <Estimator />
        </Reveal>
        <Testimonials />
        <Reveal>
          <TrustAndTeam />
        </Reveal>
        <Reveal>
          <HomeFaq />
        </Reveal>
        <Reveal>
          <FinalCta />
        </Reveal>
      </main>

      <Footer />
    </div>
  );
}
