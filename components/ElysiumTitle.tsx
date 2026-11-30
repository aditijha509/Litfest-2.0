'use client';

import React from 'react';

interface ElysiumTitleProps {
  letterRefs: React.MutableRefObject<(SVGGElement | null)[]>;
}

/**
 * Hand-sculpted weathered silver-steel Harry Potter ("Harry P") style vector wordmark
 * for "Elysium", calibrated to the tall slender gothic proportions and chiseled
 * moonlight steel finish of the Literary Club castle mockup.
 *
 * Each glyph is an individually transformable SVG <g> layer so GSAP / scroll
 * choreography animates 3D emergence strictly on GPU compositor properties.
 */
const ELYSIUM_GLYPHS: {
  id: string;
  char: string;
  originX: number;
  originY: number;
  paths: string[];
  bevelHighlights: string[];
}[] = [
  {
    id: 'E',
    char: 'E',
    originX: 112,
    originY: 165,
    paths: [
      // Slender tall Harry-P capital E with razor-sharp triangular spurs
      'M 42 44 L 186 40 L 170 64 L 154 56 L 100 58 L 98 148 L 150 145 L 164 134 L 154 168 L 142 160 L 97 162 L 98 256 L 158 252 L 190 238 L 176 276 L 48 274 L 34 256 L 62 260 L 72 246 L 73 72 L 60 56 L 34 68 Z',
    ],
    bevelHighlights: [
      'M 46 47 L 180 43 M 76 70 L 76 248 M 98 154 L 148 152 M 54 270 L 174 272',
    ],
  },
  {
    id: 'l',
    char: 'l',
    originX: 222,
    originY: 158,
    paths: [
      // Slender towering gothic l with pointed top crown and crisp tapered foot (clear of y tail)
      'M 224 38 L 240 58 L 234 236 L 254 268 L 228 254 L 210 238 L 211 70 L 196 58 Z',
    ],
    bevelHighlights: ['M 224 44 L 222 238'],
  },
  {
    id: 'y',
    char: 'y',
    originX: 320,
    originY: 192,
    paths: [
      // Slender angular gothic y with iconic razor scythe tail sweeping cleanly under l
      'M 264 118 L 296 114 L 293 128 L 325 206 L 358 124 L 348 114 L 382 118 L 370 132 L 322 254 C 308 286 276 294 244 278 L 230 266 L 258 270 C 280 272 296 260 306 238 L 270 134 Z',
    ],
    bevelHighlights: ['M 274 124 L 318 228 M 368 126 L 316 254'],
  },
  {
    id: 's',
    char: 's',
    originX: 438,
    originY: 192,
    paths: [
      // Sharp lightning-bolt angled gothic s
      'M 474 124 L 462 146 L 442 130 L 418 144 L 420 162 L 478 212 L 476 244 L 434 270 L 394 244 L 406 224 L 428 246 L 454 234 L 452 216 L 396 168 L 400 134 L 442 112 Z',
    ],
    bevelHighlights: ['M 442 118 L 406 140 L 468 214 L 434 264'],
  },
  {
    id: 'i',
    char: 'i',
    originX: 525,
    originY: 185,
    paths: [
      // Faceted diamond jewel dot
      'M 526 64 L 544 84 L 526 106 L 508 84 Z',
      // Slender tapered stone-steel shaft
      'M 508 122 L 540 116 L 536 248 L 548 262 L 502 264 L 514 246 L 514 138 Z',
    ],
    bevelHighlights: ['M 526 68 L 540 84 M 524 124 L 524 254'],
  },
  {
    id: 'u',
    char: 'u',
    originX: 625,
    originY: 192,
    paths: [
      // Tall slender gothic u with sharp inner notch
      'M 568 122 L 600 118 L 596 136 L 597 224 L 622 242 L 648 218 L 648 136 L 638 122 L 674 118 L 670 136 L 671 248 L 684 262 L 648 264 L 648 240 L 616 266 L 576 240 L 575 138 Z',
    ],
    bevelHighlights: ['M 584 128 L 584 236 M 660 128 L 660 252'],
  },
  {
    id: 'm',
    char: 'm',
    originX: 790,
    originY: 192,
    paths: [
      // Tall narrow-arched double-vaulted gothic m with razor serifs
      'M 698 122 L 730 116 L 730 142 L 762 114 L 796 142 L 828 114 L 860 144 L 860 248 L 874 260 L 832 264 L 838 246 L 837 154 L 820 140 L 800 158 L 800 246 L 812 260 L 772 262 L 778 246 L 777 154 L 758 140 L 734 160 L 734 246 L 746 260 L 700 262 L 712 246 L 712 138 Z',
    ],
    bevelHighlights: [
      'M 720 126 L 720 250 M 788 148 L 788 250 M 848 148 L 848 250',
    ],
  },
];

