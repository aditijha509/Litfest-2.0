'use client';

import Image from 'next/image';
import { Sparkles, UserRound } from 'lucide-react';
import type { MemberCardItem } from '@/data/membersData';

export const MEMBER_CARD_SRC = '/assets/member-phoenix-card.jpg';

interface MemberCardProps {
  member: MemberCardItem;
  index: number;
}

/**
 * Floating Harry Potter-style Member Card.
 * Uses the dimmed antique-gold scalloped frame with the upper window reserved
 * for the member's photo and the bottom nameplate box displaying the member name.
 */
export default function MemberCard({ member, index }: MemberCardProps) {
  const floatDuration = 4.8 + (index % 4) * 0.45;
  const floatDelay = (index % 4) * 0.35;

  return (
    <article
      className="group relative flex flex-col w-full aspect-[2/3] rounded-lg md:rounded-xl overflow-hidden transition-transform duration-300 ease-out hover:-translate-y-1.5"
      style={{
        animation: `memberFloat ${floatDuration}s ease-in-out ${floatDelay}s infinite alternate`,
        boxShadow:
          '0 18px 36px -12px rgba(0,0,0,0.92), 0 0 22px -8px rgba(180,145,76,0.18)',
      }}
    >
      {/* Subtle antique-gold hover aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1.5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(196, 160, 88, 0.18) 0%, transparent 72%)',
        }}
      />

      {/* Dimmed Antique-Gold Scalloped Frame (no phoenix) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={MEMBER_CARD_SRC}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center brightness-[0.88] contrast-[1.08] saturate-[0.85] select-none pointer-events-none"
      />

      {/* Upper Portrait Window where member photos go */}
      <div className="absolute inset-x-[9.5%] top-[10.5%] bottom-[31.5%] z-10 rounded-md overflow-hidden flex items-center justify-center">
        {member.photoUrl ? (
          <>
            <Image
              src={member.photoUrl}
              alt={member.name}
              fill
              sizes="(max-width: 768px) 26vw, 220px"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                boxShadow: 'inset 0 0 22px 6px rgba(6, 6, 8, 0.72)',
              }}
            />
          </>
        ) : (
          <div className="flex flex-col items-center justify-center text-[#b89a5a]/50">
            <div className="relative flex items-center justify-center h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 rounded-full bg-[#09090b]/75">
              <UserRound
                className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-[#bfa264]/65"
                aria-hidden="true"
              />
              <Sparkles
                className="h-2 w-2 sm:h-2.5 sm:w-2.5 md:h-3 md:w-3 text-[#d4b878]/70 absolute -top-0.5 -right-0.5"
                aria-hidden="true"
              />
            </div>
          </div>
        )}
      </div>

      {/* Dimmed Golden Member Name centered inside the bottom dark nameplate box */}
      <div className="absolute inset-x-[10%] bottom-[5%] h-[20%] z-10 flex items-center justify-center px-1.5">
        <h3 className="font-[family-name:var(--font-medieval)] text-[10px] sm:text-sm md:text-base tracking-[0.04em] md:tracking-[0.06em] text-[#cbb06a] text-center leading-tight truncate max-w-full drop-shadow-[0_2px_8px_rgba(0,0,0,0.98)]">
          {member.name}
        </h3>
      </div>
    </article>
  );
}
