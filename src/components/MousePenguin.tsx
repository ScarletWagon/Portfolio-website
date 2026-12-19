import { useEffect, useRef, useState } from 'react';

type PenguinPhase = 'idle' | 'walking' | 'diving' | 'underpage' | 'emerging';
type ReactionMode =
  | 'rest'
  | 'peek-top'
  | 'peek-left'
  | 'peek-right'
  | 'peek-portrait'
  | 'excited'
  | 'celebrate';

interface HoleState {
  x: number;
  y: number;
  open: boolean;
}

interface PawAnchor {
  mode: 'peek-left' | 'peek-right' | 'peek-top';
  edgeCoord: number;
}

function rectsIntersect(
  ax: number,
  ay: number,
  aw: number,
  ah: number,
  b: DOMRect
) {
  return (
    ax < b.right + 12 &&
    ax + aw > b.left - 12 &&
    ay < b.bottom + 12 &&
    ay + ah > b.top - 12
  );
}

export function MousePenguin() {
  const [renderPos, setRenderPos] = useState({ x: -200, y: -200 });
  const [facing, setFacing] = useState<1 | -1>(1);
  const [tilt, setTilt] = useState(0);
  const [hopY, setHopY] = useState(0);
  const [leftFootY, setLeftFootY] = useState(0);
  const [rightFootY, setRightFootY] = useState(0);
  const [flipperAngle, setFlipperAngle] = useState(0);
  const [lookY, setLookY] = useState(0);
  const [penguinOffsetY, setPenguinOffsetY] = useState(0);
  const [phase, setPhase] = useState<PenguinPhase>('idle');
  const [hole, setHole] = useState<HoleState | null>(null);
  const [isBlinking, setIsBlinking] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [pawAnchor, setPawAnchor] = useState<PawAnchor | null>(null);
  const [celebrating, setCelebrating] = useState(false);

  const stateRef = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    lookY: 0,
    targetX: 0,
    targetY: 0,
    mouseX: 0,
    mouseY: 0,
    lastMouseMoveAt: 0,
    phase: 'idle' as PenguinPhase,
    reaction: 'rest' as ReactionMode,
    pendingReaction: 'rest' as ReactionMode,
    hoveredEl: null as Element | null,
    phaseStart: 0,
    destX: 0,
    destY: 0,
    walkCycle: 0,
    walkBlend: 0,
    idleCycle: 0,
    facing: 1 as 1 | -1,
    peekTilt: 0,
    pendingPeekTilt: 0,
    currentTilt: 0,
    pawEdgeCoord: 0,
    pendingPawEdgeCoord: 0,
    isWinner: false,
    pendingWinner: false,
  });

  useEffect(() => {
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const touchPhoneQuery = window.matchMedia('(hover: none) and (pointer: coarse)');
    const narrowQuery = window.matchMedia('(max-width: 767px)');

    const syncEnabled = () => {
      const disabled =
        reducedQuery.matches || touchPhoneQuery.matches || narrowQuery.matches;
      setEnabled(!disabled);
      if (disabled) {
        setInitialized(false);
        setHole(null);
      }
    };

    syncEnabled();
    reducedQuery.addEventListener('change', syncEnabled);
    touchPhoneQuery.addEventListener('change', syncEnabled);
    narrowQuery.addEventListener('change', syncEnabled);

    return () => {
      reducedQuery.removeEventListener('change', syncEnabled);
      touchPhoneQuery.removeEventListener('change', syncEnabled);
      narrowQuery.removeEventListener('change', syncEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const getRestSpot = (preferLeft: boolean) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      return {
        x: preferLeft ? 48 : Math.max(48, vw - 52),
        y: Math.max(100, vh - 44),
      };
    };

    const initial = getRestSpot(false);
    const s = stateRef.current;
    s.x = initial.x;
    s.y = initial.y;
    s.vx = 0;
    s.vy = 0;
    s.lookY = 0;
    s.phase = 'idle';
    s.targetX = initial.x;
    s.targetY = initial.y;
    s.mouseX = initial.x;
    s.mouseY = initial.y;

    setRenderPos({ x: initial.x, y: initial.y });
    setPhase('idle');
    setInitialized(true);

    const computeTargetForPointer = (clientX: number, clientY: number) => {
      s.mouseX = clientX;
      s.mouseY = clientY;
      s.lastMouseMoveAt = performance.now();

      if (document.querySelector('[role="dialog"]')) {
        const rest = getRestSpot(false);
        s.hoveredEl = null;
        s.pendingReaction = 'rest';
        s.pendingPeekTilt = 0;
        return rest;
      }

      const el = document.elementFromPoint(clientX, clientY);
      const portrait = el?.closest('[data-penguin-target="portrait"]');
      if (portrait) {
        const r = portrait.getBoundingClientRect();
        s.hoveredEl = portrait;
        s.pendingReaction = 'peek-portrait';
        s.pendingPeekTilt = 18;
        s.pendingWinner = false;
        return {
          x: Math.min(window.innerWidth - 34, r.right - 12),
          y: Math.max(96, r.top + r.height * 0.42),
        };
      }

      const chip = el?.closest('[data-penguin-target="chip"]');
      if (chip) {
        const r = chip.getBoundingClientRect();
        const isWinnerChip = chip.getAttribute('data-penguin-winner') === 'true';
        s.hoveredEl = chip;
        s.pendingReaction = isWinnerChip ? 'celebrate' : 'excited';
        s.pendingPeekTilt = 0;
        s.pendingWinner = isWinnerChip;
        return {
          x: Math.min(Math.max(40, r.left + r.width / 2), window.innerWidth - 44),
          y: r.bottom + 46,
        };
      }

      const card = el?.closest('[data-penguin-target="card"]');
      if (card) {
        const r = card.getBoundingClientRect();
        const isWinnerCard = card.getAttribute('data-penguin-winner') === 'true';
        s.hoveredEl = card;
        s.pendingWinner = isWinnerCard;

        const isWideCard = r.width > 560;
        const canPeekTop = r.top >= 104;
        const canPeekLeft = r.left > 42;
        const canPeekRight = window.innerWidth - r.right > 42;

        if (isWideCard || !canPeekTop) {
          const onLeft = clientX < r.left + r.width / 2;
          if ((onLeft && canPeekLeft) || (!canPeekRight && canPeekLeft)) {
            s.pendingReaction = 'peek-left';
            // Feet tucked behind left capsule edge, body rotates 90 deg horizontally out to the left
            s.pendingPeekTilt = -90;
            s.pendingPawEdgeCoord = r.left;
            return {
              x: r.left + 20,
              y: Math.min(Math.max(r.top + 34, clientY), r.bottom - 34),
            };
          }
          if (canPeekRight) {
            s.pendingReaction = 'peek-right';
            // Feet tucked behind right capsule edge, body rotates 90 deg horizontally out to the right
            s.pendingPeekTilt = 90;
            s.pendingPawEdgeCoord = r.right;
            return {
              x: r.right - 20,
              y: Math.min(Math.max(r.top + 34, clientY), r.bottom - 34),
            };
          }
        }

        s.pendingReaction = 'peek-top';
        const clampedX = Math.min(Math.max(r.left + 50, clientX), r.right - 50);
        const cardCenterX = r.left + r.width / 2;
        s.pendingPeekTilt = clientX < cardCenterX ? -10 : 10;
        s.pendingPawEdgeCoord = r.top;
        return {
          x: clampedX,
          y: r.top + 15,
        };
      }

      const button = el?.closest('a, button');
      if (button && !button.closest('header')) {
        const r = button.getBoundingClientRect();
        s.hoveredEl = button;
        s.pendingReaction = 'excited';
        s.pendingPeekTilt = -10;
        s.pendingWinner = false;
        const canSitRight = window.innerWidth - r.right > 44;
        return {
          x: canSitRight ? r.right + 16 : Math.max(36, r.left - 18),
          y: Math.max(92, r.top + r.height * 0.5 + 8),
        };
      }

      // In empty space: follow the cursor slowly while keeping clear of bare text blocks
      s.hoveredEl = null;
      s.pendingReaction = 'rest';
      s.pendingPeekTilt = 0;
      s.pendingWinner = false;

      const offsetX = clientX > window.innerWidth / 2 ? -54 : 54;
      let tx = Math.min(Math.max(36, clientX + offsetX), window.innerWidth - 44);
      let ty = Math.min(Math.max(96, clientY + 30), window.innerHeight - 36);

      const avoidEls = document.querySelectorAll('[data-penguin-avoid]');
      for (const avoidEl of avoidEls) {
        const box = avoidEl.getBoundingClientRect();
        if (rectsIntersect(tx - 24, ty - 42, 48, 52, box)) {
          if (box.left > 56 && clientX < box.left + box.width / 2) {
            tx = box.left - 36;
          } else if (window.innerWidth - box.right > 56) {
            tx = box.right + 36;
          } else {
            ty = Math.min(window.innerHeight - 36, box.bottom + 48);
          }
        }
      }

      return { x: tx, y: ty };
    };

    let queuedTarget = { ...initial };

    const onMouseMove = (event: MouseEvent) => {
      queuedTarget = computeTargetForPointer(event.clientX, event.clientY);
    };

    const onScroll = () => {
      if (s.hoveredEl && document.contains(s.hoveredEl)) {
        queuedTarget = computeTargetForPointer(s.mouseX, s.mouseY);
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    let lastTime = performance.now();
    let rafId = 0;

    const shouldTunnel = (fromX: number, fromY: number, toX: number, toY: number) => {
      const dist = Math.hypot(toX - fromX, toY - fromY);
      if (dist > 340) return true;

      const crossesCenter =
        (fromX < window.innerWidth * 0.42 && toX > window.innerWidth * 0.58) ||
        (fromX > window.innerWidth * 0.58 && toX < window.innerWidth * 0.42);
      if (crossesCenter && dist > 200) return true;

      const avoidEls = document.querySelectorAll('[data-penguin-avoid]');
      const midX = (fromX + toX) / 2;
      const midY = (fromY + toY) / 2;
      for (const avoidEl of avoidEls) {
        const box = avoidEl.getBoundingClientRect();
        if (rectsIntersect(midX - 24, midY - 26, 48, 52, box)) {
          return true;
        }
      }
      return false;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (s.lastMouseMoveAt > 0 && now - s.lastMouseMoveAt > 140) {
        s.targetX = queuedTarget.x;
        s.targetY = queuedTarget.y;
        s.reaction = s.pendingReaction;
        s.peekTilt = s.pendingPeekTilt;
        s.pawEdgeCoord = s.pendingPawEdgeCoord;
        s.isWinner = s.pendingWinner;
      }

      const dx = s.targetX - s.x;
      const dy = s.targetY - s.y;
      const dist = Math.hypot(dx, dy);

      if (s.phase === 'idle' || s.phase === 'walking') {
        if (dist > 18 && shouldTunnel(s.x, s.y, s.targetX, s.targetY)) {
          s.vx = 0;
          s.vy = 0;
          s.walkBlend = 0;
          s.phase = 'diving';
          s.phaseStart = now;
          s.destX = s.targetX;
          s.destY = s.targetY;
          setPhase('diving');
          setTilt(0);
          setHopY(0);
          setLeftFootY(0);
          setRightFootY(0);
          setFlipperAngle(0);
          setPawAnchor(null);
          setCelebrating(false);
          setHole({ x: s.x, y: s.y + 8, open: true });
        } else {
          // Smoothly damped acceleration & deceleration
          const desiredSpeed = dist > 8 ? Math.min(104, dist * 1.15) : 0;
          const targetVx = dist > 1 ? (dx / dist) * desiredSpeed : 0;
          const targetVy = dist > 1 ? (dy / dist) * desiredSpeed : 0;
          const accel = 1 - Math.exp(-7.5 * dt);

          s.vx += (targetVx - s.vx) * accel;
          s.vy += (targetVy - s.vy) * accel;
          s.x += s.vx * dt;
          s.y += s.vy * dt;

          const speed = Math.hypot(s.vx, s.vy);
          const isMoving = speed > 6;

          const targetBlend = isMoving ? Math.min(1, speed / 42) : 0;
          s.walkBlend += (targetBlend - s.walkBlend) * (1 - Math.exp(-10 * dt));

          if (isMoving) {
            if (s.phase !== 'walking') {
              s.phase = 'walking';
              setPhase('walking');
            }
            if (Math.abs(s.vx) > 4) {
              const nextFacing = s.vx >= 0 ? 1 : -1;
              if (nextFacing !== s.facing) {
                s.facing = nextFacing;
                setFacing(nextFacing);
              }
            }
            setRenderPos({ x: s.x, y: s.y });
          } else {
            if (s.phase !== 'idle') {
              s.phase = 'idle';
              setPhase('idle');
            }
            if (s.reaction === 'peek-left') {
              if (s.facing !== 1) {
                s.facing = 1;
                setFacing(1);
              }
            } else if (s.reaction === 'peek-right') {
              if (s.facing !== -1) {
                s.facing = -1;
                setFacing(-1);
              }
            } else if (Math.abs(s.mouseX - s.x) > 10) {
              const nextFacing = s.mouseX >= s.x ? 1 : -1;
              if (nextFacing !== s.facing) {
                s.facing = nextFacing;
                setFacing(nextFacing);
              }
            }
          }

          const targetLookY = isMoving
            ? Math.max(-2.4, Math.min(2.4, s.vy * 0.03))
            : Math.max(-2.4, Math.min(2.4, (s.mouseY - s.y) * 0.025));
          s.lookY += (targetLookY - s.lookY) * (1 - Math.exp(-10 * dt));
          setLookY(s.lookY);

          if (s.walkBlend > 0.03) {
            // Natural penguin waddle: gentle side sway + alternating webbed feet + soft stride
            s.walkCycle += dt * (4.2 + speed * 0.075);
            const sway = Math.sin(s.walkCycle);
            const stride = (Math.cos(s.walkCycle * 2) - 1) * 1.1; // Smooth -2.2..0

            s.currentTilt = sway * 5.2 * s.walkBlend;
            setTilt(s.currentTilt);
            setHopY(stride * s.walkBlend);
            setLeftFootY(-Math.max(0, sway) * 4.2 * s.walkBlend);
            setRightFootY(-Math.max(0, -sway) * 4.2 * s.walkBlend);
            setFlipperAngle(sway * 7 * s.walkBlend);
            setPawAnchor(null);
            setCelebrating(false);
          } else {
            s.idleCycle += dt * 2.8;
            setLeftFootY(0);
            setRightFootY(0);
            setFlipperAngle(0);

            if (s.reaction === 'celebrate') {
              setHopY((Math.cos(s.idleCycle * 3.4) - 1) * 3.4);
              s.currentTilt = Math.sin(s.idleCycle * 3.4) * 5.5;
              setTilt(s.currentTilt);
              setPawAnchor(null);
              setCelebrating(true);
            } else if (s.reaction === 'excited') {
              setHopY((Math.cos(s.idleCycle * 3.2) - 1) * 2.2);
              s.currentTilt = Math.sin(s.idleCycle * 3.2) * 4.5;
              setTilt(s.currentTilt);
              setPawAnchor(null);
              setCelebrating(false);
            } else if (s.reaction !== 'rest') {
              const targetTilt =
                s.reaction === 'peek-top'
                  ? Math.max(-14, Math.min(14, (s.mouseX - s.x) * 0.14))
                  : s.peekTilt;
              s.currentTilt += (targetTilt - s.currentTilt) * (1 - Math.exp(-10 * dt));
              if (s.isWinner && s.reaction === 'peek-top') {
                setHopY((Math.cos(s.idleCycle * 3.2) - 1) * 1.4);
                setTilt(s.currentTilt + Math.sin(s.idleCycle * 3.2) * 2.8);
                setCelebrating(dist < 28);
              } else {
                setHopY(0);
                setTilt(s.currentTilt + Math.sin(s.idleCycle * 0.8) * 1.8);
                setCelebrating(false);
              }
              if (
                (s.reaction === 'peek-left' || s.reaction === 'peek-right') &&
                dist < 28 &&
                Math.abs(s.currentTilt - targetTilt) < 28
              ) {
                setPawAnchor({
                  mode: s.reaction,
                  edgeCoord: s.pawEdgeCoord,
                });
              } else {
                setPawAnchor(null);
              }
            } else {
              s.currentTilt += (0 - s.currentTilt) * (1 - Math.exp(-10 * dt));
              setHopY(0);
              setTilt(s.currentTilt + Math.sin(s.idleCycle * 0.5) * 1.6);
              setPawAnchor(null);
              setCelebrating(false);
            }
          }
        }
      } else if (s.phase === 'diving') {
        const elapsed = now - s.phaseStart;
        const progress = Math.min(1, elapsed / 300);
        setPenguinOffsetY(progress * 56);
        if (progress >= 1) {
          s.phase = 'underpage';
          s.phaseStart = now;
          setPhase('underpage');
          setHole({ x: s.x, y: s.y + 8, open: false });
        }
      } else if (s.phase === 'underpage') {
        const elapsed = now - s.phaseStart;
        if (elapsed >= 260) {
          s.x = s.destX;
          s.y = s.destY;
          if (Math.abs(s.mouseX - s.x) > 12) {
            s.facing = s.mouseX >= s.x ? 1 : -1;
            setFacing(s.facing);
          }
          setRenderPos({ x: s.x, y: s.y });
          setPenguinOffsetY(56);
          s.phase = 'emerging';
          s.phaseStart = now;
          setPhase('emerging');
          setHole({ x: s.x, y: s.y + 8, open: true });
        }
      } else if (s.phase === 'emerging') {
        const elapsed = now - s.phaseStart;
        const progress = Math.min(1, elapsed / 320);
        const eased = 1 - Math.pow(1 - progress, 3);
        setPenguinOffsetY((1 - eased) * 56);
        if (progress >= 1) {
          setPenguinOffsetY(0);
          setHole({ x: s.x, y: s.y + 8, open: false });
          s.phase = 'idle';
          setPhase('idle');
          window.setTimeout(() => {
            if (stateRef.current.phase === 'idle') {
              setHole(null);
            }
          }, 220);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const blinkInterval = window.setInterval(() => {
      setIsBlinking(true);
      window.setTimeout(() => setIsBlinking(false), 150);
    }, 3600);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
      window.clearInterval(blinkInterval);
    };
  }, [enabled]);

  if (!enabled || !initialized) return null;

  const isClippedByHole =
    phase === 'diving' || phase === 'underpage' || phase === 'emerging';

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
      >
      {/* Paper Hole-Punch Portal */}
      {hole && (
        <div
          style={{
            transform: `translate3d(${hole.x - 27}px, ${hole.y - 10}px, 0) scale(${
              hole.open ? 1 : 0
            })`,
          }}
          className="absolute left-0 top-0 h-[20px] w-[54px] rounded-full border-2 border-[#C8C3B4] bg-[#1E293B] shadow-[inset_0_5px_9px_rgba(0,0,0,0.65)] transition-transform duration-200 ease-out"
        />
      )}

      {/* Boxy Chibi Penguin (always layered behind z-10 cards & content) */}
      {phase !== 'underpage' && (
        <div
          style={{
            transform: `translate3d(${renderPos.x - 26}px, ${renderPos.y - 44}px, 0)`,
            height: isClippedByHole ? '52px' : 'auto',
            overflow: isClippedByHole ? 'hidden' : 'visible',
          }}
          className="absolute left-0 top-0 w-[52px]"
        >
          <div
            style={{
              transform: `translate3d(0, ${(hopY + penguinOffsetY).toFixed(
                1
              )}px, 0) rotate(${tilt.toFixed(1)}deg) scaleX(${facing})`,
            }}
            className="origin-bottom will-change-transform"
          >
            <svg
              width="52"
              height="54"
              viewBox="0 0 64 66"
              fill="none"
              className="overflow-visible"
            >
              {/* Alternating webbed feet */}
              <g style={{ transform: `translateY(${leftFootY.toFixed(1)}px)` }}>
                <path
                  d="M19 56.5C15.2 56.5 13 58.6 13 60.8C13 62.5 14.8 63.5 16.8 63C17.6 63.8 19.6 63.8 20.6 63C22.4 63.6 24.8 62.8 25 60.8C25.2 58.5 22.8 56.5 19 56.5Z"
                  fill="#FAF8F2"
                  stroke="#0F172A"
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
              </g>
              <g style={{ transform: `translateY(${rightFootY.toFixed(1)}px)` }}>
                <path
                  d="M45 56.5C41.2 56.5 39 58.5 39 60.8C39.2 62.8 41.6 63.6 43.4 63C44.4 63.8 46.4 63.8 47.2 63C49.2 63.5 51 62.5 51 60.8C51 58.6 48.8 56.5 45 56.5Z"
                  fill="#FAF8F2"
                  stroke="#0F172A"
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
              </g>

              {/* Hide hanging flippers when gripping a card edge so only the front paws show */}
              {!pawAnchor && (
                <>
                  <g
                    style={{
                      transform: `rotate(${flipperAngle.toFixed(1)}deg)`,
                      transformOrigin: '14px 36px',
                    }}
                  >
                    <path
                      d="M14.5 34C9 37 5.5 44 6.5 48.5C7.2 51.2 10.2 50.8 13.5 46.5"
                      fill="#0F172A"
                      stroke="#0F172A"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.5 41.5C8.5 44 8.5 47 10.2 47.8"
                      stroke="#FAF8F2"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </g>

                  <g
                    style={{
                      transform: `rotate(${(-flipperAngle).toFixed(1)}deg)`,
                      transformOrigin: '50px 36px',
                    }}
                  >
                    <path
                      d="M49.5 34C55 37 58.5 44 57.5 48.5C56.8 51.2 53.8 50.8 50.5 46.5"
                      fill="#0F172A"
                      stroke="#0F172A"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M54.5 41.5C55.5 44 55.5 47 53.8 47.8"
                      stroke="#FAF8F2"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </g>
                </>
              )}

              {/* Boxy chibi head tuft + rounded-square body */}
              <path
                d="M30.5 7.5C29.4 4.5 32.5 3.6 33.8 6.8C35.5 4.8 38.2 6.4 36.6 9.5C46 10.5 51.5 17 51.5 28.5C51.5 31.8 50.6 34.4 49.4 36.4C51.6 40.5 52 46.5 50.2 51.4C47.8 56.8 40.8 59.2 32 59.2C23.2 59.2 16.2 56.8 13.8 51.4C12 46.5 12.4 40.5 14.6 36.4C13.4 34.4 12.5 31.8 12.5 28.5C12.5 16.8 18.2 10.2 28.5 9.4C28.8 8.4 29.6 7.8 30.5 7.5Z"
                fill="#0F172A"
                stroke="#0F172A"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />

              {/* White face widow's peak + chubby belly (turned 3/4 toward facing direction) */}
              <path
                d="M36.5 22C34 16 25 15.5 21.5 21.8C19 26.2 20.5 32.8 25.5 35.8C20.5 39.8 19 46.5 21.2 51.2C23.8 55.2 28.2 56.6 34 56.6C39.8 56.6 44.5 55.2 46.8 51.2C49 46.5 48.2 39.8 44.5 35.8C49.2 33 50.2 26.2 48.2 21.8C45.5 15.8 38.8 16.5 36.5 22Z"
                fill="#FAF8F2"
              />

              {/* Big kawaii 3/4 eyes + beak that look up and down toward cursor/direction */}
              <g style={{ transform: `translateY(${lookY.toFixed(2)}px)` }}>
                {isBlinking ? (
                  <>
                    <path
                      d="M27.5 27.5Q30.5 25.5 33.5 27.5"
                      stroke="#0F172A"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M41.5 27.5Q44 25.5 46.5 27.5"
                      stroke="#0F172A"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </>
                ) : (
                  <>
                    <circle cx="30.5" cy="27.2" r="4" fill="#0F172A" />
                    <circle cx="29.4" cy="25.7" r="1.4" fill="#FAF8F2" />
                    <circle cx="31.7" cy="28.6" r="0.7" fill="#FAF8F2" />

                    <ellipse cx="44" cy="27.2" rx="3.4" ry="4" fill="#0F172A" />
                    <circle cx="43.1" cy="25.7" r="1.25" fill="#FAF8F2" />
                    <circle cx="44.9" cy="28.6" r="0.65" fill="#FAF8F2" />
                  </>
                )}

                {/* Directional chibi beak pointing in walk direction */}
                <path
                  d="M36.5 30.2C39.2 29.8 42.2 30.6 43 32C42.2 33.4 39.2 34.1 36.5 33.4C35.8 32.4 35.8 31.2 36.5 30.2Z"
                  fill="#FAF8F2"
                  stroke="#0F172A"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
              </g>

              {/* Golden celebration trophy + sparkles on winner cards & winner capsules */}
              {celebrating && (
                <g>
                  <path
                    d="M50 16H64V22C64 26.5 60.8 29.5 57 29.5C53.2 29.5 50 26.5 50 22V16Z"
                    fill="#FDE68A"
                    stroke="#0F172A"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M50 17.5C47 17.5 46.2 22.5 49.5 23.5M64 17.5C67 17.5 67.8 22.5 64.5 23.5"
                    stroke="#0F172A"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <line
                    x1="57"
                    y1="29.5"
                    x2="57"
                    y2="34.5"
                    stroke="#0F172A"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <rect
                    x="51.5"
                    y="34.5"
                    width="11"
                    height="4"
                    rx="1.5"
                    fill="#F59E0B"
                    stroke="#0F172A"
                    strokeWidth="2"
                  />
                  <path
                    d="M57 5L58.4 8.6L62 10L58.4 11.4L57 15L55.6 11.4L52 10L55.6 8.6L57 5Z"
                    fill="#FF4D2D"
                  />
                  <path
                    d="M44 2L45 4.6L47.6 5.6L45 6.6L44 9.2L43 6.6L40.4 5.6L43 4.6L44 2Z"
                    fill="#2563EB"
                  />
                </g>
              )}
            </svg>
          </div>
        </div>
      )}
    </div>

      {/* Solid ink paws resting over wide capsule edges (z-[15] above z-10 cards) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-[15] overflow-hidden transition-opacity duration-150 ${
          pawAnchor && phase === 'idle' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {pawAnchor && (
          <>
            <div
              style={{
                transform: `translate3d(${
                  pawAnchor.mode === 'peek-left'
                    ? pawAnchor.edgeCoord - 4
                    : pawAnchor.edgeCoord - 10
                }px, ${renderPos.y - 3}px, 0)`,
              }}
              className="absolute left-0 top-0 h-[9px] w-[14px] rounded-full bg-[#0F172A]"
            />
            <div
              style={{
                transform: `translate3d(${
                  pawAnchor.mode === 'peek-left'
                    ? pawAnchor.edgeCoord - 4
                    : pawAnchor.edgeCoord - 10
                }px, ${renderPos.y + 16}px, 0)`,
              }}
              className="absolute left-0 top-0 h-[9px] w-[14px] rounded-full bg-[#0F172A]"
            />
          </>
        )}
      </div>
    </>
  );
}
