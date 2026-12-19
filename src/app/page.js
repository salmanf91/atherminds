import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Capabilities from '@/components/Capabilities';
import Blueprint from '@/components/Blueprint';
import Metrics from '@/components/Metrics';
import Methodology from '@/components/Methodology';
import SocialProof from '@/components/SocialProof';
import CaseStudies from '@/components/CaseStudies';
import FinalCta from '@/components/FinalCta';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="relative w-full overflow-hidden flex flex-col min-h-screen bg-paper text-ink">
      <Navbar overDarkHero />

      <main className="flex-1 flex flex-col m-0 p-0" id="main-content">
        <Hero />
        <Capabilities />
        <Blueprint />
        <Metrics />
        <Methodology />
        <SocialProof />
        <CaseStudies />
        <FinalCta />
      </main>

      <Footer />
    </div>
  );
}
