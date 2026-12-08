import Image from "next/image";
import { ArtImage } from "./ArtImage";
import { MorphStages } from "./MorphStages";
import styles from "./Morph.module.css";

import site from "@/assets/images/hero-site.png";
import siteMobile from "@/assets/images/hero-site-mobile.png";
import wireMain from "@/assets/images/wireframe-main.png";
import wireNav from "@/assets/images/wireframe-nav.png";

const sizes = "(min-width: 900px) 830px, 100vw";

/** One first screen in two stages: the wireframe and the finished site. */
export function Morph() {
  return (
    <MorphStages
      className={styles.visual}
      classes={{ live: styles.live, touch: styles.touch }}
    >
      <p className={`hand ${styles.note}`} aria-hidden="true" data-draw="">
        wireframe → site
      </p>
      <div className={styles.morph}>
        <div className={styles.layerWire} aria-hidden="true">
          <Image src={wireNav} alt="" sizes={sizes} className={styles.wireNav} />
          <Image src={wireMain} alt="" sizes={sizes} className={styles.wireMain} />
        </div>
        <div className={styles.layerSite}>
          <div className={styles.site}>
            <ArtImage
              desktop={site}
              mobile={siteMobile}
              alt="ClearPath Architecture concept: the first screen as a wireframe and as a finished design"
              sizes={sizes}
            />
          </div>
        </div>
        <span className={styles.divider} aria-hidden="true" />
        <span className={`mono ${styles.hint}`} aria-hidden="true">
          <span className={styles.withMouse}>(Move across)</span>
          <span className={styles.withFinger}>(Swipe across)</span>
        </span>
        <input
          type="range"
          min="0"
          max="100"
          defaultValue="98"
          className={styles.range}
          aria-label="Change the wireframe into the finished site"
        />
      </div>
      <figcaption className={`mono ${styles.labels}`}>
        <span>A · Wireframe</span>
        <span>B · Site</span>
      </figcaption>
    </MorphStages>
  );
}
