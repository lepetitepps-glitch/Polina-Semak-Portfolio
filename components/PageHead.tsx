import type { ReactNode } from "react";
import styles from "./PageHead.module.css";
import { TitleBlock } from "./TitleBlock";

export function PageHead({
  sheet,
  caption,
  title,
  intro,
  total,
  introWidth,
  photo,
}: {
  sheet: string;
  caption: string;
  title: string;
  intro: string;
  /** Number of sheets on this page, e.g. "02". */
  total: string;
  introWidth?: number;
  photo?: ReactNode;
}) {
  return (
    <section className={`frame gridLight ${styles.head}`}>
      <div className={styles.row}>
        <div>
          <p className={styles.captions}>
            <span className="num">{sheet}</span>
            <span className="mono muted">({caption})</span>
          </p>
          <h1 className="display">{title}</h1>
          <p
            className={styles.intro}
            style={introWidth ? ({ "--intro-width": `${introWidth}px` } as React.CSSProperties) : undefined}
          >
            {intro}
          </p>
        </div>
        {photo && <div className={styles.photo}>{photo}</div>}
      </div>
      <TitleBlock sheet={`${sheet} · 01/${total}`} className={styles.stamp} />
    </section>
  );
}
