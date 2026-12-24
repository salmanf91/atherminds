'use client';

import { ButtonLink } from '@/components/ui/Button';
import HeroVisual from '@/components/HeroVisuals';
import { CarouselDots, useCarouselController } from '@/components/CarouselControls';

const HERO_AUTOPLAY_MS = 3500;

export default function HeroCarousel({ slides }) {
  const total = slides.length;
  const { activeIndex, isAutoplaying, goToSlide, containerProps, controlsHoverProps } =
    useCarouselController(total, HERO_AUTOPLAY_MS);

  return (
    <section
      {...containerProps}
      role="region"
      aria-roledescription="carousel"
      aria-label="Atherminds highlights"
      className="hero-viewport relative flex items-start sm:items-center overflow-hidden bg-ink text-white border-b border-line-dark px-5 sm:px-6 md:px-12 sm:pb-8"
    >
      <div className="container-page w-full">
        {/* Stacked slides in a single grid cell so height never shifts */}
        <div
          aria-live={isAutoplaying ? 'off' : 'polite'}
          className="grid items-center"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            const HeadingTag = idx === 0 ? 'h1' : 'h2';

            return (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${total}`}
                aria-hidden={!isActive}
                inert={!isActive}
                className={`col-start-1 row-start-1 grid grid-cols-1 lg:grid-cols-[minmax(0,52fr)_minmax(0,48fr)] gap-8 lg:gap-12 items-center transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none ${
                  isActive
                    ? 'opacity-100 translate-y-0 pointer-events-auto z-10'
                    : 'opacity-0 translate-y-3 pointer-events-none z-0'
                }`}
              >
                {/* Text column */}
                <div className="max-w-[36rem]">
                  <HeadingTag
                    className="font-display font-bold text-white"
                    style={{
                      fontSize: 'clamp(2rem, 3.4vw + 0.5rem, 3.5rem)',
                      lineHeight: 1.08,
                      letterSpacing: '-0.03em',
                    }}
                  >
                    {slide.headline.before}{' '}
                    <span className="text-spark-gradient-dark">
                      {slide.headline.highlight}
                    </span>
                  </HeadingTag>

                  <p
                    className="mt-4 sm:mt-5 text-ink-muted max-w-[32rem]"
                    style={{
                      fontSize: 'clamp(0.95rem, 0.5vw + 0.9rem, 1.2rem)',
                      lineHeight: 1.55,
                    }}
                  >
                    {slide.subline}
                  </p>

                  <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-3.5">
                    <ButtonLink
                      href="#solutions"
                      variant="primary"
                      icon="arrow_forward"
                      tabIndex={isActive ? 0 : -1}
                    >
                      Explore our services
                    </ButtonLink>
                    <ButtonLink
                      href="/contact"
                      variant="ghost"
                      icon="arrow_outward"
                      tabIndex={isActive ? 0 : -1}
                    >
                      Book Free Architecture Audit
                    </ButtonLink>
                  </div>
                </div>

                {/* Previous rich illustrative visual (hidden below 480px so buttons stay above the fold) */}
                <div className="hidden min-[480px]:flex items-center justify-center lg:justify-end">
                  <div className="w-full max-w-[460px]">
                    <HeroVisual visualType={slide.visualType} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CONTROL_STYLE = "dots" */}
        <CarouselDots
          count={total}
          activeIndex={activeIndex}
          onSelect={goToSlide}
          hoverProps={controlsHoverProps}
          className="mt-6 sm:mt-8 -ml-2"
        />
      </div>
    </section>
  );
}
