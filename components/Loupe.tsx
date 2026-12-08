"use client";

import { useEffect, useRef } from "react";
import styles from "./Loupe.module.css";

/** Across, in px, and how much closer the picture looks inside. */
const SIZE = 72;
const ZOOM = 1.08;
/** The share of the way to the cursor covered each frame: a soft lag. */
const FOLLOW = 0.18;

/**
 * A small glass that follows the mouse over a screenshot.
 * It only exists for a computer with a mouse and with motion allowed.
 */
export function Loupe() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const loupe = ref.current;
    const screen = loupe?.parentElement;
    if (!loupe || !screen) return;
    const allowed = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 900px) and (prefers-reduced-motion: no-preference)",
    );

    let frame = 0;
    let to = { x: 0, y: 0 };
    let at = { x: 0, y: 0 };

    const draw = () => {
      at = { x: at.x + (to.x - at.x) * FOLLOW, y: at.y + (to.y - at.y) * FOLLOW };
      // The colour picture lies on top, so it is the last one.
      const image = Array.from(screen.querySelectorAll("img")).pop();
      if (image?.currentSrc && image.naturalWidth) {
        const { width, height } = screen.getBoundingClientRect();
        // The same cut as object-fit: cover, then a little closer around the cursor.
        const cover = Math.max(width / image.naturalWidth, height / image.naturalHeight);
        const drawn = { width: image.naturalWidth * cover, height: image.naturalHeight * cover };
        const offset = { x: (width - drawn.width) / 2, y: (height - drawn.height) / 2 };
        loupe.style.backgroundImage = `url("${image.currentSrc}")`;
        loupe.style.backgroundSize = `${drawn.width * ZOOM}px ${drawn.height * ZOOM}px`;
        loupe.style.backgroundPosition = `${SIZE / 2 - (at.x - offset.x) * ZOOM}px ${
          SIZE / 2 - (at.y - offset.y) * ZOOM
        }px`;
      }
      loupe.style.translate = `${at.x - SIZE / 2}px ${at.y - SIZE / 2}px`;
      const settled = Math.abs(to.x - at.x) < 0.2 && Math.abs(to.y - at.y) < 0.2;
      frame = settled ? 0 : requestAnimationFrame(draw);
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !allowed.matches) return;
      const box = screen.getBoundingClientRect();
      to = { x: event.clientX - box.left, y: event.clientY - box.top };
      // On the way in it appears under the cursor instead of flying there.
      if (!loupe.hasAttribute("data-on")) at = to;
      loupe.setAttribute("data-on", "");
      frame ||= requestAnimationFrame(draw);
    };
    const leave = () => loupe.removeAttribute("data-on");

    screen.addEventListener("pointermove", move);
    screen.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      screen.removeEventListener("pointermove", move);
      screen.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <span ref={ref} className={styles.loupe} style={{ width: SIZE, height: SIZE }} aria-hidden="true" />;
}
