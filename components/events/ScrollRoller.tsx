'use client';

import { forwardRef, useState } from 'react';
import Image from 'next/image';
import GlimmerLoader from '@/components/GlimmerLoader';

interface ScrollRollerProps {
  position: 'top' | 'bottom';
}

/**
 * Ornate antique carved wooden & metallic scroll roller using the exact
 * transparent PNG sliced from the user's supplied scroll artwork.
 */
const ScrollRoller = forwardRef<HTMLDivElement, ScrollRollerProps>(
  function ScrollRoller({ position }, ref) {
    const [loaded, setLoaded] = useState(false);
    const src =
      position === 'top'
        ? '/assets/webp/scroll-top-roller.webp'
        : '/assets/webp/scroll-bottom-roller.webp';
    const aspectClass =
      position === 'top' ? 'aspect-[408/101]' : 'aspect-[408/107]';

    return (
      <div
        className={`relative z-20 w-full select-none pointer-events-none [perspective:600px] ${
          position === 'top' ? '-mb-[4%]' : '-mt-[4%]'
        }`}
      >
        <div
          ref={ref}
          className={`relative w-full ${aspectClass} md:drop-shadow-[0_6px_14px_rgba(0,0,0,0.78)]`}
        >
          {!loaded && (
            <GlimmerLoader tone="gold" className="rounded-full opacity-75" />
          )}
          <Image
            src={src}
            alt=""
            fill
            loading="lazy"
            decoding="async"
            sizes="(max-width: 640px) 90vw, 480px"
            onLoad={() => setLoaded(true)}
            onError={() => setLoaded(true)}
            className={`object-contain pointer-events-none transition-opacity duration-300 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>
      </div>
    );
  },
);

export default ScrollRoller;