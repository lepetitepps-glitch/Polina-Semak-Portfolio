import photo from "@/assets/photos/hero-highline.jpg";
import { Button } from "./Button";
import { Photo } from "./Photo";
import { SandTitle } from "./SandTitle";
import { TitleBlock } from "./TitleBlock";
import { VancouverClock } from "./VancouverClock";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={`frame gridBlue ${styles.hero}`}>
      <div className={styles.inner}>
        <div className={styles.stage}>
          <div className={styles.topRow}>
            <p className={styles.captions}>
              <span className="num">01</span>
              <span className={`mono ${styles.year}`}>(Portfolio 2027)</span>
            </p>
            <VancouverClock className={styles.clock} />
          </div>

          <SandTitle className={styles.title}>
            Great architecture <br className={styles.desktopBreak} />
            deserves a website <br className={styles.desktopBreak} />
            that proves it
          </SandTitle>
          <p className={styles.lead}>
            I design websites for architecture studios, so every project is presented with care and
            the right clients get in touch.
          </p>
          <Button href="#rfi" variant="inverted" mobileBlock className={styles.cta}>
            Let&apos;s talk about your website
          </Button>

          <p className={`hand ${styles.note}`} aria-hidden="true" data-write="load">
            hi, it&apos;s me <span>→</span>
          </p>
          <Photo
            src={photo}
            alt="Polina Semak in a straw hat and clear glasses, with a curved New York building behind her"
            sizes="(min-width: 900px) 570px, 100vw"
            caption="New York · behind me: Zaha Hadid, 520 W 28th"
            className={styles.photo}
            priority
          />

          <TitleBlock sheet="A-01 · 01/09" inverse className={styles.stamp} />
        </div>
      </div>
    </section>
  );
}
