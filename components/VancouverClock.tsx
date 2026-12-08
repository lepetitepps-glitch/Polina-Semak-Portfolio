"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import styles from "./VancouverClock.module.css";

const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: site.timeZone,
});

/** A thin analog clock without digits, showing the real time in Vancouver, WA. */
export function VancouverClock({ className }: { className?: string }) {
  // Empty on the server, so the page never ships a stale time.
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const [hours, minutes] = time ? time.split(":").map(Number) : [0, 0];
  const hourAngle = (hours % 12) * 30 + minutes * 0.5;
  const minuteAngle = minutes * 6;
  // The hands start at twelve and wind to the time; the minute hand takes a turn more.
  const wind = (from: number) => ({ "--from": `${from}deg` }) as React.CSSProperties;

  return (
    <div className={[styles.clock, className].filter(Boolean).join(" ")}>
      <svg viewBox="0 0 44 44" className={styles.dial} aria-hidden="true">
        <circle cx="22" cy="22" r="21" />
        <path d="M22 3.2v3.2M22 37.6v3.2M3.2 22h3.2M37.6 22h3.2" />
        {time && (
          <>
            <g className={styles.hand} style={wind(-hourAngle)}>
              <path d="M22 22V10" transform={`rotate(${hourAngle} 22 22)`} />
            </g>
            <g className={styles.hand} style={wind(-minuteAngle - 360)}>
              <path d="M22 22V4.6" transform={`rotate(${minuteAngle} 22 22)`} />
            </g>
          </>
        )}
      </svg>
      <p className="mono muted">
        (Vancouver, WA <time suppressHydrationWarning>{time ?? "--:--"}</time>)
      </p>
    </div>
  );
}
