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
import ElysiumTitle from '@/components/ElysiumTitle';
import TopNavBar from '@/components/TopNavBar';
import { GothicAmbienceEngine } from '@/lib/ambientAudio';
import {
  ALOHOMORA_O_FOCAL,
  CHAPTER_SCROLL_TARGETS,
  computeNormalizedScrollProgress,
  computePortalFrameLayout,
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
  const [portalLayout, setPortalLayout] = useState<PortalFrameLayout>(() =>
    computePortalFrameLayout(1440, 900),
  );

  // Refs for GPU compositor-only DOM updates (zero React setState on scroll/60fps loop)
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const alohomoraContainerRef = useRef<HTMLDivElement | null>(null);
  const alohomoraScaleRef = useRef<HTMLDivElement | null>(null);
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

    // Update optional Web Audio wind howl pitch with vortex speed
    audioRef.current?.setWindIntensity(stage.mistVortex);

    // 1. ALOHOMORA portal zoom centered on the middle "O"
    if (alohomoraContainerRef.current) {
      alohomoraContainerRef.current.style.opacity = String(
        stage.alohomoraOpacity,
      );
      alohomoraContainerRef.current.style.visibility =
        stage.alohomoraOpacity <= 0.005 ? 'hidden' : 'visible';
    }
    if (alohomoraScaleRef.current) {
      alohomoraScaleRef.current.style.transform = `scale3d(${stage.alohomoraScale}, ${stage.alohomoraScale}, 1)`;
    }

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

    // 3. Gothic castle artwork emerging through the parting storm
    if (castleLayerRef.current) {
      castleLayerRef.current.style.opacity = String(stage.castleOpacity);
      castleLayerRef.current.style.visibility =
        stage.castleOpacity <= 0.005 ? 'hidden' : 'visible';
    }
    if (castleImageWrapRef.current) {
      castleImageWrapRef.current.style.transform = `translate3d(0, ${stage.castleOffsetYPercent}%, 0) scale3d(${stage.castleScale}, ${stage.castleScale}, 1)`;
    }

    // 4. Literary Club crest crowning the castle sky
    if (crestWrapRef.current) {
      const yShift = (1 - stage.crestReveal) * -18;
      crestWrapRef.current.style.opacity = String(stage.crestReveal);
      crestWrapRef.current.style.transform = `translate3d(0, ${yShift}px, 0) scale3d(${0.92 + stage.crestReveal * 0.08}, ${0.92 + stage.crestReveal * 0.08}, 1)`;
    }

    // 5. Forged Harry-P "Elysium" title letter-by-letter emergence
    if (elysiumGroupRef.current) {
      elysiumGroupRef.current.style.opacity = String(
        stage.elysiumReveal > 0.005 ? 1 : 0,
      );
      elysiumGroupRef.current.style.transform = `scale3d(${stage.elysiumScale}, ${stage.elysiumScale}, 1)`;
      elysiumGroupRef.current.style.visibility =
        stage.elysiumReveal <= 0.005 ? 'hidden' : 'visible';
    }

    const letters = elysiumLetterRefs.current;
    for (let i = 0; i < letters.length; i++) {
      const el = letters[i];
      if (!el) continue;
      const l = evaluateLetterEmergence(stage.elysiumReveal, i, letters.length);
      el.style.opacity = String(l.opacity);
      el.style.transform = `translate3d(${l.translateX}px, ${l.translateY}px, 0) scale3d(${l.scale}, ${l.scale}, 1)`;
    }

    // 6. Literary Club MedievalSharp subtitle & action
    if (subtitleWrapRef.current) {
      const subY = (1 - stage.subtitleReveal) * 20;
      subtitleWrapRef.current.style.opacity = String(stage.subtitleReveal);
      subtitleWrapRef.current.style.transform = `translate3d(0, ${subY}px, 0)`;
      subtitleWrapRef.current.style.pointerEvents =
        stage.subtitleReveal > 0.7 ? 'auto' : 'none';
    }

    // 7. Initial "Scroll to unlock" prompt
    if (scrollHintRef.current) {
      scrollHintRef.current.style.opacity = String(stage.scrollHintOpacity);
      scrollHintRef.current.style.visibility =
        stage.scrollHintOpacity <= 0.01 ? 'hidden' : 'visible';
    }

    // 8. Hairline vertical progress indicator
    if (progressFillRef.current) {
      progressFillRef.current.style.transform = `scaleY(${Math.max(0.03, stage.progress)})`;
    }

    if (activeChapterRef.current !== stage.chapter) {
      activeChapterRef.current = stage.chapter;
      setActiveChapter(stage.chapter);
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

  // Measure viewport & update responsive portal layout (desktop cover vs mobile framed)
  useEffect(() => {
    const updateLayout = () => {
      const vw = window.visualViewport?.width ?? window.innerWidth;
      const vh = window.visualViewport?.height ?? window.innerHeight;
      const next = computePortalFrameLayout(vw, vh);
      maxZoomRef.current = next.maxZoomScale;
      setPortalLayout(next);
      ScrollTrigger.refresh();
      syncScrollFromViewport();
    };

    updateLayout();
    window.addEventListener('resize', updateLayout, { passive: true });
    window.addEventListener('orientationchange', updateLayout, {
      passive: true,
    });
    window.visualViewport?.addEventListener('resize', updateLayout);
    return () => {
      window.removeEventListener('resize', updateLayout);
      window.removeEventListener('orientationchange', updateLayout);
      window.visualViewport?.removeEventListener('resize', updateLayout);
    };
  }, [syncScrollFromViewport]);

  // Subtle pointer / touch parallax for WebGL mist depth
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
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

  // Main Lenis + GSAP ScrollTrigger 60fps locked scroll pipeline
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const lenis = new Lenis({
      duration: prefersReducedMotion ? 0.1 : 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReducedMotion,
      touchMultiplier: 1.35,
    });
    lenisRef.current = lenis;

    const onLenisScroll = () => {
      ScrollTrigger.update();
      syncScrollFromViewport();
      // If user starts scrolling during the scary intro, gracefully finish the curtain reveal
      if (
        lenis.scroll > 24 &&
        introTimelineRef.current &&
        introTimelineRef.current.isActive()
      ) {
        introTimelineRef.current.progress(1);
      }
    };
    lenis.on('scroll', onLenisScroll);

    // Passive native scroll listener guarantees instant, unclipped mobile touch & scroll-back sync
    const onNativeScroll = () => {
      syncScrollFromViewport();
      if (
        window.scrollY > 24 &&
        introTimelineRef.current &&
        introTimelineRef.current.isActive()
      ) {
        introTimelineRef.current.progress(1);
      }
    };
    window.addEventListener('scroll', onNativeScroll, { passive: true });

    const tickLenis = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickLenis);
    gsap.ticker.lagSmoothing(0);

    const trigger = ScrollTrigger.create({
      trigger: runwayRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: () => {
        syncScrollFromViewport();
      },
    });

    // Set initial frame state deterministically
    syncScrollFromViewport();

    // Run scary Harry Potter intro (or skip if ?autostart=1 or reduced motion)
    playScaryIntro(autostart || prefersReducedMotion);

    const handleVisibility = () => {
      if (!document.hidden) {
        ScrollTrigger.refresh();
        syncScrollFromViewport();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('scroll', onNativeScroll);
      trigger.kill();
      gsap.ticker.remove(tickLenis);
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
  }, [autostart, playScaryIntro, syncScrollFromViewport]);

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

  return (
    <div className="relative bg-[#040d0e] text-[#e2eceb]">
      <TopNavBar
        activeChapter={activeChapter}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onReplayIntro={handleReplayIntro}
        onJumpToChapter={handleJumpToChapter}
      />

      {/* Scroll runway driving GSAP ScrollTrigger pinned choreography */}
      <main
        ref={runwayRef}
        className="relative h-[420svh] w-full"
        data-testid="scroll-runway"
      >
        {/* Fixed viewport stage prevents iOS/Android address-bar & rubber-band scroll-back cutoffs */}
        <div
          ref={stageRef}
          data-chapter={activeChapter}
          data-intro-done={introComplete ? 'true' : 'false'}
          data-progress="0.000"
          className="fixed inset-0 h-dvh w-full overflow-hidden bg-[#040d0e]"
        >
          {/* LAYER 1: Dark Gothic Castle (emerges after plunging through the O) */}
          <div
            ref={castleLayerRef}
            className="absolute inset-0 z-10 overflow-hidden bg-[#061517]"
            style={{ opacity: 0, visibility: 'hidden' }}
          >
            <div
              ref={castleImageWrapRef}
              className="relative h-full w-full will-change-transform"
              style={{ transformOrigin: '50% 42%' }}
            >
              <Image
                src="/assets/aistudio/image_3_c5a3ffc2.png"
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

          {/* LAYER 2: ALOHOMORA Portal zooming precisely into the center of the middle "O" */}
          <div
            ref={alohomoraContainerRef}
            className="absolute inset-0 z-15 flex items-center justify-center overflow-hidden bg-[#071618]"
            style={{ opacity: 1 }}
          >
            {/* Pure dark emerald atmospheric gradient behind framed portrait centerpiece (no duplicate plaque seam) */}
            {portalLayout.mode === 'portrait-framed' && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 50%, rgba(16, 46, 48, 0.55) 0%, rgba(6, 20, 22, 0.94) 58%, #040d0e 100%)',
                }}
              />
            )}

            <div
              ref={alohomoraScaleRef}
              className="relative shrink-0 will-change-transform"
              style={{
                width: `${portalLayout.widthPx}px`,
                height: `${portalLayout.heightPx}px`,
                transformOrigin: `${ALOHOMORA_O_FOCAL.originXPercent}% ${ALOHOMORA_O_FOCAL.originYPercent}%`,
                ...(portalLayout.mode === 'portrait-framed'
                  ? {
                      maskImage:
                        'linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)',
                      WebkitMaskImage:
                        'linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)',
                    }
                  : {}),
              }}
            >
              <Image
                src="/assets/aistudio/Frame_2__1__bb53901e.png"
                alt="Alohomora engraved gothic plaque surrounded by Literary Club arcane crests"
                fill
                priority
                sizes="100vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          </div>

          {/* LAYER 3: Keyhole tunnel shadow & subtle emerald storm flash at O -> Castle transition */}
          <div
            ref={keyholeOverlayRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-18 will-change-opacity"
            style={{
              opacity: 0,
              background:
                'radial-gradient(circle at 50% 49%, rgba(8, 28, 30, 0) 14%, rgba(3, 10, 11, 0.86) 54%, rgba(2, 7, 8, 0.99) 88%)',
            }}
          />
          <div
            ref={portalFlashRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-19 will-change-opacity"
            style={{
              opacity: 0,
              background:
                'radial-gradient(circle at 50% 49%, rgba(132, 206, 202, 0.42) 0%, rgba(28, 76, 76, 0.22) 45%, rgba(4, 13, 14, 0) 80%)',
            }}
          />

          {/* LAYER 4: 60fps Three.js WebGL Volumetric Storm Fog, Lightning & Silver Ash */}
          <WebGLAtmosphere
            stateRef={atmosphereStateRef}
            onLightningStrike={handleLightningStrike}
          />

          {/* LAYER 5: Castle Literary Club Crest & Forged Harry Potter "Elysium" Title */}
          <div className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-between pt-16 pb-6 sm:pt-24 sm:pb-12 px-4 sm:px-8">
            {/* Top-center Literary Club crest over the stormy sky (matches Frame_1) */}
            <div
              ref={crestWrapRef}
              className="flex flex-col items-center will-change-transform"
              style={{ opacity: 0 }}
            >
              <Image
                src="/assets/literary-club-crest.png"
                alt="Literary Club official shield crest"
                width={104}
                height={93}
                priority
                referrerPolicy="no-referrer"
                className="w-16 sm:w-22 md:w-24 h-auto drop-shadow-[0_10px_24px_rgba(0,0,0,0.88)]"
              />
            </div>

            {/* Center forged metallic Harry P style "Elysium" wordmark */}
            <div
              ref={elysiumGroupRef}
              className="w-full flex flex-col items-center justify-center will-change-transform my-auto"
              style={{ opacity: 0, visibility: 'hidden' }}
            >
              <ElysiumTitle letterRefs={elysiumLetterRefs} />
            </div>

            {/* Bottom MedievalSharp chapter inscription over measured dark scrim */}
            <div
              ref={subtitleWrapRef}
              className="flex flex-col items-center text-center max-w-xl will-change-transform"
              style={{ opacity: 0, pointerEvents: 'none' }}
            >
              <p className="font-[family-name:var(--font-medieval)] text-sm sm:text-base tracking-[0.16em] text-[#a7c8c6]">
                Literary Club · Elysium
              </p>
              <p className="mt-2 text-base sm:text-xl italic text-[#dceae9] text-balance leading-relaxed">
                Where ancient ink awakens in the storm, and every chapter unlocks a hidden realm.
              </p>
              <div className="mt-5 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleJumpToChapter('alohomora')}
                  className="min-h-[44px] px-5 py-2 font-[family-name:var(--font-medieval)] text-sm tracking-wider text-[#e8f4f3] bg-[#0d2426]/90 hover:bg-[#173b3e] border border-[#6c9c9a]/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8ec4c0] rounded-sm whitespace-nowrap cursor-pointer"
                >
                  Return to Alohomora
                </button>
              </div>
            </div>
          </div>

          {/* Initial Scroll Prompt at bottom of Stage 1 (Alohomora) */}
          <div
            ref={scrollHintRef}
            className="pointer-events-none absolute inset-x-0 bottom-7 sm:bottom-9 z-30 flex flex-col items-center gap-2 text-center px-4"
            style={{ opacity: 1 }}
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
                className="w-full h-full bg-[#a8d5d2] origin-top will-change-transform"
                style={{ transform: 'scaleY(0.03)' }}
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
    </div>
  );
}
