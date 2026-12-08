"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** How far a value has got between two points, from 0 to 1. */
const between = (value: number, from: number, to: number) =>
  Math.min(1, Math.max(0, (value - from) / (to - from)));

/**
 * Lets the scroll turn the wireframe into the finished site.
 * Without it (no script, reduced motion) both stages share the frame.
 */
export function MorphScroll({
  className,
  liveClass,
  children,
}: {
  className: string;
  liveClass: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const figure = ref.current;
    if (!figure || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const box = figure.getBoundingClientRect();
      // 0 when the middle of the picture is low on the screen, 1 when it has risen above the middle.
      const middle = (box.top + box.height / 2) / window.innerHeight;
      const progress = between(middle, 0.85, 0.4);
      // A short pause at both ends, so each stage can be seen whole.
      const site = between(progress, 0.2, 0.8);
      figure.style.setProperty("--site", String(site));
      figure.dataset.stage = site > 0.5 ? "site" : "wire";
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    figure.classList.add(liveClass);
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      figure.classList.remove(liveClass);
    };
  }, [liveClass]);

  return (
    <figure ref={ref} className={className}>
      {children}
    </figure>
  );
}
