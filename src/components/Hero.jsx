import { HERO_SLIDES } from '@/data/heroSlides';
import HeroCarousel from '@/components/HeroCarousel';

/**
 * Server-rendered hero shell passing the 4 concept slides to the carousel controller.
 */
export default function Hero() {
  return <HeroCarousel slides={HERO_SLIDES} />;
}
