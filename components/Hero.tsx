import { ArtImage } from "./ArtImage";
import { Button } from "./Button";
import { TitleBlock } from "./TitleBlock";
import { VancouverClock } from "./VancouverClock";
import styles from "./Hero.module.css";

import dimension from "@/assets/images/dimension-510.svg";
import site from "@/assets/images/hero-site.png";
import siteMobile from "@/assets/images/hero-site-mobile.png";
import sketch from "@/assets/images/hero-sketch.png";
import sketchMobile from "@/assets/images/hero-sketch-mobile.png";
import wireframe from "@/assets/images/hero-wireframe.svg";
import wireframeMobile from "@/assets/images/hero-wireframe-mobile.svg";

export function Hero() {
  return (
    <section className={`frame gridLight ${styles.hero}`}>
      <div className={styles.inner}>
        <div className={styles.stage}>
          <div className={styles.topRow}>
            <p className={styles.captions}>
              <span className="num">01</span>
              <span className={`mono muted ${styles.year}`}>(Portfolio 2026)</span>
            </p>
            <VancouverClock className={styles.clock} />
          </div>

          <h1 className={styles.title}>
            Great architecture <br className={styles.desktopBreak} />
            deserves a website <br className={styles.desktopBreak} />
            that proves it
          </h1>
          <p className={styles.lead}>
            I design websites for architecture studios, so every project is presented with care and
            the right clients get in touch.
          </p>
          <Button href="#rfi" mobileBlock className={styles.cta}>
            Let&apos;s talk about your website
          </Button>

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
                  priority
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
                <ArtImage desktop={sketch} mobile={sketchMobile} alt="" sizes="277px" priority />
              </div>
              <span className={styles.divider} aria-hidden="true" />
              <span className={styles.divider} aria-hidden="true" />
            </div>
            <figcaption className={`mono ${styles.labels}`}>
              <span>A · Sketch</span>
              <span>B · Wireframe</span>
              <span>
                C · <span className={styles.long}>Finished site (ClearPath, concept)</span>
                <span className={styles.short}>Site</span>
              </span>
            </figcaption>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={dimension.src} alt="" className={styles.dimension} />
            <span className={`num ${styles.dimensionLabel}`} aria-hidden="true">
              510
            </span>
          </figure>

          <TitleBlock sheet="A-01 · 01/09" className={styles.stamp} />
        </div>
      </div>
    </section>
  );
}
