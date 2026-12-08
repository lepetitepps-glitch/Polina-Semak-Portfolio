import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { FieldNotes } from "@/components/FieldNotes";
import { Hero } from "@/components/Hero";
import { Morph } from "@/components/Morph";
import { Photo } from "@/components/Photo";
import { ProcessSteps } from "@/components/ProcessSteps";
import { ProofCircle } from "@/components/ProofCircle";
import { ProjectShot } from "@/components/ProjectShot";
import { RfiSection } from "@/components/RfiSection";
import { Rows } from "@/components/Rows";
import { Section } from "@/components/Section";
import { aboutText, clearpathDecisions, packages } from "@/lib/site";
import styles from "./home.module.css";

import clearpath from "@/assets/images/clearpath-home.png";
import clearpathColour from "@/assets/images/clearpath-home-colour.png";
import clearpathMobile from "@/assets/images/case-fig5-colour.png";
import corelogix from "@/assets/images/corelogix-home.png";
import corelogixColour from "@/assets/images/corelogix-home-colour.png";
import dimensionTop from "@/assets/images/dimension-1920.svg";
import dimensionSide from "@/assets/images/dimension-first-screen.svg";
import corelogixMobile from "@/assets/images/corelogix-mobile.png";
import gallery from "@/assets/photos/gallery.jpg";

/** Where each decision sits on the screenshot: top left corner of its marker, in %. */
const clearpathMarkers: { desktop: [number, number]; mobile: [number, number] }[] = [
  { desktop: [19.9, 80.5], mobile: [85.5, 85] },
  { desktop: [7.9, 44], mobile: [80, 55.5] },
  { desktop: [29.3, 11.8], mobile: [73, 6.5] },
  { desktop: [95.3, 91.7], mobile: [89, 93] },
];

const problems = [
  {
    title: "Text without hierarchy",
    text: "Long, plain-looking text that only very motivated visitors will read to the end.",
  },
  {
    title: "No clear path",
    text: "Projects run together without separate blocks, so it is easy to get lost on the site.",
  },
  {
    title: "No way to inquire on the home page",
    text: "The home page has no form and no request button.",
  },
  { title: "Weak mobile version", text: "The site is not adapted well for a phone." },
];

