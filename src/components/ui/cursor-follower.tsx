"use client";

import { useEffect, useRef } from "react";

/**
 * Smooth two-layer cursor follower: a small solid dot that tracks quickly and
 * a larger ring that lags behind and expands over interactive elements.
 * Renders nothing on touch/coarse-pointer devices.
 */
export const CursorFollower = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const DOT_SMOOTHNESS = 0.22;
    const RING_SMOOTHNESS = 0.1;

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const dot = { ...mouse };
    const ring = { ...mouse };
    let hovering = false;
    let visible = false;

    const dotEl = dotRef.current;
    const ringEl = ringRef.current;
    if (!dotEl || !ringEl) return;

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!visible) {
        visible = true;
        dotEl.style.opacity = "1";
        ringEl.style.opacity = "1";
      }
      const target = e.target as HTMLElement | null;
      hovering = !!target?.closest?.("a, button, img, input, textarea, select, [role='button']");
    };

    const onLeave = () => {
      visible = false;
      dotEl.style.opacity = "0";
      ringEl.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    const lerp = (a: number, b: number, f: number) => a + (b - a) * f;
    let raf = 0;

    const animate = () => {
      dot.x = lerp(dot.x, mouse.x, DOT_SMOOTHNESS);
      dot.y = lerp(dot.y, mouse.y, DOT_SMOOTHNESS);
      ring.x = lerp(ring.x, mouse.x, RING_SMOOTHNESS);
      ring.y = lerp(ring.y, mouse.y, RING_SMOOTHNESS);

      dotEl.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0) translate(-50%, -50%) scale(${hovering ? 0.4 : 1})`;
      ringEl.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) scale(${hovering ? 1.8 : 1})`;
      ringEl.style.borderColor = hovering
        ? "color-mix(in oklab, var(--color-primary) 90%, transparent)"
        : "color-mix(in oklab, var(--color-foreground) 45%, transparent)";

      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      <div
        ref={ringRef}
        className="absolute left-0 top-0 h-9 w-9 rounded-full border opacity-0 transition-[opacity] duration-300"
        style={{ borderColor: "color-mix(in oklab, var(--color-foreground) 45%, transparent)" }}
      />
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-2 w-2 rounded-full bg-primary opacity-0 transition-[opacity] duration-300"
      />
    </div>
  );
};

export { CursorFollower as Component };