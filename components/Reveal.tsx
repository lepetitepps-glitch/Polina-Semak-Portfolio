"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Delay between neighbouring elements that arrive together, in ms. */
const STEP = 42;
const LONGEST_DELAY = 252;

/**
 * Three quiet scroll effects.
 * A block assembles from sand the first time it comes into view,
 * blueprint lines (data-draw) are drawn, and a picture that has just been
 * passed steps back a little.
 *
 * Nothing is hidden by the server: only what is still below the screen waits,
 * and anything marked data-still (prices, buttons) never waits at all.
 */
export function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const waiting: HTMLElement[] = [];

    const collect = (element: Element) => {
      if (!(element instanceof HTMLElement) || element.matches("[data-still]")) return;
      // A wrapper around something that must stay: animate its other children.
      if (element.querySelector("[data-still]")) {
        Array.from(element.children).forEach(collect);
        return;
      }
      if (!element.getClientRects().length) return;
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      element.dataset.reveal = "wait";
      waiting.push(element);
    };

    document
      .querySelectorAll("[data-reveal-group]")
      .forEach((group) => Array.from(group.children).forEach(collect));

    const arrive = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, index) => {
            const element = entry.target as HTMLElement;
            arrive.unobserve(element);
            element.style.setProperty("--reveal-delay", `${Math.min(index * STEP, LONGEST_DELAY)}ms`);
            element.dataset.reveal = "in";
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    waiting.forEach((element) => arrive.observe(element));

    // Once assembled, the element goes back to being an ordinary one.
    const settle = (event: AnimationEvent) => {
      const element = event.target as HTMLElement;
      if (element.dataset.reveal !== "in") return;
      delete element.dataset.reveal;
      element.style.removeProperty("--reveal-delay");
    };
    document.addEventListener("animationend", settle);

    const lines = Array.from(document.querySelectorAll<HTMLElement>("[data-draw]")).filter(
      (line) => line.getClientRects().length && line.getBoundingClientRect().top >= window.innerHeight,
    );
    const draw = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          draw.unobserve(entry.target);
          (entry.target as HTMLElement).dataset.draw = "in";
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    lines.forEach((line) => {
      line.dataset.draw = "wait";
      draw.observe(line);
    });

    const focus = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const passed =
            !entry.isIntersecting &&
            entry.boundingClientRect.bottom <= (entry.rootBounds?.top ?? 0);
          entry.target.toggleAttribute("data-passed", passed);
        }
      },
      { rootMargin: "-35% 0px 0px 0px" },
    );
    document.querySelectorAll("[data-focus]").forEach((picture) => focus.observe(picture));

    return () => {
      arrive.disconnect();
      draw.disconnect();
      focus.disconnect();
      document.removeEventListener("animationend", settle);
      waiting.forEach((element) => delete element.dataset.reveal);
      lines.forEach((line) => (line.dataset.draw = ""));
    };
  }, [pathname]);

  return null;
}
