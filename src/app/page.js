import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import PlatformTrustStrip from '@/components/PlatformTrustStrip';
import ServicesBento from '@/components/ServicesBento';
import WhyCustomSoftware from '@/components/WhyCustomSoftware';
import OwnedVsRented from '@/components/OwnedVsRented';
import Methodology from '@/components/Methodology';
import CaseStudies from '@/components/CaseStudies';
import Estimator from '@/components/Estimator';
import HomeFaq from '@/components/HomeFaq';
import FinalCta from '@/components/FinalCta';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="relative w-full overflow-hidden flex flex-col min-h-screen bg-paper text-ink">
      <Navbar overDarkHero />

      <main className="flex-1 flex flex-col m-0 p-0" id="main-content">
        <Hero />
        <PlatformTrustStrip />
        <ServicesBento />
        <WhyCustomSoftware />
        <OwnedVsRented />
        <Methodology />
        <CaseStudies />
        <Estimator />
        <HomeFaq />
        <FinalCta />
      </main>

      <Footer />
    </div>
  );
}
