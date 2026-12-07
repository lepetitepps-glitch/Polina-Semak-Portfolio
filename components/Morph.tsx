import { ArtImage } from "./ArtImage";
import styles from "./Morph.module.css";

import site from "@/assets/images/hero-site.png";
import siteMobile from "@/assets/images/hero-site-mobile.png";
import sketch from "@/assets/images/hero-sketch.png";
import sketchMobile from "@/assets/images/hero-sketch-mobile.png";
import wireframe from "@/assets/images/hero-wireframe.svg";
import wireframeMobile from "@/assets/images/hero-wireframe-mobile.svg";

/** One screen in three stages: sketch, wireframe, finished site. */
export function Morph() {
  return (
    <figure className={styles.visual}>
      <p className={`hand ${styles.note}`} aria-hidden="true">
        sketch → wireframe → site
      </p>
      <div className={styles.morph}>
        <div className={styles.layerSite}>
          <ArtImage
            desktop={site}
            mobile={siteMobile}
            alt="ClearPath Architecture concept: sketch, wireframe and finished first screen side by side"
            sizes="(min-width: 900px) 830px, 100vw"
          />
        </div>
        <div className={styles.layerWire} aria-hidden="true">
          <div>
            <picture>
              <source media="(max-width: 899px)" srcSet={wireframeMobile.src} />
              <img src={wireframe.src} alt="" />
            </picture>
          </div>
        </div>
        <div className={styles.layerSketch} aria-hidden="true">
          <ArtImage desktop={sketch} mobile={sketchMobile} alt="" sizes="277px" />
        </div>
        <span className={styles.divider} aria-hidden="true" />
        <span className={styles.divider} aria-hidden="true" />
      </div>
      <figcaption className={`mono ${styles.labels}`}>
        <span>A · Sketch</span>
        <span>B · Wireframe</span>
        <span>C · Site</span>
      </figcaption>
    </figure>
  );
}