export default function ElysiumTitle({ letterRefs }: ElysiumTitleProps) {
  return (
    <div className="relative w-full max-w-[min(820px,92vw)] select-none">
      {/* Accessible semantic heading for screen readers & snapshots */}
      <h1 className="sr-only">Elysium — Literary Club</h1>

      <svg
        viewBox="0 0 912 325"
        className="w-full h-auto overflow-visible drop-shadow-[0_18px_38px_rgba(0,0,0,0.94)]"
        role="img"
        aria-label="Elysium"
      >
        <defs>
          {/* Weathered moonlight-forged steel gradient matching Frame_1 */}
          <linearGradient id="elysium-steel" x1="8%" y1="0%" x2="24%" y2="100%">
            <stop offset="0%" stopColor="#d7e7e9" />
            <stop offset="22%" stopColor="#8fa7aa" />
            <stop offset="48%" stopColor="#52696d" />
            <stop offset="68%" stopColor="#9ab3b6" />
            <stop offset="86%" stopColor="#3c5256" />
            <stop offset="100%" stopColor="#1e2e31" />
          </linearGradient>

          {/* Crisp cold moonlight bevel rim */}
          <linearGradient id="elysium-rim" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e8f5f6" stopOpacity="0.88" />
            <stop offset="48%" stopColor="#87a6a9" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#0f1c1e" stopOpacity="0.92" />
          </linearGradient>

          {/* Weathered carved stone-steel micro texture */}
          <filter
            id="elysium-bevel"
            x="-8%"
            y="-12%"
            width="116%"
            height="128%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.06 0.11"
              numOctaves="3"
              seed="11"
              result="noise"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.78
                      0 0 0 0 0.90
                      0 0 0 0 0.92
                      0 0 0 0.26 0"
              in="noise"
              result="tintedNoise"
            />
            <feComposite
              in="tintedNoise"
              in2="SourceAlpha"
              operator="in"
              result="clippedNoise"
            />
            <feBlend
              in="SourceGraphic"
              in2="clippedNoise"
              mode="overlay"
              result="textured"
            />
            <feDropShadow
              dx="0"
              dy="7"
              stdDeviation="4"
              floodColor="#010607"
              floodOpacity="0.94"
            />
          </filter>

          {/* Animated moonlight specular glint across the forged steel */}
          <linearGradient
            id="elysium-sheen-grad"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="50%" stopColor="#e9fbfc" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          <clipPath id="elysium-word-clip">
            {ELYSIUM_GLYPHS.flatMap((g) =>
              g.paths.map((d, idx) => <path key={`${g.id}-${idx}`} d={d} />),
            )}
          </clipPath>
        </defs>

        <g filter="url(#elysium-bevel)">
          {ELYSIUM_GLYPHS.map((glyph, index) => (
            <g
              key={glyph.id}
              ref={(el) => {
                letterRefs.current[index] = el;
              }}
              style={{
                transformOrigin: `${glyph.originX}px ${glyph.originY}px`,
                willChange: 'transform, opacity',
              }}
            >
              {/* Deep forged dark-iron 3D extrusion */}
              {glyph.paths.map((d, pIdx) => (
                <path
                  key={`depth-${glyph.id}-${pIdx}`}
                  d={d}
                  transform="translate(3, 5)"
                  fill="#091315"
                  stroke="#04090a"
                  strokeWidth="2.4"
                  strokeLinejoin="miter"
                />
              ))}

              {/* Main weathered forged-steel face */}
              {glyph.paths.map((d, pIdx) => (
                <path
                  key={`face-${glyph.id}-${pIdx}`}
                  d={d}
                  fill="url(#elysium-steel)"
                  stroke="url(#elysium-rim)"
                  strokeWidth="1.9"
                  strokeLinejoin="miter"
                />
              ))}

              {/* Chiseled center ridge specular lines */}
              {glyph.bevelHighlights.map((d, hIdx) => (
                <path
                  key={`bevel-${glyph.id}-${hIdx}`}
                  d={d}
                  fill="none"
                  stroke="rgba(226, 245, 247, 0.36)"
                  strokeWidth="1.4"
                  strokeLinecap="square"
                />
              ))}
            </g>
          ))}
        </g>

        {/* Sweeping specular moonlight glint */}
        <g clipPath="url(#elysium-word-clip)" className="pointer-events-none">
          <rect
            x="0"
            y="20"
            width="210"
            height="300"
            fill="url(#elysium-sheen-grad)"
            className="animate-silver-sheen"
          />
        </g>
      </svg>
    </div>
  );
}
