import { Photo } from "./Photo";
import styles from "./FieldNotes.module.css";

import facade from "@/assets/photos/highline-facade.jpg";
import shed from "@/assets/photos/shed.jpg";
import waterfront from "@/assets/photos/waterfront.jpg";

const notes = [
  {
    src: facade,
    alt: "Curved steel and glass facade seen from the High Line",
    caption: "High Line · the facade does the talking",
  },
  {
    src: shed,
    alt: "The quilted shell of The Shed between two towers",
    caption: "The Shed · a building in a puffer jacket",
  },
  {
    src: waterfront,
    alt: "Polina at a waterfront railing with the Jersey City skyline behind her",
    caption: "Across the Hudson · taking it all in",
  },
];

/** The owner's own photos: what she looks at when she is not drawing websites. */
export function FieldNotes() {
  return (
    <section className={`frame ${styles.section}`}>
      <div className={styles.grid}>
        <p className={`mono muted ${styles.margin}`}>(Field notes)</p>
        <div className={styles.content} data-reveal-group="">
          <h2 className="h2">Buildings I stop for</h2>
          <ul className={styles.strip} data-swipe="">
            {notes.map((note) => (
              <li key={note.caption}>
                <Photo {...note} sizes="(min-width: 900px) 390px, 80vw" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
