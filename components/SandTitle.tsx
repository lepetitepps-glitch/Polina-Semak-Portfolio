"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { startSand } from "./sandWave";
import styles from "./SandTitle.module.css";

/**
 * A headline made of sand: gusts of wind pass over it at random places and
 * carry fine grains off the letters, which settle back when the gust moves on.
 * The text stays real text; if the effect cannot run, it simply stays solid.
 */
export function SandTitle({ className, children }: { className?: string; children: ReactNode }) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const title = titleRef.current;
    const text = textRef.current;
    const canvas = canvasRef.current;
    if (!title || !text || !canvas) return;
    return startSand(title, text, canvas, styles.live);
  }, []);

  return (
    <h1 ref={titleRef} className={[styles.title, className].filter(Boolean).join(" ")}>
      <span ref={textRef} className={styles.letters}>
        {children}
      </span>
      <canvas ref={canvasRef} className={styles.sand} aria-hidden="true" />
    </h1>
  );
}
