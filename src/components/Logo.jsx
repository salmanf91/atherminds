import Image from 'next/image';

/**
 * Shared brand wordmark using the transparent 512x107 PNG assets in public/.
 * TODO(owner): Replace with vector SVG logo once supplied for sharpest rendering on large/HiDPI displays.
 */
export default function Logo({ surface = 'dark', priority = false, className = 'h-7 w-auto' }) {
  const src = surface === 'light' ? '/logo-transparent.png' : '/logo-on-dark.png';

  return (
    <Image
      src={src}
      alt="Atherminds"
      width={512}
      height={107}
      priority={priority}
      className={`object-contain select-none ${className}`}
    />
  );
}
