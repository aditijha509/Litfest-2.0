export type ScrollChapterId = 'alohomora' | 'passage' | 'elysium';

export interface PortalFocalPoint {
  /** Horizontal focal percentage inside the 1920x1080 Alohomora artwork */
  originXPercent: number;
  /** Vertical focal percentage inside the 1920x1080 Alohomora artwork */
  originYPercent: number;
}

/**
 * Exact hollow center of the middle "O" in ALOHOMORA inside
 * /assets/aistudio/Frame_2__1__bb53901e.png (1920x1080):
 * measured center x = 949px (49.43%), y = 524px (48.52%).
 */
export const ALOHOMORA_O_FOCAL: PortalFocalPoint = {
  originXPercent: 49.43,
  originYPercent: 48.52,
};

export interface ScrollStageValues {
  chapter: ScrollChapterId;
  /** Progress clamped to [0, 1] */
  progress: number;
  /** GPU scale applied to the ALOHOMORA portal layer centered on the middle "O" */
  alohomoraScale: number;
  /** Opacity of the ALOHOMORA portal layer */
  alohomoraOpacity: number;
  /** Radial keyhole tunnel darkness opacity [0, 1] during plunge into O */
  keyholeShadowOpacity: number;
  /** Emerald portal flash intensity peaking right at the O-to-castle handoff */
  portalFlashIntensity: number;
  /** Opacity of the gothic castle artwork */
  castleOpacity: number;
  /** Gentle cinematic zoom-out settle on the castle artwork */
  castleScale: number;
  /** Vertical parallax offset in % for castle depth */
  castleOffsetYPercent: number;
  /** Reveal progress [0, 1] for the Literary Club crest */
  crestReveal: number;
  /** Reveal progress [0, 1] for the forged Harry-P style "Elysium" title */
  elysiumReveal: number;
  /** Overall scale for the "Elysium" Harry Potter title emergence */
  elysiumScale: number;
  /** Reveal progress [0, 1] for MedievalSharp literary subtitle & scroll cue */
  subtitleReveal: number;
  /** WebGL mist vortex intensity [0, 1] peaking during the keyhole rush */
  mistVortex: number;
  /** Opacity of the initial "Scroll to unlock" hint */
  scrollHintOpacity: number;
}

