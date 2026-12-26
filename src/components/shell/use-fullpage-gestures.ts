import { useEffect, useRef, useState } from "react";

const WHEEL_THRESHOLD = 260;
const SWIPE_THRESHOLD = 90;

export type Pull = { direction: 1 | -1; amount: number } | null;

/**
 * Fullpage navigation: once you are at the end of a page, keep scrolling (or swipe)
 * to move to the next one. A scroll that began mid-page never flips the page.
 */
export function useFullpageGestures(
  move: (direction: 1 | -1) => void,
  canMove: (direction: 1 | -1) => boolean,
  enabled: boolean,
): Pull {
  const [pull, setPull] = useState<Pull>(null);
  const handlers = useRef({ move, canMove });
  handlers.current = { move, canMove };

  useEffect(() => {
    if (!enabled) return;
    let total = 0;
    let lastWheel = 0;
    let armed = false;
    let lockedUntil = performance.now() + 900;
    let fade: ReturnType<typeof setTimeout> | undefined;

    const atTop = () => window.scrollY <= 2;
    const atBottom = () =>
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const ignored = (target: EventTarget | null) =>
      target instanceof Element &&
      !!target.closest("input, textarea, select, [role='dialog'], [data-no-swipe]");

    const fire = (direction: 1 | -1) => {
      total = 0;
      armed = false;
      setPull(null);
      lockedUntil = performance.now() + 1500;
      handlers.current.move(direction);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || ignored(event.target)) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const now = performance.now();
      const direction = event.deltaY > 0 ? 1 : -1;
      const atEdge = direction === 1 ? atBottom() : atTop();
      if (now - lastWheel > 320) {
        total = 0;
        armed = atEdge;
      }
      lastWheel = now;
      if (now < lockedUntil || !armed || !atEdge || !handlers.current.canMove(direction)) {
        total = 0;
        if (now < lockedUntil) armed = false;
        return;
      }
      total += Math.abs(event.deltaY) * (event.deltaMode === 1 ? 32 : 1);
      setPull({ direction, amount: Math.min(total / WHEEL_THRESHOLD, 1) });
      clearTimeout(fade);
      fade = setTimeout(() => setPull(null), 600);
      if (total >= WHEEL_THRESHOLD) fire(direction);
    };

    let start: { x: number; y: number; top: boolean; bottom: boolean } | null = null;
    const onTouchStart = (event: TouchEvent) => {
      const point = event.touches[0];
      start =
        point && event.touches.length === 1 && !ignored(event.target)
          ? { x: point.clientX, y: point.clientY, top: atTop(), bottom: atBottom() }
          : null;
    };
    const onTouchEnd = (event: TouchEvent) => {
      const point = event.changedTouches[0];
      if (!start || !point || performance.now() < lockedUntil) return;
      const dx = point.clientX - start.x;
      const dy = point.clientY - start.y;
      let direction: 1 | -1 | null = null;
      if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy) * 1.8) {
        direction = dx < 0 ? 1 : -1;
      } else if (Math.abs(dy) > SWIPE_THRESHOLD * 1.3 && Math.abs(dy) > Math.abs(dx) * 1.5) {
        if (dy < 0 && start.bottom) direction = 1;
        if (dy > 0 && start.top) direction = -1;
      }
      start = null;
      if (direction && handlers.current.canMove(direction)) fire(direction);
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      if (ignored(event.target)) return;
      const next = event.key === "ArrowRight" || (event.key === "PageDown" && atBottom());
      const prev = event.key === "ArrowLeft" || (event.key === "PageUp" && atTop());
      const direction = next ? 1 : prev ? -1 : null;
      if (direction && handlers.current.canMove(direction)) fire(direction);
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(fade);
      setPull(null);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKey);
    };
  }, [enabled]);

  return pull;
}
