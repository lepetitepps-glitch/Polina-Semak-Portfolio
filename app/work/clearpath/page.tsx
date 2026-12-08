import type { Metadata } from "next";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import { Arrow } from "@/components/Arrow";
import { ArtImage } from "@/components/ArtImage";
import { Button } from "@/components/Button";
import { ProjectShot } from "@/components/ProjectShot";
import { Rows } from "@/components/Rows";
import { Section } from "@/components/Section";
import { TitleBlock } from "@/components/TitleBlock";
import styles from "./case.module.css";

import colour from "@/assets/images/clearpath-home-colour.png";
import fig1 from "@/assets/images/clearpath-home.png";
import fig1Mobile from "@/assets/images/case-fig1-mobile.png";
import fig2 from "@/assets/images/case-fig2.png";
import fig2Mobile from "@/assets/images/case-fig2-mobile.png";
import fig3 from "@/assets/images/case-fig3.png";
import fig3Mobile from "@/assets/images/case-fig3-mobile.png";
import fig4 from "@/assets/images/case-fig4.png";
import fig4Mobile from "@/assets/images/case-fig4-mobile.png";
import fig5 from "@/assets/images/case-fig5.png";
import hero from "@/assets/images/case-hero.png";
import dimensionTop from "@/assets/images/dimension-1920.svg";
import dimensionSide from "@/assets/images/dimension-first-screen.svg";

export const metadata: Metadata = {
  title: "ClearPath Architecture — concept case study",
  description: "A concept website for an architecture studio in Portland, OR.",
};

const meta = [
  { term: "Type", value: "Concept project" },
  { term: "My part", value: "Page structure and design" },
  { term: "Versions", value: "Desktop 1920 px · mobile 402 px" },
];

const audiences = [
  { title: "Homeowners", text: "ADUs, remodels, dream homes — all permit-ready." },
  { title: "Developers", text: "Multi-unit and infill projects — faster paths to approval." },
  { title: "Businesses", text: "TI upgrades and build-outs — designed for business continuity." },
];

const structure = [
  "First screen",
  "Who we serve",
  "Key facts and gallery",
  "Process: feasibility in 1–2 weeks, permit package in 6–8 weeks",
  "8 numbered services, a review and a button",
  "Why us: three number cards and a button",
  "Request form",
  "Three case studies: request, constraints, solution",
  "FAQ, 7 questions",
  "Final call to action and footer",
];

type Screen = {
  image: StaticImageData;
  mobile: StaticImageData;
  ratio: string;
  alt: string;
  caption: string;
};

const screens: Screen[] = [
  {
    image: fig2,
    mobile: fig2Mobile,
    ratio: "1196 / 573",
    alt: "ClearPath “Who we serve” section",
    caption: "Who we serve: homeowners, developers and businesses, each on its own row.",
  },
  {
    image: fig3,
    mobile: fig3Mobile,
    ratio: "1196 / 561",
    alt: "ClearPath process section with three steps",
    caption: "Process: three steps from the feasibility call to approval, with a button under them.",
  },
  {
    image: fig4,
    mobile: fig4Mobile,
    ratio: "1196 / 660",
    alt: "ClearPath request form section",
    caption: "Request form: name, email, phone, project type, address and a project description.",
  },
];

function Caption({ figure, children }: { figure: number; children: React.ReactNode }) {
  return (
    <figcaption className={styles.caption}>
      <span className="num">Fig. 0{figure}</span>
      <p className="bodyM">{children}</p>
    </figcaption>
  );
}

