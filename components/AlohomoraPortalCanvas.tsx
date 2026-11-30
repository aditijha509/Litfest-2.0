'use client';

import {
  forwardRef,
  memo,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import Image from 'next/image';
import {
  computeCanvasPortalDrawParams,
  type PortalFrameLayout,
} from '@/lib/scrollChoreography';

export interface AlohomoraPortalHandle {
  /** Imperatively paint the portal at a given zoom scale & opacity without React re-renders */
  renderPortal: (scale: number, opacity: number) => void;
}

interface AlohomoraPortalCanvasProps {
  layout: PortalFrameLayout;
}

/**
 * GPU-safe viewport-sized Canvas renderer for the ALOHOMORA portal zoom.
 *
 * Why Canvas instead of CSS scale3d(26x) on a DOM <img>?
 * Mobile Chromium (Brave/Chrome Android) and iOS Safari split DOM layers scaled to
 * 24x-26x into massive Skia raster tile pyramids (10,000px x 18,000px) and evict outer
 * tiles once memory limits are hit — causing partial cutouts around the middle "O" when
 * scrolling back up from Elysium. Drawing onto a fixed viewport-sized Canvas keeps the
 * GPU surface strictly bounded to viewport size so scrolling up and down is 100% artifact-free.
 */
const AlohomoraPortalCanvas = memo(
  forwardRef<AlohomoraPortalHandle, AlohomoraPortalCanvasProps>(
    function AlohomoraPortalCanvas({ layout }, ref) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const layoutRef = useRef<PortalFrameLayout>(layout);
  const lastScaleRef = useRef<number>(1);
  const lastOpacityRef = useRef<number>(1);
  const lastPaintedScaleRef = useRef<number>(-1);
  const [canvasReady, setCanvasReady] = useState(false);

  const paintFrame = (scale: number, opacity: number, force = false) => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const img = imageRef.current;

    lastScaleRef.current = scale;
    lastOpacityRef.current = opacity;

    if (container) {
      container.style.opacity = String(opacity);
      container.style.pointerEvents = opacity <= 0.01 ? 'none' : 'auto';
    }

    if (!canvas || !img || !img.complete || img.naturalWidth === 0) {
      return;
    }

    // Skip GPU work while fully hidden, but reset cached scale so returning forces a fresh full paint
    if (opacity <= 0.005) {
      lastPaintedScaleRef.current = -1;
      return;
    }

    const vw = window.visualViewport?.width ?? window.innerWidth;
    const vh = window.visualViewport?.height ?? window.innerHeight;
    const safeW = Math.max(1, Math.round(vw));
    const safeH = Math.max(1, Math.round(vh));
    const isMobile = safeW < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75);
    const targetW = Math.max(1, Math.round(safeW * dpr));
    const targetH = Math.max(1, Math.round(safeH * dpr));
    const sizeChanged = canvas.width !== targetW || canvas.height !== targetH;

    if (
      !force &&
      !sizeChanged &&
      Math.abs(scale - lastPaintedScaleRef.current) < 0.0005
    ) {
      return;
    }

    if (sizeChanged) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Fill matching deep nocturnal emerald backdrop behind tall portrait seams
    ctx.fillStyle = '#061517';
    ctx.fillRect(0, 0, safeW, safeH);

    const activeLayout = layoutRef.current;
    const { drawX, drawY, drawW, drawH, frameTop, frameBottom } =
      computeCanvasPortalDrawParams(safeW, safeH, activeLayout, scale);

    ctx.drawImage(img, drawX, drawY, drawW, drawH);

    // On tall mobile screens whose height exceeds the portrait artwork, paint soft top/bottom
    // emerald edge feathers directly on canvas (zero CSS mask-image render-pass overhead).
    if (activeLayout.needsVerticalFeather && scale < 1.35) {
      const featherAlpha = Math.max(0, Math.min(1, 1 - (scale - 1) / 0.35));
      const featherSpan = Math.max(32, Math.round(activeLayout.heightPx * 0.075));

      if (frameTop > 0) {
        const topGrad = ctx.createLinearGradient(
          0,
          frameTop,
          0,
          frameTop + featherSpan,
        );
        topGrad.addColorStop(0, `rgba(6, 21, 23, ${featherAlpha})`);
        topGrad.addColorStop(1, 'rgba(6, 21, 23, 0)');
        ctx.fillStyle = topGrad;
        ctx.fillRect(0, Math.max(0, frameTop - 2), safeW, featherSpan + 2);
      }

      if (frameBottom < safeH) {
        const botGrad = ctx.createLinearGradient(
          0,
          frameBottom - featherSpan,
          0,
          frameBottom,
        );
        botGrad.addColorStop(0, 'rgba(6, 21, 23, 0)');
        botGrad.addColorStop(1, `rgba(6, 21, 23, ${featherAlpha})`);
        ctx.fillStyle = botGrad;
        ctx.fillRect(
          0,
          frameBottom - featherSpan,
          safeW,
          featherSpan + 2,
        );
      }
    }

    lastPaintedScaleRef.current = scale;
  };

  useImperativeHandle(ref, () => ({
    renderPortal(scale: number, opacity: number) {
      paintFrame(scale, opacity, false);
    },
  }));

  // Keep layout ref current and force crisp repaint on viewport/orientation changes
  useEffect(() => {
    layoutRef.current = layout;
    paintFrame(lastScaleRef.current, lastOpacityRef.current, true);
  }, [layout]);

  // Preload and decode the active responsive ALOHOMORA artwork into an HTMLImageElement
  useEffect(() => {
    let cancelled = false;
    const img = new window.Image();
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    img.src = layout.imageSrc;

    const commitLoaded = () => {
      if (cancelled) return;
      imageRef.current = img;
      setCanvasReady(true);
      paintFrame(lastScaleRef.current, lastOpacityRef.current, true);
    };

    if (img.complete && img.naturalWidth > 0) {
      commitLoaded();
    } else {
      img.onload = commitLoaded;
      if (typeof img.decode === 'function') {
        img.decode().then(commitLoaded).catch(() => {
          // Fallback to onload handler above
        });
      }
    }

    const handleResume = () => {
      if (!document.hidden) {
        paintFrame(lastScaleRef.current, lastOpacityRef.current, true);
      }
    };
    document.addEventListener('visibilitychange', handleResume);

    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', handleResume);
    };
  }, [layout.imageSrc]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-15 flex items-center justify-center overflow-hidden bg-[#061517]"
    >
      {/* Instant SSR / pre-decode static artwork at 1x scale (never scaled via CSS) */}
      {!canvasReady && (
        <div
          className="relative shrink-0"
          style={{
            width: `${layout.widthPx}px`,
            height: `${layout.heightPx}px`,
          }}
        >
          <Image
            key={layout.imageSrc}
            src={layout.imageSrc}
            alt="Alohomora engraved gothic plaque surrounded by Literary Club arcane crests"
            fill
            priority
            sizes="100vw"
            referrerPolicy="no-referrer"
            className="object-cover"
          />
        </div>
      )}

      {/* Viewport-locked GPU Canvas preventing mobile Skia tile eviction on zoom & scroll-back */}
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Alohomora engraved gothic plaque surrounded by Literary Club arcane crests"
        data-testid="alohomora-portal-canvas"
        className={`absolute inset-0 h-full w-full block select-none ${
          canvasReady ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}));

export default AlohomoraPortalCanvas;
