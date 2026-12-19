'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const containerRef = useRef(null);

  const slides = [
    {
      badgeText: '100% Client-Owned Software',
      badgeColor: '#13AA70',
      badgeBg: 'bg-[#13AA70]/10',
      badgeBorder: 'border-[#13AA70]/20',
      titlePrimary: 'Custom Software & ERP',
      titleSecondary: 'Built Around Your Team.',
      titleSecondaryColor: 'text-[#0371D6]',
      description:
        'Replace disconnected spreadsheets and rigid SaaS tools with fast web portals, mobile apps, ERPNext systems, and automated Tally sync—with zero per-seat fees.',
      primaryButtonText: 'Start Your Project',
      primaryHref: '/contact',
      secondaryButtonText: 'View Case Studies',
      secondaryHref: '/case-studies',
      buttonColor: 'bg-[#0371D6] hover:bg-[#0a5bbe] text-white',
    },
    {
      badgeText: 'Weekly Friday Live Demos',
      badgeColor: '#0a5bbe',
      badgeBg: 'bg-secondary/10',
      badgeBorder: 'border-secondary/20',
      titlePrimary: 'Clear Scope. Calm',
      titleSecondary: 'Weekly Delivery.',
      titleSecondaryColor: 'text-[#004f2c]',
      description:
        'Approve clickable screen previews before coding begins, test real working updates every Friday, and launch with zero downtime.',
      primaryButtonText: 'See Our Methodology',
      primaryHref: '/methodology',
      secondaryButtonText: 'About Company',
      secondaryHref: '/company',
      buttonColor: 'bg-[#004f2c] hover:bg-[#006a3c] text-white',
    },
    {
      badgeText: 'SEO, CRM & Cloud Scale',
      badgeColor: '#3c4459',
      badgeBg: 'bg-tertiary/10',
      badgeBorder: 'border-tertiary/20',
      titlePrimary: 'Platforms Engineered',
      titleSecondary: 'For Growth & Speed.',
      titleSecondaryColor: 'text-[#0371D6]',
      description:
        'From SEO-ready e-commerce storefronts and custom lead dashboards to resilient AWS and Google Cloud infrastructure built for 99.99% reliability.',
      primaryButtonText: 'Explore Solutions',
      primaryHref: '#solutions',
      secondaryButtonText: 'Contact Engineering',
      secondaryHref: '/contact',
      buttonColor: 'bg-[#0371D6] hover:bg-[#0a5bbe] text-white',
    },
  ];

  // Auto-advance slides every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Three.js 3D Background setup
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId;
    let renderer, scene, camera, core, nodesGroup;

    const initThree = () => {
      if (typeof window === 'undefined' || !window.THREE) {
        // Retry shortly if THREE is loading asynchronously
        const retryTimer = setTimeout(initThree, 200);
        return () => clearTimeout(retryTimer);
      }

      const THREE = window.THREE;
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      // Clear container and append canvas
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const coreGeometry = new THREE.IcosahedronGeometry(1.5, 2);
      const coreMaterial = new THREE.MeshPhongMaterial({
        color: 0x006a3c,
        emissive: 0x004d2c,
        shininess: 100,
        transparent: true,
        opacity: 0.85,
        wireframe: true,
      });
      core = new THREE.Mesh(coreGeometry, coreMaterial);
      scene.add(core);

      nodesGroup = new THREE.Group();
      const nodeGeometry = new THREE.SphereGeometry(0.09, 16, 16);
      const nodeMaterial = new THREE.MeshBasicMaterial({ color: 0x0a5bbe });

      for (let i = 0; i < 40; i++) {
        const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
        const angle = (i / 40) * Math.PI * 2;
        const radius = 3 + Math.random() * 0.5;
        node.position.set(
          Math.cos(angle) * radius,
          (Math.random() - 0.5) * 2,
          Math.sin(angle) * radius
        );
        nodesGroup.add(node);
      }
      scene.add(nodesGroup);

      const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
      scene.add(ambientLight);
      const pointLight = new THREE.PointLight(0xffffff, 1.2);
      pointLight.position.set(5, 5, 5);
      scene.add(pointLight);

      camera.position.z = 7;

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        if (core) {
          core.rotation.y += 0.005;
          core.rotation.x += 0.002;
        }
        if (nodesGroup) {
          nodesGroup.rotation.y += 0.0025;
          nodesGroup.rotation.z += 0.001;
        }
        renderer.render(scene, camera);
      };

      animate();

      const handleResize = () => {
        if (!container) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationFrameId);
        if (renderer && renderer.domElement && container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
      };
    };

    const cleanup = initThree();
    return () => {
      if (cleanup && typeof cleanup === 'function') cleanup();
    };
  }, []);

  // Parallax mouse movement handler
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      document.documentElement.style.setProperty('--mouse-x', x);
      document.documentElement.style.setProperty('--mouse-y', y);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      className="relative pt-16 pb-20 sm:pt-20 sm:pb-28 px-5 sm:px-6 md:px-12 overflow-hidden min-h-[85vh] flex items-center justify-center"
      style={{
        backgroundColor: '#f8fbff',
        backgroundImage:
          'radial-gradient(at 82% 18%, rgba(10, 91, 190, 0.08) 0px, transparent 52%), radial-gradient(at 15% 80%, rgba(19, 170, 112, 0.07) 0px, transparent 50%), linear-gradient(180deg, #ffffff 0%, #f3f7fd 100%)',
      }}
    >
      {/* Three.js Interactive 3D Canvas */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-35 mix-blend-multiply parallax-element">
        <div ref={containerRef} id="threejs-container-hero" className="w-full h-full" />
      </div>

      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center relative z-10 w-full min-h-[360px]">
        {/* Slides Container */}
        <div className="relative w-full min-h-[300px] flex items-center justify-center">
          {slides.map((slide, index) => {
            const isActive = index === currentSlide;
            return (
              <div
                key={index}
                className={`hero-slide w-full transition-all duration-700 flex flex-col items-center gap-6 justify-center ${
                  isActive
                    ? 'opacity-100 pointer-events-auto relative transform-none'
                    : 'opacity-0 pointer-events-none absolute inset-0 translate-y-4'
                }`}
              >
                {/* Status Badge */}
                <div
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-full w-fit border backdrop-blur-md ${slide.badgeBg} ${slide.badgeBorder}`}
                >
                  <span
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{ backgroundColor: slide.badgeColor }}
                  />
                  <span
                    className="font-semibold text-xs tracking-wider uppercase"
                    style={{ color: slide.badgeColor }}
                  >
                    {slide.badgeText}
                  </span>
                </div>

                {/* Main Headline */}
                <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-on-surface leading-[1.15]">
                  {slide.titlePrimary} <br />
                  <span className={`${slide.titleSecondaryColor} drop-shadow-sm`}>
                    {slide.titleSecondary}
                  </span>
                </h1>

                {/* Subtitle / Narrative */}
                <p className="text-base sm:text-lg md:text-xl text-on-surface-variant max-w-2xl font-normal leading-relaxed">
                  {slide.description}
                </p>

                {/* Action CTA Buttons */}
                <div className="flex flex-wrap gap-4 mt-2 justify-center">
                  {slide.primaryHref.startsWith('#') ? (
                    <a
                      href={slide.primaryHref}
                      className={`${slide.buttonColor} px-7 py-3.5 rounded font-medium text-sm tracking-wide transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 shadow-lg shadow-blue-500/15 cursor-pointer`}
                    >
                      {slide.primaryButtonText}
                      <span className="material-symbols-outlined text-[18px]">
                        arrow_forward
                      </span>
                    </a>
                  ) : (
                    <Link
                      href={slide.primaryHref}
                      className={`${slide.buttonColor} px-7 py-3.5 rounded font-medium text-sm tracking-wide transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 shadow-lg shadow-blue-500/15 cursor-pointer`}
                    >
                      {slide.primaryButtonText}
                      <span className="material-symbols-outlined text-[18px]">
                        arrow_forward
                      </span>
                    </Link>
                  )}

                  <Link
                    href={slide.secondaryHref}
                    className="glass-card border border-white/70 bg-white/50 text-[#004493] px-6 py-3.5 rounded font-medium text-sm tracking-wide hover:bg-white/80 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 shadow-sm cursor-pointer"
                  >
                    <span>{slide.secondaryButtonText}</span>
                    <span className="material-symbols-outlined text-[18px] text-[#0371D6]">
                      arrow_outward
                    </span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Carousel Dots Navigation */}
        <div className="flex gap-3 mt-10 justify-center z-20">
          {slides.map((_, index) => {
            const isActive = index === currentSlide;
            return (
              <button
                key={index}
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => setCurrentSlide(index)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[#004f2c] w-8 shadow-sm'
                    : 'bg-black/20 w-2.5 hover:bg-black/40'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
