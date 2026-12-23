'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Shared accessible carousel controller obeying all autoplay safeguards:
 * - Pauses on hover, focus-within, active touch, hidden tab, or off-screen.
 * - Permanently stops autoplay for the visit after first manual click/swipe/key.
 * - Never autoplays under prefers-reduced-motion: reduce.
 * - Waits until browser idle AND element is visible via IntersectionObserver.
 */
export function useCarouselController(total, intervalMs) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isIdle, setIsIdle] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const containerRef = useRef(null);
  const touchStartX = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener('change', syncMotion);

    const handleVisibility = () => setIsTabHidden(document.hidden);
    handleVisibility();
    document.addEventListener('visibilitychange', handleVisibility);

    let idleId;
    let timeoutId;
    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(() => setIsIdle(true), { timeout: 1500 });
    } else {
      timeoutId = window.setTimeout(() => setIsIdle(true), 600);
    }

    const node = containerRef.current;
    let observer;
    if (node && typeof IntersectionObserver === 'function') {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          setIsVisible(Boolean(entry?.isIntersecting));
        },
        { threshold: 0.2 }
      );
      observer.observe(node);
    } else {
      setIsVisible(true);
    }

    return () => {
      mq.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (idleId !== undefined && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
      observer?.disconnect();
    };
  }, []);

  const canAutoplay =
    total > 1 &&
    !hasInteracted &&
    !reducedMotion &&
    isIdle &&
    isVisible &&
    !isHovered &&
    !isFocused &&
    !isTouching &&
    !isTabHidden;

  useEffect(() => {
    if (!canAutoplay) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [canAutoplay, total, intervalMs]);

  const goToSlide = useCallback(
    (nextIndex) => {
      if (total <= 0) return;
      const normalized = ((nextIndex % total) + total) % total;
      setHasInteracted(true);
      setActiveIndex(normalized);
    },
    [total]
  );

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToSlide(activeIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToSlide(activeIndex - 1);
      }
    },
    [activeIndex, goToSlide]
  );

  const handleTouchStart = useCallback((e) => {
    setIsTouching(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }, []);

  const handleTouchEnd = useCallback(
    (e) => {
      const startX = touchStartX.current;
      const endX = e.changedTouches[0]?.clientX ?? null;
      touchStartX.current = null;
      setIsTouching(false);

      if (startX !== null && endX !== null) {
        const diff = startX - endX;
        if (Math.abs(diff) > 48) {
          goToSlide(diff > 0 ? activeIndex + 1 : activeIndex - 1);
        }
      }
    },
    [activeIndex, goToSlide]
  );

  const handleTouchCancel = useCallback(() => {
    touchStartX.current = null;
    setIsTouching(false);
  }, []);

  const containerProps = {
    ref: containerRef,
    onKeyDown: handleKeyDown,
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: () => setIsHovered(false),
    onFocusCapture: () => setIsFocused(true),
    onBlurCapture: (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) {
        setIsFocused(false);
      }
    },
    onTouchStart: handleTouchStart,
    onTouchEnd: handleTouchEnd,
    onTouchCancel: handleTouchCancel,
  };

  return {
    activeIndex,
    hasInteracted,
    isAutoplaying: canAutoplay,
    goToSlide,
    containerProps,
  };
}

/**
 * CONTROL_STYLE = "dots": small 8px dots (active pill in cobalt/sage)
 * with at least 24x24px interactive hit area per button.
 */
export function CarouselDots({ count, activeIndex, onSelect, className = '' }) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {Array.from({ length: count }).map((_, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={idx}
            type="button"
            onClick={() => onSelect(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            aria-current={isActive ? 'true' : undefined}
            className="group inline-flex items-center justify-center min-w-[24px] min-h-[24px] p-2 rounded-full cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-cobalt-soft focus-visible:outline-offset-0"
          >
            <span
              aria-hidden="true"
              className={`block h-2 rounded-full transition-[width,background-color] duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none ${
                isActive
                  ? 'w-7 bg-gradient-to-r from-cobalt to-sage'
                  : 'w-2 bg-white/30 group-hover:bg-white/55'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}
