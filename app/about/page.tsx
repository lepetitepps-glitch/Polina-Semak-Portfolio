import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { PageHead } from "@/components/PageHead";
import { Photo } from "@/components/Photo";
import { Section } from "@/components/Section";
import { VancouverClock } from "@/components/VancouverClock";
import { aboutText } from "@/lib/site";
import styles from "./about.module.css";

import gallery from "@/assets/photos/gallery.jpg";
import littleIsland from "@/assets/photos/little-island.jpg";
import vancouver from "@/assets/photos/vancouver.jpg";

export const metadata: Metadata = {
  title: "About",
  description: "A web designer for architecture studios, based in Vancouver, WA.",
};

export default function About() {
  return (
    <>
      <PageHead
        sheet="A-04"
        caption="About"
        title="About"
        intro="A web designer for architecture studios, based in Vancouver, WA."
        total="02"
        introWidth={640}
      />

      <Section num="02" label="About" sheet="A-04 · 02/02">
        <div className={styles.about}>
          <Photo
            src={gallery}
            alt="Polina Semak in a New York gallery, between two abstract paintings"
            sizes="(min-width: 900px) 464px, 100vw"
            className={styles.portrait}
            priority
          />
          <div className={styles.text}>
            <h2 className="h2">About me</h2>
            <p className={styles.body}>{aboutText}</p>
            <p className={styles.body}>
              I also design web apps, for example a key-programming tool for locksmiths.
            </p>
            <p className="hand" data-draw="">
              Polina
            </p>
            <VancouverClock className={styles.clock} />
            <p className={`mono muted ${styles.agency}`}>
              (I take projects under my own name and collaborate with Semak Agency)
            </p>
            <Button href="/contact#rfi" mobileBlock>
              Start a project brief
            </Button>
          </div>
        </div>
        <div className={styles.gallery}>
          <Photo
            src={vancouver}
            alt="Polina in a suede jacket in front of a red brick building with a cupola"
            sizes="(min-width: 900px) 586px, 100vw"
            caption="Vancouver, WA · home"
          />
          <Photo
            src={littleIsland}
            alt="Polina on a boardwalk next to Little Island in New York, wearing a wristwatch"
            sizes="(min-width: 900px) 586px, 100vw"
            caption="Little Island, New York · yes, the watch has hands"
          />
        </div>
      </Section>
    </>
  );
}