export interface PortalFrameLayout {
  mode: 'landscape-cover' | 'portrait-framed';
  widthPx: number;
  heightPx: number;
  /** Maximum scale needed to plunge fully through the hollow core of the O */
  maxZoomScale: number;
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function remap(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
): number {
  if (inMax === inMin) return outMax;
  const t = clamp01((value - inMin) / (inMax - inMin));
  return outMin + (outMax - outMin) * t;
}

export function easeInExpoLike(t: number): number {
  const c = clamp01(t);
  return Math.pow(c, 2.35);
}

export function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

export function easeInOutSine(t: number): number {
  const c = clamp01(t);
  return -(Math.cos(Math.PI * c) - 1) / 2;
}

/**
 * Computes responsive dimensions for the 16:9 ALOHOMORA portal stage so that:
 * - On desktop/landscape, it fills 100% of the viewport edge-to-edge (cover).
 * - On mobile portrait, the full word "ALOHOMORA" (~55.5% of the 1920px image)
 *   remains cleanly visible inside ~92% of the mobile width without clipping,
 *   while keeping transformOrigin locked to the middle "O".
 */
export function computePortalFrameLayout(
  viewportWidth: number,
  viewportHeight: number,
): PortalFrameLayout {
  const safeW = Math.max(320, viewportWidth);
  const safeH = Math.max(480, viewportHeight);
  const imageAspect = 1920 / 1080;
  const viewportAspect = safeW / safeH;

  if (viewportAspect >= 1.05) {
    // Full-bleed cover
    const coverWidth = Math.max(safeW, safeH * imageAspect);
    const coverHeight = coverWidth / imageAspect;
    return {
      mode: 'landscape-cover',
      widthPx: Math.round(coverWidth),
      heightPx: Math.round(coverHeight),
      maxZoomScale: 24,
    };
  }

  // Portrait mobile: ALOHOMORA spans ~56% of image width.
  // Make the artwork ~1.48x viewport width so the word spans ~83% of the screen
  // with generous margins on both left and right edges on 320px-430px phones.
  const framedWidth = Math.round(safeW * 1.48);
  const framedHeight = Math.round(framedWidth / imageAspect);
  return {
    mode: 'portrait-framed',
    widthPx: framedWidth,
    heightPx: framedHeight,
    maxZoomScale: 30,
  };
}

/**
 * Maps raw window scrollY + document/runway metrics into a clean [0, 1] progress,
 * snapping within 2px of the top or bottom bounds so mobile momentum / rubber-band
 * scroll-back always settles cleanly at exact 0 (scale 1) or exact 1.
 */
export function computeNormalizedScrollProgress(
  scrollY: number,
  runwayHeight: number,
  viewportHeight: number,
): number {
  const maxScroll = Math.max(1, runwayHeight - viewportHeight);
  if (scrollY <= 2) return 0;
  if (scrollY >= maxScroll - 2) return 1;
  return clamp01(scrollY / maxScroll);
}

/**
 * Deterministic scroll choreography evaluator mapping normalized scroll [0, 1]
 * to every visual layer's compositor-only transform and opacity values.
 */
export function evaluateScrollChoreography(
  rawProgress: number,
  maxZoomScale = 24,
): ScrollStageValues {
  const progress = clamp01(rawProgress);

  let chapter: ScrollChapterId = 'alohomora';
  if (progress >= 0.66) {
    chapter = 'elysium';
  } else if (progress >= 0.3) {
    chapter = 'passage';
  }

  // Gentle breathing pull from 0 -> 0.12, then dramatic dive into "O" from 0.12 -> 0.58
  const subtlePreZoom = remap(progress, 0, 0.12, 1, 1.08);
  const diveT = clamp01((progress - 0.12) / (0.58 - 0.12));
  const alohomoraScale =
    progress <= 0.12
      ? subtlePreZoom
      : 1.08 + easeInExpoLike(diveT) * (maxZoomScale - 1.08);

  // Alohomora stays sharp through most of the O dive, then dissolves cleanly into the castle
  const alohomoraOpacity = 1 - easeInOutSine(remap(progress, 0.46, 0.61, 0, 1));

  // Radial keyhole shadow tightens during the zoom, then opens as castle emerges
  const keyholeIn = easeInOutSine(remap(progress, 0.18, 0.48, 0, 1));
  const keyholeOut = easeInOutSine(remap(progress, 0.56, 0.72, 0, 1));
  const keyholeShadowOpacity = clamp01(keyholeIn * (1 - keyholeOut));

  // Subtle emerald stormlight flash right at the handoff (peak at 0.56)
  const flashRise = remap(progress, 0.48, 0.56, 0, 1);
  const flashFall = remap(progress, 0.56, 0.68, 1, 0);
  const portalFlashIntensity =
    progress < 0.56 ? easeInOutSine(flashRise) : easeInOutSine(flashFall);

  // Gothic castle enters smoothly as the O dissolves
  const castleEnter = easeOutCubic(remap(progress, 0.5, 0.72, 0, 1));
  const castleOpacity = castleEnter;
  const castleScale = 1.18 - 0.16 * easeOutCubic(remap(progress, 0.5, 0.96, 0, 1));
  const castleOffsetYPercent =
    4 - 4 * easeOutCubic(remap(progress, 0.5, 0.96, 0, 1));

  // Literary Club crest crowns the top sky smoothly
  const crestReveal = easeOutCubic(remap(progress, 0.64, 0.82, 0, 1));

  // Elysium Harry Potter style title emerges dramatically out of the storm mist
  const elysiumReveal = easeOutCubic(remap(progress, 0.68, 0.9, 0, 1));
  const elysiumScale = 0.8 + 0.2 * elysiumReveal;

  // Subtitle and bottom Literary Club whisper appear once Elysium settles
  const subtitleReveal = easeOutCubic(remap(progress, 0.82, 0.96, 0, 1));

  // WebGL vortex peaks while plunging through the O
  const vortexUp = easeInOutSine(remap(progress, 0.16, 0.52, 0, 1));
  const vortexDown = easeInOutSine(remap(progress, 0.54, 0.78, 0, 1));
  const mistVortex = clamp01(vortexUp * (1 - vortexDown));

  // Scroll hint fades out promptly once scrolling begins
  const scrollHintOpacity = 1 - clamp01(progress / 0.09);

  return {
    chapter,
    progress,
    alohomoraScale,
    alohomoraOpacity,
    keyholeShadowOpacity,
    portalFlashIntensity,
    castleOpacity,
    castleScale,
    castleOffsetYPercent,
    crestReveal,
    elysiumReveal,
    elysiumScale,
    subtitleReveal,
    mistVortex,
    scrollHintOpacity,
  };
}

/**
 * Computes per-letter Harry Potter emergence transforms for the 7 letters of "Elysium"
 * so outer letters converge slightly later with dramatic depth parallax.
 */
export function evaluateLetterEmergence(
  elysiumReveal: number,
  letterIndex: number,
  totalLetters: number,
): { opacity: number; translateY: number; scale: number; translateX: number } {
  const centerIndex = (totalLetters - 1) / 2;
  const distFromCenter = Math.abs(letterIndex - centerIndex);
  const signedOffset = letterIndex - centerIndex;

  // Center letters emerge slightly first, outer letters sweep inward
  const delay = distFromCenter * 0.075;
  const localT = easeOutCubic(
    clamp01((elysiumReveal - delay) / Math.max(0.25, 1 - delay * 1.15)),
  );

  return {
    opacity: localT,
    translateY: (1 - localT) * (16 + distFromCenter * 5),
    scale: 0.78 + localT * 0.22,
    translateX: (1 - localT) * signedOffset * 10 || 0,
  };
}

/**
 * Target scroll progress values for chapter jump buttons.
 */
export const CHAPTER_SCROLL_TARGETS: Record<ScrollChapterId, number> = {
  alohomora: 0,
  passage: 0.44,
  elysium: 1,
};

/**
 * Procedural storm lightning envelope [0, 1] driven by elapsed seconds.
 * Produces eerie, sparse double-flicker Harry Potter thunder flashes.
 */
export function evaluateStormLightning(elapsedSeconds: number): number {
  const cycle = 9.5;
  const local = ((elapsedSeconds % cycle) + cycle) % cycle;

  // Primary sharp flash at t = 6.2s, secondary dimmer after-flicker at t = 6.52s
  const pulse1 = Math.exp(-Math.pow((local - 6.2) / 0.085, 2));
  const pulse2 = 0.65 * Math.exp(-Math.pow((local - 6.52) / 0.14, 2));
  return clamp01(pulse1 + pulse2);
}
