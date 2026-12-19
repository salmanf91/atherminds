'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import Icon from '@/components/Icon';
import { ButtonLink } from '@/components/ui/Button';
import { SparkMark } from '@/components/SparkMotif';
import HeroVisual from '@/components/HeroVisuals';

const AUTOPLAY_MS = 7000;

export default function HeroCarousel({ slides }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [pausedByUser, setPausedByUser] = useState(false);
  const [isHoveredOrFocused, setIsHoveredOrFocused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [manualInteraction, setManualInteraction] = useState(false);
  const touchStartX = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(mq.matches);
    const raf = requestAnimationFrame(syncMotion);
    mq.addEventListener('change', syncMotion);

    const handleVisibility = () => setIsTabHidden(document.hidden);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const total = slides.length;
  const isAutoplaying = !pausedByUser && !isHoveredOrFocused && !isTabHidden && !reducedMotion;

  const goToSlide = useCallback(
    (nextIndex, isManual = true) => {
      const normalized = ((nextIndex % total) + total) % total;
      setActiveIndex(normalized);
      if (isManual) setManualInteraction(true);
    },
    [total]
  );

  useEffect(() => {
    if (!isAutoplaying) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
      setManualInteraction(false);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [isAutoplaying, activeIndex, total]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToSlide(activeIndex + 1, true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToSlide(activeIndex - 1, true);
    }
  };

  const handleTouchStart = (e) => {
    setIsHoveredOrFocused(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    touchStartX.current = null;
    setIsHoveredOrFocused(false);

    if (startX !== null && endX !== null) {
      const diff = startX - endX;
      if (Math.abs(diff) > 48) {
        goToSlide(diff > 0 ? activeIndex + 1 : activeIndex - 1, true);
      }
    }
  };

  const current = slides[activeIndex] || slides[0];

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label="Atherminds services overview"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHoveredOrFocused(true)}
      onMouseLeave={() => setIsHoveredOrFocused(false)}
      onFocusCapture={() => setIsHoveredOrFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsHoveredOrFocused(false);
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative overflow-hidden bg-ink bg-grain text-white border-b border-line-dark pt-28 pb-8 md:pt-32 md:pb-10 px-5 sm:px-6 md:px-12"
    >
      <div className="container-page space-y-8">
        {/* Slide viewport with fixed min-height to prevent CLS */}
        <div
          aria-live={isAutoplaying && !manualInteraction ? 'off' : 'polite'}
          className="relative min-h-[540px] sm:min-h-[500px] lg:min-h-[430px]"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            const HeadingTag = idx === 0 ? 'h1' : 'h2';

            return (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${total}: ${slide.eyebrow}`}
                aria-hidden={!isActive}
                inert={!isActive}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
                  isActive
                    ? 'relative opacity-100 translate-y-0 pointer-events-auto z-10'
                    : 'absolute inset-0 opacity-0 translate-y-3 pointer-events-none z-0'
                }`}
              >
                {/* Left editorial copy */}
                <div className="lg:col-span-6 space-y-5">
                  <div className="inline-flex items-center gap-2 type-mono-label text-sage-soft">
                    <SparkMark className="w-3.5 h-3.5 shrink-0" />
                    <span>{slide.eyebrow}</span>
                  </div>

                  <HeadingTag className="type-display text-white">
                    {slide.headlineBefore}{' '}
                    <span className="text-spark-gradient-dark">
                      {slide.headlineHighlight}
                    </span>
                  </HeadingTag>

                  <div className="rule-spark" aria-hidden="true" />

                  <p className="type-body text-ink-muted">{slide.subline}</p>

                  <ul className="space-y-2.5 pt-1">
                    {slide.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm text-white/90">
                        <SparkMark className="w-3.5 h-3.5 mt-1 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    <ButtonLink
                      href={slide.primaryCta.href}
                      variant="primary"
                      icon="arrow_forward"
                      tabIndex={isActive ? 0 : -1}
                    >
                      {slide.primaryCta.label}
                    </ButtonLink>
                    <ButtonLink
                      href={slide.secondaryCta.href}
                      variant="ghost"
                      icon="arrow_outward"
                      tabIndex={isActive ? 0 : -1}
                    >
                      {slide.secondaryCta.label}
                    </ButtonLink>
                  </div>
                </div>

                {/* Right illustrative visual (render slide 0 immediately; lazily keep others lightweight) */}
                <div
                  className={`lg:col-span-6 transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
                    isActive ? 'scale-100' : 'scale-[0.97]'
                  }`}
                >
                  {(idx === 0 || isActive) && <HeroVisual visualType={slide.visualType} />}
                </div>
              </div>
            );
          })}
        </div>

        {/* Carousel controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1, true)}
              aria-label="Previous slide"
              className="w-10 h-10 rounded-[10px] border border-white/15 bg-night/70 hover:bg-white/10 text-white flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setPausedByUser((p) => !p)}
              aria-label={pausedByUser || reducedMotion ? 'Play slideshow' : 'Pause slideshow'}
              disabled={reducedMotion}
              className="w-10 h-10 rounded-[10px] border border-white/15 bg-night/70 hover:bg-white/10 text-sage-soft flex items-center justify-center cursor-pointer transition-colors disabled:opacity-50"
            >
              {pausedByUser || reducedMotion ? (
                <Play className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Pause className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1, true)}
              aria-label="Next slide"
              className="w-10 h-10 rounded-[10px] border border-white/15 bg-night/70 hover:bg-white/10 text-white flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <span className="font-mono text-xs text-ink-muted pl-2">
              {activeIndex + 1} / {total}
            </span>
          </div>

          {/* Clickable dots with scaleX progress fill */}
          <div className="flex items-center gap-2">
            {slides.map((slide, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={`dot-${slide.id}`}
                  type="button"
                  onClick={() => goToSlide(idx, true)}
                  aria-label={`Go to slide ${idx + 1}: ${slide.eyebrow}`}
                  aria-current={isSelected ? 'true' : undefined}
                  className={`relative h-2 rounded-full overflow-hidden cursor-pointer transition-all duration-200 ${
                    isSelected ? 'w-10 bg-white/20' : 'w-2.5 bg-white/25 hover:bg-white/45'
                  }`}
                >
                  {isSelected && (
                    <span
                      key={`bar-${activeIndex}-${isAutoplaying}`}
                      className={`block h-full w-full origin-left bg-cobalt-soft rounded-full ${
                        isAutoplaying ? 'hero-progress-bar' : ''
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Services rail: every service directly reachable */}
        <div className="space-y-2.5">
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1 snap-x snap-mandatory"
            aria-label="Jump to service slide"
          >
            {slides.map((slide, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={`rail-${slide.id}`}
                  type="button"
                  onClick={() => goToSlide(idx, true)}
                  title={slide.shortDesc || slide.subline}
                  className={`snap-start shrink-0 min-h-[42px] px-3.5 py-2 rounded-full border text-xs font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-cobalt border-cobalt text-white'
                      : 'bg-night/70 border-white/15 text-white/80 hover:border-cobalt-soft/60 hover:text-white'
                  }`}
                >
                  <Icon name={slide.icon} className="text-sm shrink-0" />
                  <span className="whitespace-nowrap">{slide.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {current.shortDesc && (
            <p className="text-xs text-ink-muted line-clamp-1">{current.shortDesc}</p>
          )}
        </div>
      </div>
    </section>
  );
}
