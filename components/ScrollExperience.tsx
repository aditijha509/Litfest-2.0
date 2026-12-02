'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ChevronDown } from 'lucide-react';
import WebGLAtmosphere, {
  type AtmosphereRuntimeState,
} from '@/components/WebGLAtmosphere';
import AlohomoraPortalCanvas, {
  type AlohomoraPortalHandle,
} from '@/components/AlohomoraPortalCanvas';
import ElysiumTitle from '@/components/ElysiumTitle';
import AboutPlaque, { ABOUT_INK_LINES } from '@/components/AboutPlaque';
import WhoAreWeSection from '@/components/WhoAreWeSection';
import EventsSection from '@/components/events/EventsSection';
import SnitchCursor from '@/components/SnitchCursor';
import TopNavBar from '@/components/TopNavBar';
import { GothicAmbienceEngine } from '@/lib/ambientAudio';
import {
  CASTLE_ARTWORK_SRC,
  CHAPTER_SCROLL_TARGETS,
  CLUB_CREST_SRC,
  EVENTS_STADIUM_SRC,
  clamp01,
  computeNormalizedScrollProgress,
  computePortalFrameLayout,
  easeOutCubic,
  evaluateInkLineReveal,
  evaluateLetterEmergence,
  evaluateScrollChoreography,
  type PortalFrameLayout,
  type ScrollChapterId,
} from '@/lib/scrollChoreography';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollExperience() {
  const searchParams = useSearchParams();
  const autostart = searchParams.get('autostart') === '1';

  const [activeChapter, setActiveChapter] =
    useState<ScrollChapterId>('alohomora');
  const [introComplete, setIntroComplete] = useState<boolean>(autostart);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [isDesktop, setIsDesktop] = useState<boolean>(false);
  const [portalLayout, setPortalLayout] = useState<PortalFrameLayout>(() =>
    computePortalFrameLayout(1440, 900),
  );

  // Refs for GPU compositor-only DOM updates (zero React setState on scroll/60fps loop)
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const desktopEventsWrapRef = useRef<HTMLDivElement | null>(null);
  const isDesktopRef = useRef<boolean>(false);
  const alohomoraPortalRef = useRef<AlohomoraPortalHandle | null>(null);
  const keyholeOverlayRef = useRef<HTMLDivElement | null>(null);
  const portalFlashRef = useRef<HTMLDivElement | null>(null);
  const castleLayerRef = useRef<HTMLDivElement | null>(null);
  const castleImageWrapRef = useRef<HTMLDivElement | null>(null);
  const crestWrapRef = useRef<HTMLDivElement | null>(null);
  const elysiumGroupRef = useRef<HTMLDivElement | null>(null);
  const elysiumLetterRefs = useRef<(SVGGElement | null)[]>([]);
  const subtitleWrapRef = useRef<HTMLDivElement | null>(null);
  const scrollHintRef = useRef<HTMLDivElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const chamberHallRef = useRef<HTMLDivElement | null>(null);
  const plaqueLayerRef = useRef<HTMLDivElement | null>(null);
  const plaqueCardRef = useRef<HTMLDivElement | null>(null);
  const inkLineRefs = useRef<(HTMLElement | null)[]>([]);
  const inkDividerRef = useRef<HTMLDivElement | null>(null);
  const whoLayerRef = useRef<HTMLDivElement | null>(null);
  const whoCardRef = useRef<HTMLDivElement | null>(null);
  const whoTextRef = useRef<HTMLDivElement | null>(null);
  const eventsBgRef = useRef<HTMLDivElement | null>(null);
  const eventsBgWrapRef = useRef<HTMLDivElement | null>(null);
  const eventsLayerRef = useRef<HTMLDivElement | null>(null);

  // Scary intro overlay refs
  const introVeilRef = useRef<HTMLDivElement | null>(null);
  const introWhisperRef = useRef<HTMLParagraphElement | null>(null);
  const introFlashRef = useRef<HTMLDivElement | null>(null);
  const introTimelineRef = useRef<gsap.core.Timeline | null>(null);

  const lenisRef = useRef<Lenis | null>(null);
  const audioRef = useRef<GothicAmbienceEngine | null>(null);
  const maxZoomRef = useRef<number>(24);
  const activeChapterRef = useRef<ScrollChapterId>('alohomora');
  const progressRef = useRef<number>(0);

  // Shared mutable state read directly by the WebGL shader loop
  const atmosphereStateRef = useRef<AtmosphereRuntimeState>({
    progress: 0,
    mistVortex: 0,
    portalFlash: 0,
    introReveal: autostart ? 1 : 0,
    introLightning: 0,
    castlePresence: 0,
    chamberDepth: 0,
    pointerX: 0,
    pointerY: 0,
  });

  // Apply deterministic scroll choreography straight to GPU-accelerated DOM transforms
  const applyScrollProgress = useCallback((rawProgress: number) => {
    const stage = evaluateScrollChoreography(rawProgress, maxZoomRef.current);
    progressRef.current = stage.progress;

    if (stageRef.current) {
      stageRef.current.dataset.progress = stage.progress.toFixed(3);
      stageRef.current.dataset.chapter = stage.chapter;
    }

    // Update WebGL atmosphere uniforms via ref
    atmosphereStateRef.current.progress = stage.progress;
    atmosphereStateRef.current.mistVortex = stage.mistVortex;
    atmosphereStateRef.current.portalFlash = stage.portalFlashIntensity;
    atmosphereStateRef.current.castlePresence = stage.castleOpacity;
    atmosphereStateRef.current.chamberDepth = stage.chamberDepth;

    // Update optional Web Audio wind howl pitch with vortex speed
    audioRef.current?.setWindIntensity(stage.mistVortex);

    // 1. ALOHOMORA portal zoom rendered onto fixed viewport-sized GPU canvas
    alohomoraPortalRef.current?.renderPortal(
      stage.alohomoraScale,
      stage.alohomoraOpacity,
    );

    // 2. Radial keyhole shadow & emerald handoff flash
    if (keyholeOverlayRef.current) {
      keyholeOverlayRef.current.style.opacity = String(
        stage.keyholeShadowOpacity,
      );
    }
    if (portalFlashRef.current) {
      portalFlashRef.current.style.opacity = String(
        stage.portalFlashIntensity * 0.55,
      );
    }

    // 3. Gothic castle artwork emerging through the parting storm, then smoothly zooming into the keep
    if (castleLayerRef.current) {
      castleLayerRef.current.style.opacity = String(stage.castleOpacity);
    }
    if (castleImageWrapRef.current) {
      const safeCastleScale =
        typeof window !== 'undefined' && window.innerWidth < 768
          ? Math.min(stage.castleScale, 2.15)
          : stage.castleScale;
      castleImageWrapRef.current.style.transform = `translate3d(0, ${stage.castleOffsetYPercent}%, 0) scale3d(${safeCastleScale}, ${safeCastleScale}, 1)`;
    }

    // 4. Literary Club crest crowning the castle sky (pure GPU transform/opacity, zero visibility churn)
    if (crestWrapRef.current) {
      const yShift = (1 - stage.crestReveal) * -18 + stage.elysiumOffsetY * 0.5;
      crestWrapRef.current.style.opacity = String(stage.crestReveal);
      crestWrapRef.current.style.transform = `translate3d(0, ${yShift}px, 0) scale3d(${0.92 + stage.crestReveal * 0.08}, ${0.92 + stage.crestReveal * 0.08}, 1)`;
    }

    // 5. Forged Harry-P "Elysium" title letter-by-letter emergence & graceful upward exit
    if (elysiumGroupRef.current) {
      elysiumGroupRef.current.style.opacity = String(stage.elysiumGroupOpacity);
      elysiumGroupRef.current.style.transform = `translate3d(0, ${stage.elysiumOffsetY}px, 0) scale3d(${stage.elysiumScale}, ${stage.elysiumScale}, 1)`;
    }

    const letters = elysiumLetterRefs.current;
    for (let i = 0; i < letters.length; i++) {
      const el = letters[i];
      if (!el) continue;
      const l = evaluateLetterEmergence(stage.elysiumReveal, i, letters.length);
      el.style.opacity = String(l.opacity);
      el.style.transform = `translate3d(${l.translateX}px, ${l.translateY}px, 0) scale3d(${l.scale}, ${l.scale}, 1)`;
    }

    // 6. Literary Club MedievalSharp Elysium subtitle & Enter the Castle button
    if (subtitleWrapRef.current) {
      const subY = (1 - stage.subtitleReveal) * 18;
      subtitleWrapRef.current.style.opacity = String(stage.subtitleReveal);
      subtitleWrapRef.current.style.transform = `translate3d(0, ${subY}px, 0)`;
      subtitleWrapRef.current.style.pointerEvents =
        stage.subtitleReveal > 0.65 ? 'auto' : 'none';
    }

    // 7. ACT IV: Emerald gothic sanctuary backdrop, arched About plaque & magical ink writing
    if (chamberHallRef.current) {
      chamberHallRef.current.style.opacity = String(stage.chamberDepth);
    }
    if (plaqueLayerRef.current) {
      plaqueLayerRef.current.style.opacity = String(stage.plaqueReveal);
      plaqueLayerRef.current.style.pointerEvents =
        stage.plaqueReveal > 0.65 ? 'auto' : 'none';
    }
    if (plaqueCardRef.current) {
      plaqueCardRef.current.style.transform = `translate3d(0, ${stage.plaqueOffsetY}px, 0) scale3d(${stage.plaqueScale}, ${stage.plaqueScale}, 1)`;
    }

    // Scroll-scrubbed magical ink-seep reveal across About heading, quill divider, and copy
    if (inkDividerRef.current) {
      const dividerScale = easeOutCubic(clamp01(stage.inkReveal * 2.4));
      inkDividerRef.current.style.transform = `scaleX(${dividerScale})`;
      inkDividerRef.current.style.opacity = String(dividerScale);
    }

    const inkLines = inkLineRefs.current;
    const totalInkLines = ABOUT_INK_LINES.length;
    for (let i = 0; i < totalInkLines; i++) {
      const el = inkLines[i];
      if (!el) continue;
      const ink = evaluateInkLineReveal(stage.inkReveal, i, totalInkLines);
      el.style.opacity = String(ink.opacity);
      el.style.transform = `translate3d(0, ${ink.translateY}px, 0)`;

      if (ink.progress <= 0.005 || ink.progress >= 0.995) {
        el.style.maskImage = 'none';
        el.style.removeProperty('-webkit-mask-image');
        el.style.filter = 'none';
      } else {
        const midPct = ((ink.maskSolidPct + ink.maskFadePct) * 0.5).toFixed(1);
        const gradient = `linear-gradient(96deg, #000 0%, #000 ${ink.maskSolidPct}%, rgba(0, 0, 0, 0.42) ${midPct}%, transparent ${ink.maskFadePct}%)`;
        el.style.maskImage = gradient;
        el.style.setProperty('-webkit-mask-image', gradient);
        const blurPx = (ink.wetSheen * 1.4).toFixed(2);
        el.style.filter = blurPx === '0.00' ? 'none' : `blur(${blurPx}px)`;
      }
    }

    // 7B. ACT V: "Who Are We?" chapter with headstone video frame, HP heading & Lorem copy
    const lockWhoVisibleOnDesktop = isDesktopRef.current && stage.progress >= 0.81;
    const desktopWhoReveal = lockWhoVisibleOnDesktop ? 1 : stage.whoReveal;
    const desktopWhoOffsetY = lockWhoVisibleOnDesktop ? 0 : stage.whoOffsetY;
    const desktopWhoScale = lockWhoVisibleOnDesktop ? 1 : stage.whoScale;
    const desktopWhoTextReveal = lockWhoVisibleOnDesktop ? 1 : stage.whoTextReveal;

    if (whoLayerRef.current) {
      whoLayerRef.current.style.opacity = String(desktopWhoReveal);
      whoLayerRef.current.style.pointerEvents =
        desktopWhoReveal > 0.5 ? 'auto' : 'none';
    }
    if (whoCardRef.current) {
      whoCardRef.current.style.transform = `translate3d(0, ${desktopWhoOffsetY}px, 0) scale3d(${desktopWhoScale}, ${desktopWhoScale}, 1)`;
    }
    if (whoTextRef.current) {
      whoTextRef.current.style.opacity = String(desktopWhoTextReveal);
      whoTextRef.current.style.transform = `translate3d(0, ${(1 - desktopWhoTextReveal) * 10}px, 0)`;
    }

    // 7C. ACT VI: "Event Info" Blood-Moon Quidditch Stadium Backdrop & Layer
    if (!isDesktopRef.current) {
      if (stageRef.current) {
        stageRef.current.style.opacity = '1';
        stageRef.current.style.pointerEvents = 'auto';
      }
      if (eventsBgRef.current) {
        eventsBgRef.current.style.opacity = String(stage.eventsBgOpacity);
      }
      if (eventsBgWrapRef.current) {
        eventsBgWrapRef.current.style.transform = `scale3d(${stage.eventsBgScale}, ${stage.eventsBgScale}, 1)`;
      }
      if (eventsLayerRef.current) {
        eventsLayerRef.current.style.opacity = String(stage.eventsReveal);
        eventsLayerRef.current.style.transform = `translate3d(0, ${stage.eventsOffsetY}px, 0)`;
        eventsLayerRef.current.style.pointerEvents =
          stage.eventsReveal > 0.5 ? 'auto' : 'none';
      }
    } else if (stageRef.current && desktopEventsWrapRef.current) {
      const vh = window.innerHeight || 900;
      const eventsTop = desktopEventsWrapRef.current.getBoundingClientRect().top;
      const enterProgress = clamp01((vh - eventsTop) / (vh * 0.85));
      const stageFade = 1 - clamp01((enterProgress - 0.1) / 0.7);
      stageRef.current.style.opacity = String(stageFade);
      stageRef.current.style.pointerEvents = stageFade < 0.25 ? 'none' : 'auto';
    }

    // 8. Initial "Scroll to unlock" prompt
    if (scrollHintRef.current) {
      scrollHintRef.current.style.opacity = String(stage.scrollHintOpacity);
    }

    // 9. Hairline vertical progress indicator
    if (progressFillRef.current) {
      progressFillRef.current.style.transform = `scaleY(${Math.max(0.03, stage.progress)})`;
    }

    let resolvedChapter = stage.chapter;
    if (isDesktopRef.current) {
      const vh = window.innerHeight || 900;
      const eventsTop =
        desktopEventsWrapRef.current?.getBoundingClientRect().top ?? Infinity;
      if (eventsTop <= vh * 0.52) {
        resolvedChapter = 'events';
      } else if (resolvedChapter === 'events') {
        resolvedChapter = 'who';
      }
    }

    if (activeChapterRef.current !== resolvedChapter) {
      activeChapterRef.current = resolvedChapter;
      setActiveChapter(resolvedChapter);
    }
  }, []);

  // Scary Harry Potter-style opening intro timeline
  const playScaryIntro = useCallback(
    (skipImmediately = false) => {
      if (introTimelineRef.current) {
        introTimelineRef.current.kill();
        introTimelineRef.current = null;
      }

      const veil = introVeilRef.current;
      const whisper = introWhisperRef.current;
      const flash = introFlashRef.current;
      const stage = stageRef.current;

      if (skipImmediately || !veil || !whisper || !flash) {
        if (veil) {
          gsap.set(veil, { opacity: 0, visibility: 'hidden' });
        }
        if (whisper) {
          gsap.set(whisper, { opacity: 0 });
        }
        if (flash) {
          gsap.set(flash, { opacity: 0 });
        }
        if (stage) {
          gsap.set(stage, { x: 0, y: 0 });
        }
        atmosphereStateRef.current.introReveal = 1;
        atmosphereStateRef.current.introLightning = 0;
        setIntroComplete(true);
        return;
      }

      setIntroComplete(false);
      atmosphereStateRef.current.introReveal = 0;
      atmosphereStateRef.current.introLightning = 0;

      gsap.set(veil, { opacity: 1, visibility: 'visible' });
      gsap.set(whisper, { opacity: 0, y: 10, scale: 0.96 });
      gsap.set(flash, { opacity: 0 });

      const proxy = { reveal: 0, lightning: 0 };

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(veil, { visibility: 'hidden' });
          atmosphereStateRef.current.introReveal = 1;
          atmosphereStateRef.current.introLightning = 0;
          setIntroComplete(true);
        },
      });

      // Eerie whisper rises in pitch darkness
      tl.to(whisper, {
        opacity: 0.88,
        y: 0,
        scale: 1,
        duration: 0.65,
        ease: 'power2.out',
      })
        // First cold emerald lightning crack silhouettes the tapestry
        .to(
          proxy,
          {
            lightning: 0.95,
            duration: 0.08,
            ease: 'power4.in',
            onStart: () => {
              audioRef.current?.triggerThunder(0.95);
            },
            onUpdate: () => {
              atmosphereStateRef.current.introLightning = proxy.lightning;
            },
          },
          0.58,
        )
        .to(flash, { opacity: 0.42, duration: 0.06, ease: 'power4.in' }, 0.58)
        .to(
          stage,
          { x: -3, y: 2, duration: 0.05, ease: 'none' },
          0.6,
        )
        .to(
          stage,
          { x: 2, y: -2, duration: 0.05, ease: 'none' },
          0.65,
        )
        .to(stage, { x: 0, y: 0, duration: 0.08, ease: 'power2.out' }, 0.7)
        .to(flash, { opacity: 0, duration: 0.24, ease: 'power2.out' }, 0.65)
        .to(
          proxy,
          {
            lightning: 0.12,
            duration: 0.24,
            onUpdate: () => {
              atmosphereStateRef.current.introLightning = proxy.lightning;
            },
          },
          0.66,
        )
        // Second eerie after-flash + dark veil parting to reveal ALOHOMORA
        .to(
          proxy,
          {
            lightning: 0.85,
            duration: 0.07,
            onUpdate: () => {
              atmosphereStateRef.current.introLightning = proxy.lightning;
            },
          },
          1.0,
        )
        .to(flash, { opacity: 0.3, duration: 0.07 }, 1.0)
        .to(flash, { opacity: 0, duration: 0.4, ease: 'power2.out' }, 1.08)
        .to(
          whisper,
          { opacity: 0, y: -8, duration: 0.55, ease: 'power2.in' },
          1.05,
        )
        .to(
          veil,
          { opacity: 0, duration: 1.25, ease: 'power2.inOut' },
          1.02,
        )
        .to(
          proxy,
          {
            reveal: 1,
            lightning: 0,
            duration: 1.35,
            ease: 'power2.out',
            onUpdate: () => {
              atmosphereStateRef.current.introReveal = proxy.reveal;
              atmosphereStateRef.current.introLightning = proxy.lightning;
            },
          },
          1.02,
        );

      if (window.innerWidth < 768) {
        tl.timeScale(0.72);
      }
      introTimelineRef.current = tl;
    },
    [],
  );

  const syncScrollFromViewport = useCallback(() => {
    const runway = runwayRef.current;
    if (!runway) return;
    const viewportH = window.visualViewport?.height ?? window.innerHeight;
    const p = computeNormalizedScrollProgress(
      window.scrollY,
      runway.offsetHeight,
      viewportH,
    );
    applyScrollProgress(p);
  }, [applyScrollProgress]);

  // Measure viewport & update responsive portal layout ONLY on real width/orientation changes
  // (ignores minor 40-120px mobile browser address-bar height shifts that cause scroll lag/jumps)
  useEffect(() => {
    let lastW = 0;
    let lastH = 0;

    const updateLayout = (force = false) => {
      const vw = Math.round(window.visualViewport?.width ?? window.innerWidth);
      const vh = Math.round(window.visualViewport?.height ?? window.innerHeight);
      const widthChanged = Math.abs(vw - lastW) > 2;
      const majorHeightChanged = Math.abs(vh - lastH) > 160;

      if (!force && !widthChanged && !majorHeightChanged) {
        return;
      }

      lastW = vw;
      lastH = vh;
      const desktop = vw >= 768;
      isDesktopRef.current = desktop;
      setIsDesktop((prev) => (prev === desktop ? prev : desktop));
      const next = computePortalFrameLayout(vw, vh);
      maxZoomRef.current = next.maxZoomScale;
      setPortalLayout((prev) =>
        prev.widthPx === next.widthPx &&
        prev.heightPx === next.heightPx &&
        prev.mode === next.mode &&
        prev.imageSrc === next.imageSrc &&
        prev.needsVerticalFeather === next.needsVerticalFeather
          ? prev
          : next,
      );
      ScrollTrigger.refresh();
      syncScrollFromViewport();
    };

    updateLayout(true);
    const onResize = () => updateLayout(false);
    const onOrientation = () => updateLayout(true);
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('orientationchange', onOrientation, {
      passive: true,
    });
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onOrientation);
    };
  }, [syncScrollFromViewport]);

  // Subtle pointer parallax for WebGL mist depth (desktop fine pointers only)
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
      atmosphereStateRef.current.pointerX = nx;
      atmosphereStateRef.current.pointerY = ny;
    };
    window.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  // Main Lenis + GSAP ScrollTrigger single-pass 60fps locked scroll pipeline
  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const lenis = new Lenis({
      autoRaf: false,
      lerp: prefersReducedMotion ? 1 : 0.09,
      duration: prefersReducedMotion ? 0.05 : 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReducedMotion,
      wheelMultiplier: 0.95,
      touchMultiplier: window.innerWidth < 768 ? 0.9 : 1.2,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    // Coalesce all scroll events into a single per-frame GPU update inside gsap.ticker
    let scrollDirty = true;
    let lastAppliedScrollY = -1;

    const markScrollDirty = () => {
      scrollDirty = true;
      if (
        window.scrollY > 24 &&
        introTimelineRef.current &&
        introTimelineRef.current.isActive()
      ) {
        introTimelineRef.current.progress(1);
      }
    };

    const flushScrollFrame = (force = false) => {
      const runway = runwayRef.current;
      if (!runway) return;
      const currentY = window.scrollY;
      if (!force && !scrollDirty && Math.abs(currentY - lastAppliedScrollY) < 0.25) {
        return;
      }
      scrollDirty = false;
      lastAppliedScrollY = currentY;
      const viewportH = window.innerHeight;
      const p = computeNormalizedScrollProgress(
        currentY,
        runway.offsetHeight,
        viewportH,
      );
      applyScrollProgress(p);
    };

    const onLenisScroll = () => {
      ScrollTrigger.update();
      markScrollDirty();
    };
    lenis.on('scroll', onLenisScroll);

    window.addEventListener('scroll', markScrollDirty, { passive: true });

    // Single master 60fps GSAP ticker driving both Lenis RAF and choreography updates
    const tickMaster = (time: number) => {
      lenis.raf(time * 1000);
      flushScrollFrame(false);
    };
    gsap.ticker.add(tickMaster);
    gsap.ticker.lagSmoothing(0);

    const trigger = ScrollTrigger.create({
      trigger: runwayRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: markScrollDirty,
    });

    // Set initial frame state deterministically
    flushScrollFrame(true);

    // Run scary Harry Potter intro (or skip if ?autostart=1 or reduced motion)
    playScaryIntro(autostart || prefersReducedMotion);

    const handleVisibility = () => {
      if (!document.hidden) {
        ScrollTrigger.refresh();
        flushScrollFrame(true);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('scroll', markScrollDirty);
      trigger.kill();
      gsap.ticker.remove(tickMaster);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
      if (introTimelineRef.current) {
        introTimelineRef.current.kill();
        introTimelineRef.current = null;
      }
      audioRef.current?.dispose();
      audioRef.current = null;
    };
  }, [autostart, applyScrollProgress, playScaryIntro]);

  const handleToggleSound = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new GothicAmbienceEngine();
    }
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        audioRef.current?.start();
        audioRef.current?.triggerThunder(0.65);
      } else {
        audioRef.current?.stop();
      }
      return next;
    });
  }, []);

  const handleJumpToChapter = useCallback(
    (chapter: ScrollChapterId) => {
      if (
        chapter === 'events' &&
        isDesktopRef.current &&
        desktopEventsWrapRef.current
      ) {
        const targetEl = eventsLayerRef.current ?? desktopEventsWrapRef.current;
        const targetY = Math.max(
          0,
          Math.round(targetEl.getBoundingClientRect().top + window.scrollY),
        );
        if (lenisRef.current) {
          lenisRef.current.scrollTo(targetY, { duration: 1.2 });
        } else {
          window.scrollTo({ top: targetY, behavior: 'smooth' });
        }
        return;
      }

      const runway = runwayRef.current;
      if (!runway) return;
      const viewportH = window.visualViewport?.height ?? window.innerHeight;
      const maxScroll = Math.max(0, runway.offsetHeight - viewportH);
      const targetY = Math.round(maxScroll * CHAPTER_SCROLL_TARGETS[chapter]);

      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetY, {
          duration: 1.2,
          onComplete: () => {
            applyScrollProgress(CHAPTER_SCROLL_TARGETS[chapter]);
          },
        });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    },
    [applyScrollProgress],
  );

  const handleReplayIntro = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
    applyScrollProgress(0);
    playScaryIntro(false);
  }, [applyScrollProgress, playScaryIntro]);

  const handleLightningStrike = useCallback((intensity: number) => {
    audioRef.current?.triggerThunder(intensity);
  }, []);

  const handleRegisterInkLine = useCallback(
    (index: number, el: HTMLElement | null) => {
      inkLineRefs.current[index] = el;
    },
    [],
  );

  const handleRegisterLetter = useCallback(
    (index: number, el: SVGGElement | null) => {
      elysiumLetterRefs.current[index] = el;
    },
    [],
  );

  const handleScrollModalChange = useCallback((isOpenOrAnimating: boolean) => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (isOpenOrAnimating) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, []);

  const handleBackToElysium = useCallback(() => {
    handleJumpToChapter('elysium');
  }, [handleJumpToChapter]);

  return (
    <div className="relative bg-[#040d0e] text-[#e2eceb]">
      <SnitchCursor active={introComplete} />
      <TopNavBar
        activeChapter={activeChapter}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onReplayIntro={handleReplayIntro}
        onJumpToChapter={handleJumpToChapter}
      />

      {/* Scroll runway driving GSAP ScrollTrigger pinned 6-act choreography */}
      <main
        ref={runwayRef}
        className="relative h-[900svh] md:h-[760svh] w-full"
        data-testid="scroll-runway"
      >
        {/* Fixed viewport stage locked via inset-0 (avoids mobile dvh URL-bar vertical shifts) */}
        <div
          ref={stageRef}
          data-chapter={activeChapter}
          data-intro-done={introComplete ? 'true' : 'false'}
          data-progress="0.000"
          className="fixed inset-0 w-full overflow-hidden bg-[#040d0e] touch-pan-y"
        >
          {/* LAYER 1: Dark Gothic Castle (emerges after plunging through the O) */}
          <div
            ref={castleLayerRef}
            className="pointer-events-none absolute inset-0 z-10 overflow-hidden bg-[#061517] opacity-0"
          >
            <div
              ref={castleImageWrapRef}
              className="relative h-full w-full will-change-transform"
              style={{ transformOrigin: '50% 42%' }}
            >
              <Image
                src={CASTLE_ARTWORK_SRC}
                alt="Brooding gothic castle silhouetted against stormy emerald clouds"
                fill
                priority
                sizes="100vw"
                referrerPolicy="no-referrer"
                className="object-cover object-[50%_26%]"
              />
            </div>

            {/* Subtle top & bottom emerald atmospheric scrims for legibility */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(7, 22, 24, 0.72) 0%, rgba(7, 22, 24, 0.14) 24%, rgba(5, 16, 17, 0.18) 62%, rgba(4, 13, 14, 0.94) 100%)',
              }}
            />
          </div>

          {/* LAYER 2: GPU-safe Viewport Canvas ALOHOMORA Portal zooming precisely into the middle "O" */}
          <AlohomoraPortalCanvas
            ref={alohomoraPortalRef}
            layout={portalLayout}
          />

          {/* LAYER 3: Keyhole tunnel shadow & subtle emerald storm flash at O -> Castle transition */}
          <div
            ref={keyholeOverlayRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-18 opacity-0 will-change-opacity"
            style={{
              background:
                'radial-gradient(circle at 50% 49%, rgba(8, 28, 30, 0) 14%, rgba(3, 10, 11, 0.86) 54%, rgba(2, 7, 8, 0.99) 88%)',
            }}
          />
          <div
            ref={portalFlashRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-19 opacity-0 will-change-opacity"
            style={{
              background:
                'radial-gradient(circle at 50% 49%, rgba(132, 206, 202, 0.42) 0%, rgba(28, 76, 76, 0.22) 45%, rgba(4, 13, 14, 0) 80%)',
            }}
          />

          {/* LAYER 4: 60fps Three.js WebGL Volumetric Storm Fog, Lightning & Silver Ash */}
          <WebGLAtmosphere
            stateRef={atmosphereStateRef}
            onLightningStrike={handleLightningStrike}
          />

          {/* LAYER 5: Forged Harry Potter "Elysium" Title */}
          <div className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center gap-5 sm:gap-7 pt-16 pb-8 sm:pt-20 sm:pb-10 px-4 sm:px-8">
            {/* Center forged metallic Harry P style "Elysium" wordmark */}
            <div
              ref={elysiumGroupRef}
              className="w-full flex flex-col items-center justify-center gap-3 sm:gap-4 opacity-0 will-change-transform"
            >
              <p className="font-[family-name:var(--font-medieval)] text-sm sm:text-base tracking-[0.16em] text-[#a7c8c6] text-center">
                Literary Club presents
              </p>
              <ElysiumTitle onRegisterLetter={handleRegisterLetter} />
            </div>

            {/* Bottom chapter inscription */}
            <div
              ref={subtitleWrapRef}
              className="mt-6 sm:mt-0 flex flex-col items-center text-center max-w-xl opacity-0 pointer-events-none will-change-transform"
            >
              <p className="text-base sm:text-xl italic text-[#dceae9] text-balance leading-relaxed">
                Where ancient ink awakens in the storm, and every chapter unlocks a hidden realm.
              </p>
            </div>
          </div>

          {/* LAYER 5B: ACT IV — Nocturnal Emerald Castle Sanctuary Atmospheric Scrim */}
          <div
            ref={chamberHallRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-14 overflow-hidden opacity-0 will-change-opacity"
          >
            <Image
              src="/assets/about-chamber-bg.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center scale-105 blur-[1.5px] brightness-[0.46] contrast-[1.08]"
            />
            {/* Deep nocturnal vignette focusing all moonlight onto the emerald About plaque */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 48%, rgba(4, 16, 16, 0.35) 0%, rgba(2, 8, 9, 0.88) 100%)',
              }}
            />
          </div>

          {/* LAYER 5C: ACT IV — Emerald Gothic About Plaque with Magical Ink Text */}
          <div
            ref={plaqueLayerRef}
            className="absolute inset-0 z-32 flex items-center justify-center px-3 sm:px-6 pt-16 pb-6 opacity-0 pointer-events-none will-change-opacity"
          >
            <div
              ref={plaqueCardRef}
              className="w-full flex justify-center will-change-transform"
            >
              <AboutPlaque
                onBackToElysium={handleBackToElysium}
                onRegisterInkLine={handleRegisterInkLine}
                inkDividerRef={inkDividerRef}
              />
            </div>
          </div>

          {/* LAYER 5D: ACT V — Who Are We? (Top Headstone Video Frame + HP Font Heading + Lorem Copy) */}
          <WhoAreWeSection
            containerRef={whoLayerRef}
            cardRef={whoCardRef}
            textRef={whoTextRef}
          />

          {/* LAYER 5E & 5F (Mobile Only): Fixed-stage Quidditch Stadium + Event Scrolls */}
          {!isDesktop && (
            <>
              <div
                ref={eventsBgRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-15 overflow-hidden opacity-0 will-change-opacity"
              >
                <div
                  ref={eventsBgWrapRef}
                  className="relative h-full w-full will-change-transform"
                >
                  <Image
                    src={EVENTS_STADIUM_SRC}
                    alt="Blood moon rising over the Hogwarts Quidditch Stadium"
                    fill
                    sizes="100vw"
                    className="object-cover object-center blur-none brightness-[0.82] contrast-[1.06]"
                  />
                </div>
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 42%, rgba(18, 4, 4, 0.14) 0%, rgba(6, 3, 4, 0.56) 68%, rgba(3, 3, 4, 0.86) 100%)',
                  }}
                />
              </div>

              <EventsSection
                sectionRef={eventsLayerRef}
                onScrollModalChange={handleScrollModalChange}
              />
            </>
          )}

          {/* Initial Scroll Prompt at bottom of Stage 1 (Alohomora) */}
          <div
            ref={scrollHintRef}
            className="pointer-events-none absolute inset-x-0 bottom-7 sm:bottom-9 z-30 flex flex-col items-center gap-2 text-center px-4"
          >
            <p className="font-[family-name:var(--font-medieval)] text-sm sm:text-base tracking-[0.14em] text-[#cfe4e3] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
              Scroll to unlock the seal
            </p>
            <ChevronDown
              className="h-4 w-4 text-[#96c0be] animate-scroll-breath"
              aria-hidden="true"
            />
          </div>

          {/* Quiet Right-Edge Hairline Scroll Progress Track (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3"
          >
            <div className="h-28 w-px bg-[#6e9896]/25 overflow-hidden relative">
              <div
                ref={progressFillRef}
                className="w-full h-full bg-[#a8d5d2] origin-top scale-y-[0.03] will-change-transform"
              />
            </div>
          </div>

          {/* LAYER 6: Scary Harry Potter Intro Storm Curtain (lets WebGL storm clouds glow eerily through) */}
          <div
            ref={introVeilRef}
            aria-hidden={introComplete}
            className="pointer-events-none absolute inset-0 z-35 flex items-center justify-center px-6"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(4, 15, 16, 0.86) 0%, rgba(2, 7, 8, 0.97) 74%)',
              opacity: autostart ? 0 : 1,
              visibility: autostart ? 'hidden' : 'visible',
            }}
          >
            <p
              ref={introWhisperRef}
              className="font-[family-name:var(--font-medieval)] text-2xl sm:text-3xl md:text-4xl tracking-[0.2em] text-[#c2dedc] text-center drop-shadow-[0_0_28px_rgba(92,172,168,0.52)]"
              style={{ opacity: 0 }}
            >
              Alohomora...
            </p>
          </div>

          {/* Forked Lightning Flash Overlay during Scary Intro */}
          <div
            ref={introFlashRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-36 overflow-hidden"
            style={{
              opacity: 0,
              background:
                'radial-gradient(ellipse at 52% 16%, rgba(214, 248, 246, 0.78) 0%, rgba(68, 148, 144, 0.28) 46%, rgba(4, 13, 14, 0) 84%)',
            }}
          >
            <svg
              viewBox="0 0 1200 700"
              className="w-full h-full opacity-55"
              preserveAspectRatio="xMidYMin slice"
            >
              <path
                d="M 640 0 L 615 110 L 650 132 L 598 258 L 626 276 L 570 430"
                fill="none"
                stroke="#e8ffff"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 615 110 L 560 175 L 578 190 L 542 252"
                fill="none"
                stroke="#b7ece9"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </main>

      {/* DESKTOP SCROLLABLE EVENTS PAGE: Smooth red-black clouds & feathered fade after Who Are We? */}
      {isDesktop && (
        <div
          ref={desktopEventsWrapRef}
          className="relative z-20 w-full -mt-[92vh]"
        >
          {/* Red-Black Rolling Clouds Seam (overflow-visible + radial blur so there is zero harsh horizontal edge) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-[16vh] inset-x-0 z-20 h-[44vh] overflow-x-clip"
          >
            <div
              className="absolute -left-[12%] top-0 h-full w-[124%] opacity-90 animate-cloud-drift-slow"
              style={{
                background:
                  'radial-gradient(ellipse 30% 42% at 18% 52%, rgba(44, 6, 8, 0.78) 0%, transparent 70%), radial-gradient(ellipse 34% 46% at 48% 48%, rgba(16, 4, 6, 0.88) 0%, transparent 72%), radial-gradient(ellipse 32% 44% at 80% 54%, rgba(56, 10, 12, 0.74) 0%, transparent 70%)',
                filter: 'blur(36px)',
              }}
            />
            <div
              className="absolute -left-[12%] top-[6%] h-full w-[124%] opacity-85 animate-cloud-drift-reverse"
              style={{
                background:
                  'radial-gradient(ellipse 34% 44% at 28% 58%, rgba(14, 4, 5, 0.9) 0%, transparent 72%), radial-gradient(ellipse 38% 46% at 64% 52%, rgba(68, 10, 14, 0.62) 0%, transparent 74%), radial-gradient(ellipse 28% 40% at 90% 56%, rgba(18, 4, 6, 0.84) 0%, transparent 70%)',
                filter: 'blur(42px)',
              }}
            />
          </div>

          {/* Feathered Stadium + Scrollable Events Content (top 24% smoothly fades from transparent -> opaque) */}
          <div
            className="relative w-full"
            style={{
              maskImage:
                'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.35) 9%, rgba(0,0,0,0.85) 18%, #000 28%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.35) 9%, rgba(0,0,0,0.85) 18%, #000 28%)',
            }}
          >
            {/* Sticky 0%-Blur Blood-Moon Stadium Backdrop */}
            <div className="sticky top-0 h-screen w-full overflow-hidden pointer-events-none">
              <Image
                src={EVENTS_STADIUM_SRC}
                alt="Blood moon rising over the Hogwarts Quidditch Stadium"
                fill
                sizes="100vw"
                className="object-cover object-center blur-none brightness-[0.82] contrast-[1.06]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 42%, rgba(18, 4, 4, 0.14) 0%, rgba(6, 3, 4, 0.56) 68%, rgba(3, 3, 4, 0.88) 100%)',
                }}
              />
            </div>

            {/* Scrollable Interactive Scrolls Archive */}
            <div className="relative z-10 -mt-[100vh]">
              <EventsSection
                sectionRef={eventsLayerRef}
                onScrollModalChange={handleScrollModalChange}
                flowMode
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
