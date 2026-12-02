'use client';

import Image from 'next/image';
import { Sparkles, UserRound } from 'lucide-react';
import type { MemberCardItem } from '@/data/membersData';

export const MEMBER_CARD_FRAME_SRC = '/assets/member-card-frame.jpg';

interface MemberCardProps {
  member: MemberCardItem;
  index: number;
}

/**
 * Harry Potter Enchanted Portrait Card using the supplied ornate gold-filigree frame.
 * Retains full intricate gold detail along the outer border and corners while keeping
 * the inner center a clean dark nocturnal tone with only the golden member name.
 */
export default function MemberCard({ member, index }: MemberCardProps) {
  const floatDuration = 4.8 + (index % 4) * 0.45;
  const floatDelay = (index % 4) * 0.35;

  return (
    <article
      className="group relative flex flex-col w-full aspect-[3/3.8] md:aspect-[3/3.6] rounded-lg md:rounded-xl overflow-hidden transition-transform duration-300 ease-out hover:-translate-y-1.5"
      style={{
        animation: `memberFloat ${floatDuration}s ease-in-out ${floatDelay}s infinite alternate`,
        boxShadow:
          '0 18px 36px -12px rgba(0,0,0,0.92), 0 0 24px -8px rgba(201,164,96,0.24)',
      }}
    >
      {/* Subtle golden hover aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1.5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(217, 180, 98, 0.24) 0%, transparent 72%)',
        }}
      />

      {/* Supplied Ornate Frame Image: keeps full intricate gold filigree border detail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-lg md:rounded-xl"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={MEMBER_CARD_FRAME_SRC}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-fill brightness-[0.86] contrast-[1.2] saturate-[0.72] select-none"
        />
        {/* Clean dark theme fill inside the frame while leaving outer & corner filigree crisp */}
        <div
          className="absolute inset-[11%] rounded-md"
          style={{
            background:
              'radial-gradient(ellipse at 50% 48%, rgba(7, 10, 12, 0.96) 0%, rgba(6, 8, 10, 0.92) 66%, rgba(6, 8, 10, 0) 100%)',
          }}
        />
      </div>

      {/* Card Content safely padded inside the ornate gold filigree borders */}
      <div className="relative z-10 flex flex-col items-center justify-between h-full px-3 sm:px-5 md:px-6 pt-5 sm:pt-7 md:pt-8 pb-4 sm:pb-6 md:pb-7">
        {/* Portrait Window (borderless so it blends into the dark frame interior) */}
        <div
          className="relative w-[82%] flex-1 min-h-0 rounded-md md:rounded-lg overflow-hidden flex items-center justify-center mb-2 sm:mb-3"
          style={{
            background:
              'radial-gradient(ellipse at 50% 40%, rgba(16, 18, 22, 0.78) 0%, rgba(7, 9, 11, 0.94) 74%, rgba(3, 4, 5, 0.98) 100%)',
            boxShadow: 'inset 0 0 22px rgba(0, 0, 0, 0.9)',
          }}
        >
          {member.photoUrl ? (
            <Image
              src={member.photoUrl}
              alt={member.name}
              fill
              sizes="(max-width: 768px) 26vw, 220px"
              className="object-cover object-center"
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-1 text-[#d4ae5e]/60">
              <div className="relative flex items-center justify-center h-6 w-6 sm:h-9 sm:w-9 md:h-11 md:w-11 rounded-full bg-[#0a0c0e]/85">
                <UserRound
                  className="h-3.5 w-3.5 sm:h-4.5 sm:w-4.5 md:h-5.5 md:w-5.5 text-[#dfc07c]/80"
                  aria-hidden="true"
                />
                <Sparkles
                  className="h-2 w-2 sm:h-2.5 sm:w-2.5 md:h-3 md:w-3 text-[#f0d592]/85 absolute -top-0.5 -right-0.5"
                  aria-hidden="true"
                />
              </div>
            </div>
          )}
        </div>

        {/* Golden Member Name Only */}
        <div className="flex flex-col items-center w-full shrink-0">
          <h3 className="font-[family-name:var(--font-medieval)] text-[10px] sm:text-sm md:text-base tracking-[0.04em] md:tracking-[0.06em] text-[#ecc977] text-center leading-tight truncate max-w-full drop-shadow-[0_2px_8px_rgba(0,0,0,0.98)]">
            {member.name}
          </h3>
        </div>
      </div>
    </article>
  );
}