export default function Home() {
  return (
    <>
      <Hero />

      <Section num="02" label="Proof" sheet="A-01 · 02/09" spacing="proof" gap={48}>
        <div className={styles.proof}>
          <p className={styles.number} data-draw="">
            ~20%
            <ProofCircle wide={styles.circleWide} narrow={styles.circleNarrow} />
          </p>
          <div className={styles.proofText}>
            <h2 className="h3">more inquiries reported by Tustan Locksmith after my redesign</h2>
            <p className="mono muted">
              (Client work · service company · inquiries through the website form)
            </p>
          </div>
        </div>
      </Section>

      <Section num="03" label="Work" sheet="A-01 · 03/09">
        <div className={styles.projectHead}>
          <h2 className="h2">ClearPath Architecture</h2>
          <p className={`mono ${styles.tags}`}>
            <span className="blue">(Concept project)</span>
            <span className={`muted ${styles.wideOnly}`}>(Architecture studio website)</span>
          </p>
        </div>
        <ProjectShot
          image={clearpath}
          mobile={clearpathMobile}
          colour={clearpathColour}
          alt="First screen of the ClearPath Architecture concept website"
          sizes="(min-width: 900px) 1196px, 100vw"
          ratio={1196 / 672}
          mobileRatio={804 / 1381}
          markersOnHover
          markers={clearpathMarkers.map((marker, index) => ({
            ...marker,
            note: clearpathDecisions[index],
          }))}
          hint="Hover: my decisions 1–4"
          dimensionTop={{ image: dimensionTop, label: "1920" }}
          dimensionSide={{ image: dimensionSide, label: "FIRST SCREEN" }}
        />
        <div className={styles.projectText}>
          <div className={styles.task}>
            <h3 className="mono muted">(The task)</h3>
            <p className="bodyM">
              A concept site for an architecture studio that sells feasibility studies and permit
              documents. The site has one job: bring the visitor to a request for a feasibility study
              or a call.
            </p>
          </div>
          {/* Pointing at a decision shows its marker on the screenshot (globals.css). */}
          <div className={styles.decisions}>
            <h3 className="mono muted">(My decisions)</h3>
            <ol>
              {clearpathDecisions.map((decision, index) => (
                <li key={decision} data-decision={index + 1}>
                  <span className={`num ${styles.marker}`} aria-hidden="true">
                    {index + 1}
                  </span>
                  <p className="bodyM">{decision}</p>
                </li>
              ))}
            </ol>
          </div>
          <Link href="/work/clearpath" className={`textLink ${styles.caseLink}`}>
            Read the case study <Arrow />
          </Link>
        </div>
      </Section>

      <Section num="04" label="Why" sheet="A-01 · 04/09" tone="dark" gap={64}>
        <div className={styles.whyHead}>
          <h2 className="h2">
            What stops studios <br className={styles.wideOnly} />
            from getting inquiries
          </h2>
          <p className={`mono ${styles.mutedDark}`}>
            (From my review of eight architecture studio websites)
          </p>
        </div>
        <Rows items={problems} tone="dark" />
      </Section>

      <Section num="05" label="Work" sheet="A-01 · 05/09">
        <div className={styles.second}>
          <div className={styles.secondHead}>
            <p className={`mono ${styles.tags}`}>
              <span className={`blue ${styles.wideOnly}`}>(Concept project)</span>
              <span className={`muted ${styles.wideOnly}`}>(Building materials supplier)</span>
              <span className={`blue ${styles.narrowOnly}`}>
                (Concept project · Building materials supplier)
              </span>
            </p>
            <h2 className="h2">Core Logix</h2>
          </div>
          <div className={styles.secondText}>
            <p className="bodyM">A concept site for a construction and building materials supplier.</p>
            <p className="bodyM">
              My goal was a site that is easy to use and also bold enough that a building materials
              supplier stands out and gets remembered.
            </p>
          </div>
          <div className={styles.secondShot}>
            <ProjectShot
              image={corelogix}
              mobile={corelogixMobile}
              colour={corelogixColour}
              alt="First screen of the Core Logix concept website"
              sizes="(min-width: 900px) 708px, 100vw"
              ratio={708 / 406}
              mobileRatio={808 / 1610}
            />
          </div>
        </div>
      </Section>

      <Section num="06" label="Process" sheet="A-01 · 06/09" gap={72}>
        <h2 className="h2">How I work</h2>
        <ProcessSteps />
        <Morph />
      </Section>

      <Section num="07" label="Services" sheet="A-01 · 07/09" gap={64}>
        <h2 className="h2">What I offer</h2>
        <ol className={styles.offers} data-still="">
          {packages.map((item, index) => (
            <li key={item.name}>
              <span className="num">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="h3">{item.name}</h3>
              <p className="h3">{item.price}</p>
            </li>
          ))}
        </ol>
        <div className={styles.offersFoot}>
          <p className="bodyM">
            Prices and timelines are starting points: landing pages from 3 weeks, multi-page websites
            from 5.
          </p>
          <Link href="/services" className="textLink">
            See services <Arrow />
          </Link>
        </div>
      </Section>

      <FieldNotes />

      <Section num="08" label="About" sheet="A-01 · 08/09">
        <div className={styles.about}>
          <Photo
            src={gallery}
            alt="Polina Semak in a New York gallery, between two abstract paintings"
            sizes="(min-width: 900px) 464px, 100vw"
            className={styles.portrait}
          />
          <div className={styles.aboutText}>
            <h2 className="h2">A bit about me</h2>
            <p className="bodyL">{aboutText}</p>
            <p className="hand" data-draw="">
              Polina
            </p>
            <p className={`mono muted ${styles.agency}`}>
              (I take projects under my own name and collaborate with Semak Agency)
            </p>
            <Link href="/about" className="textLink">
              More about me <Arrow />
            </Link>
          </div>
        </div>
      </Section>

      <RfiSection num="09" sheet="A-01 · 09/09" variant="home" />
    </>
  );
}
