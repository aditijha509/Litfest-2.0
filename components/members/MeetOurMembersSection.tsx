'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  CORE_MEMBERS,
  ELYSIUM_MEMBERS,
  MEMBER_TEAMS,
  type MemberTeamId,
} from '@/data/membersData';
import MemberCard from '@/components/members/MemberCard';

interface MeetOurMembersSectionProps {
  sectionRef?: React.RefObject<HTMLElement | null>;
}

/**
 * "Meet Our Members" section rendered over the Quidditch stadium backdrop.
 * Initially displays 4 Core Council cards with a "Tap to See More" toggle that
 * reveals a vertical left-side domain selector and right-side domain members grid.
 */
export default function MeetOurMembersSection({
  sectionRef,
}: MeetOurMembersSectionProps) {
  const [showDomains, setShowDomains] = useState(false);
  const [activeTeam, setActiveTeam] = useState<MemberTeamId>('design');

  const visibleMembers = ELYSIUM_MEMBERS.filter(
    (member) => member.team === activeTeam,
  );

  return (
    <section
      id="meet-our-members"
      ref={sectionRef}
      aria-labelledby="meet-our-members-heading"
      className="relative z-20 flex flex-col items-center justify-center w-full min-h-screen px-3 sm:px-6 lg:px-10 pt-16 sm:pt-20 pb-16 sm:pb-20"
    >
      {/* Top Heading */}
      <header className="relative z-10 text-center mb-6 sm:mb-8">
        <p className="font-[family-name:var(--font-manuscript)] text-[9px] sm:text-xs tracking-[0.34em] uppercase text-[#a7c8c6] mb-1">
          THE ELYSIUM GUILD
        </p>
        <h2
          id="meet-our-members-heading"
          className="font-[family-name:var(--font-medieval)] text-2xl sm:text-4xl lg:text-[2.6rem] tracking-[0.08em] text-[#eef6f5] drop-shadow-[0_4px_18px_rgba(0,0,0,0.92)]"
        >
          Meet Our Members
        </h2>
        <p className="mt-1.5 font-[family-name:var(--font-manuscript)] text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[#d8b878]/85">
          {showDomains ? 'Guild Domains' : 'Core Council'}
        </p>
      </header>

      {/* CORE VIEW: 4 Core Cards + "Tap to See More" */}
      {!showDomains && (
        <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center">
          <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5 md:gap-6 items-stretch">
            {CORE_MEMBERS.map((member, index) => (
              <MemberCard key={member.id} member={member} index={index} />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowDomains(true)}
            className="mt-8 sm:mt-10 inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-transparent border border-[#c9a460]/75 hover:border-[#ecc977] text-[#f5e6c4] hover:text-white font-[family-name:var(--font-medieval)] text-xs sm:text-sm tracking-[0.12em] uppercase transition-all duration-200 shadow-[0_0_20px_rgba(201,164,96,0.18)] hover:shadow-[0_0_26px_rgba(201,164,96,0.34)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a460]"
          >
            <span>Tap to See More</span>
            <ChevronDown className="h-4 w-4 text-[#d8b878]" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* EXPANDED DOMAINS VIEW: Vertical Domain List on Left + Members on Right */}
      {showDomains && (
        <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center">
          {/* Collapse / Back to Core Control */}
          <div className="w-full flex justify-center mb-6 sm:mb-8">
            <button
              type="button"
              onClick={() => setShowDomains(false)}
              className="inline-flex items-center gap-2 min-h-[40px] px-5 py-2 rounded-lg bg-transparent border border-[#c9a460]/65 hover:border-[#ecc977] text-[#e7d4ab] hover:text-white font-[family-name:var(--font-medieval)] text-xs sm:text-sm tracking-[0.1em] uppercase transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a460]"
            >
              <ChevronUp className="h-4 w-4 text-[#d8b878]" aria-hidden="true" />
              <span>Back to Core</span>
            </button>
          </div>

          {/* Left Vertical Domain Selector + Right Members Grid */}
          <div className="w-full grid grid-cols-[108px_1fr] sm:grid-cols-[180px_1fr] md:grid-cols-[220px_1fr] gap-3 sm:gap-6 md:gap-8 items-start">
            {/* Left: Vertical Domain Selector */}
            <div
              role="tablist"
              aria-label="Guild domains"
              aria-orientation="vertical"
              className="sticky top-20 flex flex-col gap-1.5 sm:gap-2 w-full"
            >
              {MEMBER_TEAMS.map((team) => {
                const isActive = activeTeam === team.id;
                return (
                  <button
                    key={team.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTeam(team.id)}
                    className={`w-full text-left min-h-[38px] sm:min-h-[44px] px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-transparent font-[family-name:var(--font-medieval)] text-[10.5px] sm:text-sm tracking-[0.05em] sm:tracking-[0.08em] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a460] ${
                      isActive
                        ? 'text-[#f7e7c6] border border-[#c9a460]/85 shadow-[0_0_14px_rgba(201,164,96,0.22)]'
                        : 'text-[#9fb5b4] border border-transparent hover:text-[#f2e7d2] hover:border-[#c9a460]/30'
                    }`}
                  >
                    {team.label}
                  </button>
                );
              })}
            </div>

            {/* Right: Selected Domain Members (6 visible on desktop in 3x2) */}
            <div
              role="tabpanel"
              aria-label={`${MEMBER_TEAMS.find((t) => t.id === activeTeam)?.label ?? ''} members`}
              className="w-full max-w-[760px] grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-3.5 md:gap-4 items-stretch md:[&>*:nth-child(n+7)]:hidden"
            >
              {visibleMembers.map((member, index) => (
                <MemberCard key={member.id} member={member} index={index} />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