export default function ClearPathCase() {
  return (
    <>
      <section className={`frame gridLight ${styles.head}`}>
        <Link href="/work" className="textLink">
          <Arrow back /> Back to Work
        </Link>
        <p className={styles.captions}>
          <span className="num">A-02.1</span>
          <span className={`mono muted ${styles.wideOnly}`}>(Case study)</span>
          <span className={`mono blue ${styles.wideOnly}`}>(Concept project)</span>
          <span className={`mono blue ${styles.narrowOnly}`}>(Case study · concept)</span>
        </p>
        <h1 className={`display ${styles.title}`}>ClearPath Architecture</h1>
        <p className={styles.intro}>
          A concept website for an architecture studio in Portland, OR.
        </p>
        <dl className={styles.meta}>
          {meta.map((item) => (
            <div key={item.term}>
              <dt className="mono muted">{item.term}</dt>
              <dd className="bodyM">{item.value}</dd>
            </div>
          ))}
        </dl>
        <div className={styles.hero}>
          <ProjectShot
            image={hero}
            mobile={fig5}
            colour={colour}
            alt="First screen of the ClearPath Architecture concept website"
            sizes="(min-width: 900px) 1440px, 100vw"
            ratio={16 / 9}
            mobileRatio={688 / 1182}
            priority
          />
        </div>
        <TitleBlock sheet="A-02.1 · 01/07" className={styles.stamp} />
      </section>

      <Section num="02" label="The task" sheet="A-02.1 · 02/07" spacing="page" gap={40}>
        <div className={styles.split}>
          <h2 className="h2">The task</h2>
          <p className="bodyL">
            ClearPath Architecture is a fictional studio that sells feasibility studies and permit
            documents. The site has one job: bring the visitor to a request for a feasibility study or
            a call, with an answer within 24 hours.
          </p>
        </div>
      </Section>

      <Section num="03" label="Audience" sheet="A-02.1 · 03/07" spacing="page" gap={40}>
        <h2 className="h2">Who it is for</h2>
        <Rows items={audiences} />
      </Section>

      <Section num="04" label="What I did" sheet="A-02.1 · 04/07" spacing="page" gap={40}>
        <div className={styles.did}>
          <div className={styles.didText}>
            <h2 className="h2">What I did</h2>
            <p className="bodyM">
              I designed the page structure, a desktop version at 1920 px and a separate mobile
              version at 402 px. The page runs in this order:
            </p>
          </div>
          <div className={styles.legend}>
            <p className={`mono muted ${styles.wideOnly}`}>
              (Legend · page structure, top to bottom)
            </p>
            <ol>
              {structure.map((item, index) => (
                <li key={item}>
                  <span className="num">{String(index + 1).padStart(2, "0")}</span>
                  <p className="bodyM">{item}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section num="05" label="Drawings" sheet="A-02.1 · 05/07" spacing="page" gap={64}>
        <h2 className="h2">How it looks</h2>

        <figure className={styles.figure}>
          <div>
            <ProjectShot
              image={fig1}
              mobile={fig1Mobile}
              colour={colour}
              alt="ClearPath first screen with four numbered decisions"
              sizes="(min-width: 900px) 1196px, 100vw"
              ratio={1196 / 672}
              mobileRatio={362 / 203}
              markers={[
                { desktop: [19.9, 80.5] },
                { desktop: [7.9, 44] },
                { desktop: [29.3, 11.8] },
                { desktop: [95.3, 91.7] },
              ]}
              markersOnHover
              hint="Hover: my decisions 1–4"
              dimensionTop={{ image: dimensionTop, label: "1920" }}
              dimensionSide={{ image: dimensionSide, label: "FIRST SCREEN" }}
            />
          </div>
          <Caption figure={1}>
            First screen: one promise, “from idea to approved permit”, and the feasibility button
            above the fold.
            <span className={styles.wideOnly}>
              {" "}
              Markers 1–4 are my decisions, listed on the <Link href="/">Home page</Link>.
            </span>
          </Caption>
        </figure>

        {screens.map((screen, index) => (
          <figure key={screen.caption} className={styles.figure}>
            <div className={styles.screen} style={{ "--ratio": screen.ratio } as React.CSSProperties}>
              <ArtImage
                desktop={screen.image}
                mobile={screen.mobile}
                alt={screen.alt}
                sizes="(min-width: 900px) 1196px, 100vw"
              />
            </div>
            <Caption figure={index + 2}>{screen.caption}</Caption>
          </figure>
        ))}

        <figure className={styles.phone}>
          <div className={styles.phoneScreen}>
            <ArtImage
              desktop={fig5}
              alt="ClearPath mobile first screen"
              sizes="(min-width: 900px) 344px, 240px"
            />
          </div>
          <Caption figure={5}>A separate mobile version at 402 px, not a squeezed desktop.</Caption>
        </figure>
      </Section>

      <Section num="06" label="Reasoning" sheet="A-02.1 · 06/07" spacing="page" gap={40}>
        <div className={styles.split}>
          <h2 className="h2">Why the sections go this way</h2>
          <p className="bodyL blue">
            Each section answers the next question a visitor would ask, so we warm them up slowly. We
            ask for action at the end, and the first-screen button is there for those who are ready
            sooner.
          </p>
        </div>
      </Section>

      <Section num="07" label="Next" sheet="A-02.1 · 07/07" spacing="page" gap={40}>
        <div className={styles.note}>
          <p className="mono blue">(Note)</p>
          <p className="bodyM">
            This is a concept project. The numbers in the design (98%, $15k, 200+ permits) and the
            owner review belong to the fictional client ClearPath, not to real results.
          </p>
        </div>
        <div className={styles.next}>
          <p className="h3">Want a site like this for your studio?</p>
          <Button href="/contact#rfi" mobileBlock>
            Start a project brief
          </Button>
        </div>
        <Link href="/work" className="textLink">
          <Arrow back /> Back to Work
        </Link>
      </Section>
    </>
  );
}
