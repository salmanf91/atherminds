'use client';

import Link from 'next/link';
import { SparkMark } from '@/components/SparkMotif';
import Icon from '@/components/Icon';
import { CarouselDots, useCarouselController } from '@/components/CarouselControls';

const AUTOPLAY_MS = 3500;

export default function WhyCustomSoftwareCarousel({ items }) {
  const total = items.length;
  const { activeIndex, isAutoplaying, goToSlide, containerProps, controlsHoverProps } =
    useCarouselController(total, AUTOPLAY_MS);

  if (total === 0) return null;

  return (
    <div
      {...containerProps}
      role="region"
      aria-roledescription="carousel"
      aria-label="Common software problems and how we solve them"
      className="w-full"
    >
      {/* Stacked slides in a single grid cell so card height never shifts */}
      <div
        aria-live={isAutoplaying ? 'off' : 'polite'}
        className="grid"
      >
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;

          return (
            <div
              key={item.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${total}`}
              aria-hidden={!isActive}
              inert={!isActive}
              className={`col-start-1 row-start-1 rounded-[16px] border border-line-dark bg-white/[0.02] p-6 sm:p-7 flex flex-col justify-between gap-4 transition-[opacity,transform] duration-[400ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none ${
                isActive
                  ? 'opacity-100 translate-y-0 pointer-events-auto z-10'
                  : 'opacity-0 translate-y-3 pointer-events-none z-0'
              }`}
            >
              <div className="space-y-3.5">
                <span className="inline-block type-mono-label text-ink-muted">
                  PROBLEM
                </span>

                <h3 className="type-h3 text-white">{item.title}</h3>

                {item.solution && (
                  <div className="p-4 sm:p-5 rounded-r-[12px] bg-night border border-line-dark border-l-2 border-l-sage space-y-1.5">
                    <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-sage-soft">
                      <SparkMark className="w-3 h-3 shrink-0" />
                      <span>How we solve it</span>
                    </div>
                    <p className="text-sm text-white/95 leading-relaxed">{item.solution}</p>
                  </div>
                )}
              </div>

              <div>
                <Link
                  href="/services/custom-software-development#how-we-build"
                  tabIndex={isActive ? 0 : -1}
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt-soft hover:text-white underline-offset-4 hover:underline transition-colors"
                >
                  <span>See how we build it</span>
                  <Icon
                    name="arrow_forward"
                    className="text-base transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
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
        className="mt-4 -ml-2"
      />
    </div>
  );
}
