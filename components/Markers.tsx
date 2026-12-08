"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./ProjectShot.module.css";

export type Marker = {
  /** Position of the marker's top left corner, in % of the screenshot. */
  desktop: [number, number];
  mobile?: [number, number];
  /** The decision shown when the marker is pointed at or tapped. */
  note?: string;
};

/** Keeps a note inside the screenshot: it opens away from the nearest edges. */
const side = ([x, y]: [number, number]) => ({
  x: x < 35 ? "start" : x > 65 ? "end" : "middle",
  y: y < 50 ? "below" : "above",
});

/** Numbered circles on a screenshot. Each one tells its decision. */
export function Markers({ markers }: { markers: Marker[] }) {
  const [open, setOpen] = useState<number | null>(null);
  /** What was open when the finger went down, so a second tap closes it. */
  const before = useRef<number | null>(null);
  const finger = useRef(false);
  const id = useId();

  // A tap anywhere else puts the note away.
  useEffect(() => {
    if (open === null) return;
    const away = (event: PointerEvent) => {
      if (!(event.target as Element).closest("[data-marker]")) setOpen(null);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  return markers.map((marker, index) => {
    const position = {
      "--i": index,
      "--x": `${marker.desktop[0]}%`,
      "--y": `${marker.desktop[1]}%`,
      "--mx": marker.mobile ? `${marker.mobile[0]}%` : undefined,
      "--my": marker.mobile ? `${marker.mobile[1]}%` : undefined,
    } as React.CSSProperties;
    const className = `num ${styles.marker} ${marker.mobile ? "" : styles.desktopOnly}`;

    if (!marker.note) {
      return (
        <span key={index} aria-hidden="true" className={className} style={position}>
          {index + 1}
        </span>
      );
    }

    const wide = side(marker.desktop);
    const narrow = side(marker.mobile ?? marker.desktop);
    return (
      <span key={index} className={styles.pin}>
        <button
          type="button"
          className={className}
          style={position}
          data-marker={index + 1}
          data-open={open === index ? "" : undefined}
          aria-label={`Decision ${index + 1}`}
          aria-describedby={`${id}-${index}`}
          onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(index)}
          onPointerLeave={(event) => event.pointerType === "mouse" && setOpen(null)}
          onPointerDown={(event) => {
            finger.current = event.pointerType !== "mouse";
            before.current = open;
          }}
          onClick={() => {
            setOpen(finger.current && before.current === index ? null : index);
            finger.current = false;
          }}
          onFocus={(event) => event.currentTarget.matches(":focus-visible") && setOpen(index)}
          onBlur={() => setOpen(null)}
          onKeyDown={(event) => event.key === "Escape" && setOpen(null)}
        >
          {index + 1}
        </button>
        <span
          id={`${id}-${index}`}
          role="tooltip"
          className={styles.note}
          style={position}
          data-open={open === index ? "" : undefined}
          data-x={wide.x}
          data-y={wide.y}
          data-phone-y={narrow.y}
        >
          {marker.note}
        </span>
      </span>
    );
  });
}
