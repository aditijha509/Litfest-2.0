'use client';

import { memo } from 'react';
import type { EventSealMotif } from '@/data/eventsData';

interface EventSealProps {
  motif: EventSealMotif;
  size?: 'sm' | 'md';
}

const EventSeal = memo(function EventSeal({
  motif,
  size = 'sm',
}: EventSealProps) {
  const dimClass =
    size === 'md'
      ? 'w-11 h-11 sm:w-12 sm:h-12'
      : 'w-8 h-8 sm:w-9 sm:h-9';

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full ${dimClass} shadow-[0_3px_10px_rgba(0,0,0,0.55),inset_0_1px_2px_rgba(166,232,220,0.4)]`}
      style={{
        background:
          'radial-gradient(circle at 32% 28%, #2e7066 0%, #16443d 48%, #09211d 86%, #051310 100%)',
        border: '1.5px solid rgba(154, 198, 188, 0.45)',
      }}
    >
      {/* Inner stamped wax ring */}
      <span className="absolute inset-[3px] rounded-full border border-[#a9dcd3]/35 pointer-events-none" />

      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#d8efe9"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-[54%] h-[54%] opacity-90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)]"
      >
        {motif === 'quill' && (
          <>
            <path d="M20 4C14 4 9 8 7 15l-2 5 5-2c7-2 11-7 10-14Z" />
            <path d="M15 9L7 17" />
          </>
        )}
        {motif === 'owl' && (
          <>
            <path d="M6 8c0-3 2.5-4 6-4s6 1 6 4v5c0 4-2.5 7-6 7s-6-3-6-7V8Z" />
            <circle cx="9.5" cy="9.5" r="1.2" />
            <circle cx="14.5" cy="9.5" r="1.2" />
            <path d="M11 12l1 1.5 1-1.5" />
          </>
        )}
        {motif === 'chalice' && (
          <>
            <path d="M7 4h10v4a5 5 0 0 1-10 0V4Z" />
            <path d="M12 13v6" />
            <path d="M8 20h8" />
          </>
        )}
        {motif === 'astrolabe' && (
          <>
            <circle cx="12" cy="12" r="7" />
            <circle cx="12" cy="12" r="2.2" />
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
          </>
        )}
        {motif === 'phoenix' && (
          <>
            <path d="M12 4c-1.5 3-1 5 0 7 1-2 1.5-4 0-7Z" />
            <path d="M4 10c3 0 5.5 1.5 8 5 2.5-3.5 5-5 8-5-1.5 4.5-4.5 7-8 8.5C8.5 17 5.5 14.5 4 10Z" />
          </>
        )}
      </svg>
    </span>
  );
});

export default EventSeal;
