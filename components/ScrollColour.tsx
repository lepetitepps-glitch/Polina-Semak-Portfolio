"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Phones have no hover, so a black and white picture turns colour
 * while it crosses the middle of the screen. Pictures in a swiped strip
 * (data-swipe) change together, so nothing is repainted during the swipe.
 */
export function ScrollColour() {
  const pathname = usePathname();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const pictures = entry.target.matches("[data-swipe]")
            ? entry.target.querySelectorAll("[data-scroll-colour]")
            : [entry.target];
          pictures.forEach((picture) =>
            picture.toggleAttribute("data-lit", entry.isIntersecting),
          );
        }
      },
      { rootMargin: "-40% 0px -40% 0px" },
    );
    document
      .querySelectorAll("[data-scroll-colour]")
      .forEach((item) => observer.observe(item.closest("[data-swipe]") ?? item));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
