'use client';

import { useEffect } from 'react';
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
  useEffect(() => {
    // Scroll reveal observer for elements with .scroll-reveal class
    if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('active');
            }
          });
        },
        { threshold: 0.1 }
      );

      document.querySelectorAll('.scroll-reveal').forEach((el) => {
        observer.observe(el);
      });

      return () => observer.disconnect();
    }
  }, []);

  return (
    <div className="relative w-full overflow-hidden flex flex-col min-h-screen bg-paper text-ink">
      {/* Navigation Bar */}
      <Navbar overDarkHero />

      {/* Main Content Sections */}
      <main className="flex-1 flex flex-col m-0 p-0" id="main-content">
        {/* 1. Hero Section with 3D Canvas & Carousel */}
        <Hero />

        {/* 2. Core Capabilities */}
        <Capabilities />

        {/* 3. Architectural Blueprint */}
        <Blueprint />

        {/* 4. Performance Metrics & Infrastructure Specs */}
        <Metrics />

        {/* 5. Engineering Methodology */}
        <Methodology />

        {/* 6. Social Proof Marquee */}
        <SocialProof />

        {/* 7. Impact Showcase / Cinematic Case Studies */}
        <CaseStudies />

        {/* 8. Final CTA */}
        <FinalCta />
      </main>

      {/* Footer - The very end of the page */}
      <Footer />
    </div>
  );
}
