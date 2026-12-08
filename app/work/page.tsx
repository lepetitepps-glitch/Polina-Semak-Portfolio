import type { Metadata } from "next";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import { Arrow } from "@/components/Arrow";
import { Button } from "@/components/Button";
import { PageHead } from "@/components/PageHead";
import { ProjectShot } from "@/components/ProjectShot";
import { Section } from "@/components/Section";
import styles from "./work.module.css";

import clearpathColour from "@/assets/images/clearpath-home-colour.png";
import corelogixColour from "@/assets/images/corelogix-home-colour.png";
import clearpathMobile from "@/assets/images/case-fig5-colour.png";
import corelogixMobile from "@/assets/images/corelogix-mobile.png";
import clearpath from "@/assets/images/work-clearpath.png";
import corelogix from "@/assets/images/work-corelogix.png";
import tustanApp from "@/assets/images/work-tustan-app.png";
import tustan from "@/assets/images/work-tustan.png";

export const metadata: Metadata = {
  title: "Work",
  description: "Websites and one web app, each marked as a concept or as client work.",
};

type Project = {
  name: string;
  kind: string;
  niche: string;
  summary: string;
  image: StaticImageData;
  colour?: StaticImageData;
  mobile?: StaticImageData;
  mobileRatio?: number;
  href?: string;
};

const projects: Project[] = [
  {
    name: "ClearPath Architecture",
    kind: "Concept",
    niche: "Architecture",
    summary: "A concept site for an architecture studio, built as a path to a feasibility study request.",
    image: clearpath,
    colour: clearpathColour,
    mobile: clearpathMobile,
    mobileRatio: 804 / 1381,
    href: "/work/clearpath",
  },
  {
    name: "Core Logix",
    kind: "Concept",
    niche: "Building materials",
    summary:
      "A site that is easy to use and bold enough that a building materials supplier stands out and gets remembered.",
    image: corelogix,
    colour: corelogixColour,
    mobile: corelogixMobile,
    mobileRatio: 808 / 1610,
  },
  {
    name: "Tustan Locksmith",
    kind: "Client work",
    niche: "Service company",
    summary: "Website redesign. The client reported ~20% more inquiries through the website form.",
    image: tustan,
  },
  {
    name: "Tustan Locksmith web app",
    kind: "Client work · Demo, in development",
    niche: "Web app",
    summary:
      "Structure, design and every button of a key-programming tool for locksmiths, designed to save time.",
    image: tustanApp,
  },
];

function Shot({ project }: { project: Project }) {
  return (
    <ProjectShot
      image={project.image}
      colour={project.colour}
      mobile={project.mobile}
      alt={`Screen of ${project.name}`}
      sizes="(min-width: 900px) 586px, 100vw"
      ratio={586 / 366}
      mobileRatio={project.mobileRatio ?? 362 / 226}
      focusable={!project.href}
    />
  );
}

export default function Work() {
  return (
    <>
      <PageHead
        sheet="A-02"
        caption="Work · 4 projects"
        title="Work"
        intro="Websites and one web app. Each project is marked as a concept or as client work."
        total="02"
      />

      <Section num="02" label="Projects" sheet="A-02 · 02/02" spacing="projects" gap={48}>
        <ul className={styles.grid}>
          {projects.map((project) => (
            <li key={project.name} className={styles.card}>
              {project.href ? (
                // The text link below is the one for keyboards and screen readers.
                <Link href={project.href} tabIndex={-1} aria-hidden="true">
                  <Shot project={project} />
                </Link>
              ) : (
                <Shot project={project} />
              )}
              <p className={`mono ${styles.tags}`}>
                <span className="blue">({project.kind})</span>
                <span className="muted">({project.niche})</span>
              </p>
              <h2 className="h3">{project.name}</h2>
              <p className="bodyM">{project.summary}</p>
              {project.href && (
                <Link href={project.href} className="textLink">
                  Read the case study <Arrow />
                </Link>
              )}
            </li>
          ))}
        </ul>
        <div className={styles.cta}>
          <p className="h3">Want your studio&apos;s projects shown this way?</p>
          <Button href="/contact#rfi" mobileBlock>
            Start a project brief
          </Button>
        </div>
      </Section>
    </>
  );
}
