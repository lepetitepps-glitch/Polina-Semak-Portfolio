import type { ReactNode } from "react";
import styles from "./Section.module.css";
import { TitleBlock } from "./TitleBlock";

type Props = {
  num: string;
  label: string;
  sheet: string;
  children: ReactNode;
  tone?: "light" | "dark" | "blue";
  /** "home" uses the wider vertical rhythm of the home page. */
  spacing?: "home" | "page" | "projects" | "proof";
  /** Space between content blocks on desktop. */
  gap?: number;
  id?: string;
};

/** A numbered drawing sheet: number in the left margin, content on the grid. */
export function Section({
  num,
  label,
  sheet,
  children,
  tone = "light",
  spacing = "home",
  gap = 56,
  id,
}: Props) {
  const toneClass = tone === "dark" ? "gridDark" : tone === "blue" ? "gridBlue" : "";
  return (
    <section
      id={id}
      className={`frame ${styles.section} ${styles[tone]} ${styles[spacing]} ${toneClass}`}
    >
      <div className={styles.grid}>
        <div className={styles.margin} data-reveal-group={id === "rfi" ? undefined : ""}>
          <p className="num">{num}</p>
          <p className="mono">({label})</p>
        </div>
        <div
          className={styles.content}
          data-reveal-group={id === "rfi" ? undefined : ""}
          style={{ "--gap": `${gap}px` } as React.CSSProperties}>
          {children}
          <TitleBlock sheet={sheet} inverse={tone !== "light"} />
        </div>
      </div>
    </section>
  );
}
