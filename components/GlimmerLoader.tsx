'use client';

import { Sparkles } from 'lucide-react';

interface GlimmerLoaderProps {
  tone?: 'gold' | 'emerald';
  showSparkle?: boolean;
  className?: string;
}

/**
 * Compact dark-gold or dark-emerald glimmer placeholder shown while assets load.
 */
export default function GlimmerLoader({
  tone = 'gold',
  showSparkle = false,
  className = '',
}: GlimmerLoaderProps) {
  const isGold = tone === 'gold';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden flex items-center justify-center ${
        isGold
          ? 'bg-[#0a0a0d] border border-[#cbb06a]/20'
          : 'bg-[#040d0e] border border-[#7fb3b0]/15'
      } ${className}`}
    >
      <div
        className="absolute inset-0"
        style={{
          background: isGold
            ? 'linear-gradient(110deg, transparent 20%, rgba(203, 176, 106, 0.16) 50%, transparent 80%)'
            : 'linear-gradient(110deg, transparent 20%, rgba(127, 179, 176, 0.15) 50%, transparent 80%)',
          animation: 'glimmerSweep 1.35s ease-in-out infinite',
        }}
      />
      {showSparkle && (
        <Sparkles
          className={`h-4 w-4 animate-pulse ${
            isGold ? 'text-[#cbb06a]/55' : 'text-[#8ec4c0]/55'
          }`}
        />
      )}
    </div>
  );
}
