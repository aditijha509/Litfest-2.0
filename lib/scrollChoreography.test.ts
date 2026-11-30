import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALOHOMORA_DESKTOP_SRC,
  ALOHOMORA_MOBILE_O_FOCAL,
  ALOHOMORA_MOBILE_SRC,
  ALOHOMORA_O_FOCAL,
  CHAPTER_SCROLL_TARGETS,
  computeNormalizedScrollProgress,
  computePortalFrameLayout,
  evaluateLetterEmergence,
  evaluateScrollChoreography,
  evaluateStormLightning,
} from './scrollChoreography';

test('ALOHOMORA focal points target the exact center aperture of the middle O on desktop and mobile', () => {
  assert.ok(ALOHOMORA_O_FOCAL.originXPercent > 48 && ALOHOMORA_O_FOCAL.originXPercent < 51);
  assert.ok(ALOHOMORA_O_FOCAL.originYPercent > 47 && ALOHOMORA_O_FOCAL.originYPercent < 50);
  assert.ok(ALOHOMORA_MOBILE_O_FOCAL.originXPercent > 48 && ALOHOMORA_MOBILE_O_FOCAL.originXPercent < 51);
  assert.ok(ALOHOMORA_MOBILE_O_FOCAL.originYPercent > 46 && ALOHOMORA_MOBILE_O_FOCAL.originYPercent < 50);
});

test('desktop uses landscape tapestry cover while portrait mobile uses dedicated vertical blueprint at exact viewport width', () => {
  const desktop = computePortalFrameLayout(1440, 900);
  assert.equal(desktop.mode, 'landscape-cover');
  assert.equal(desktop.imageSrc, ALOHOMORA_DESKTOP_SRC);
  assert.ok(desktop.widthPx >= 1440);
  assert.ok(desktop.heightPx >= 900);

  for (const [mobileW, mobileH] of [
    [360, 740],
    [375, 667],
    [390, 844],
    [430, 932],
  ]) {
    const mobile = computePortalFrameLayout(mobileW, mobileH);
    assert.equal(mobile.mode, 'portrait-blueprint');
    assert.equal(mobile.imageSrc, ALOHOMORA_MOBILE_SRC);
    assert.equal(mobile.widthPx, mobileW);
    assert.equal(mobile.focalPoint, ALOHOMORA_MOBILE_O_FOCAL);
  }
});

test('scroll normalization snaps mobile rubber-band overscroll cleanly to exact 0 and 1', () => {
  assert.equal(computeNormalizedScrollProgress(-24, 3000, 800), 0);
  assert.equal(computeNormalizedScrollProgress(1.5, 3000, 800), 0);
  assert.equal(computeNormalizedScrollProgress(2199, 3000, 800), 1);
  assert.equal(computeNormalizedScrollProgress(2300, 3000, 800), 1);
  assert.ok(Math.abs(computeNormalizedScrollProgress(1100, 3000, 800) - 0.5) < 0.001);
});

test('scroll choreography progresses monotonically through Alohomora -> O Zoom -> Castle -> Elysium', () => {
  const start = evaluateScrollChoreography(0);
  const midZoom = evaluateScrollChoreography(0.42);
  const transition = evaluateScrollChoreography(0.56);
  const castleSettling = evaluateScrollChoreography(0.76);
  const end = evaluateScrollChoreography(1);

  assert.equal(start.chapter, 'alohomora');
  assert.equal(start.alohomoraScale, 1);
  assert.equal(start.alohomoraOpacity, 1);
  assert.equal(start.castleOpacity, 0);
  assert.equal(start.elysiumReveal, 0);
  assert.equal(start.scrollHintOpacity, 1);

  // Mid zoom: diving into the O
  assert.equal(midZoom.chapter, 'passage');
  assert.ok(midZoom.alohomoraScale > 5, 'Should zoom aggressively into the O');
  assert.ok(midZoom.keyholeShadowOpacity > 0.5);
  assert.ok(midZoom.mistVortex > 0.5);
  assert.equal(midZoom.scrollHintOpacity, 0);

  // Handoff peak
  assert.ok(transition.portalFlashIntensity > 0.8);
  assert.ok(transition.castleOpacity > 0.1);
  assert.ok(transition.alohomoraOpacity < 0.6);

  // Castle settled, Elysium emerging
  assert.equal(castleSettling.chapter, 'elysium');
  assert.equal(castleSettling.alohomoraOpacity, 0);
  assert.equal(castleSettling.castleOpacity, 1);
  assert.ok(castleSettling.elysiumReveal > 0.3 && castleSettling.elysiumReveal < 1);

  // Final resting frame
  assert.equal(end.chapter, 'elysium');
  assert.equal(end.alohomoraOpacity, 0);
  assert.equal(end.castleOpacity, 1);
  assert.equal(end.crestReveal, 1);
  assert.equal(end.elysiumReveal, 1);
  assert.equal(end.elysiumScale, 1);
  assert.equal(end.subtitleReveal, 1);
});

test('per-letter Elysium emergence reveals center letters before outer letters and settles cleanly at 1', () => {
  const midCenter = evaluateLetterEmergence(0.45, 3, 7);
  const midEdge = evaluateLetterEmergence(0.45, 0, 7);
  assert.ok(midCenter.opacity > midEdge.opacity, 'Center letters should emerge first');

  for (let i = 0; i < 7; i++) {
    const settled = evaluateLetterEmergence(1, i, 7);
    assert.equal(settled.opacity, 1);
    assert.equal(settled.translateY, 0);
    assert.equal(settled.translateX, 0);
    assert.equal(settled.scale, 1);
  }
});

test('storm lightning envelope stays dark most of the time and spikes cleanly on thunder moments', () => {
  assert.ok(evaluateStormLightning(1.0) < 0.01);
  assert.ok(evaluateStormLightning(6.2) > 0.95);
  assert.ok(evaluateStormLightning(6.52) > 0.55);
  assert.equal(CHAPTER_SCROLL_TARGETS.alohomora, 0);
  assert.equal(CHAPTER_SCROLL_TARGETS.elysium, 1);
});
