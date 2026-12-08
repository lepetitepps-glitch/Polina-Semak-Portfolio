import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { PageHead } from "@/components/PageHead";
import { Photo } from "@/components/Photo";
import { ProcessSteps } from "@/components/ProcessSteps";
import { Rows } from "@/components/Rows";
import { Section } from "@/components/Section";
import { packages } from "@/lib/site";
import styles from "./services.module.css";
import hudsonYards from "@/assets/photos/hudson-yards.jpg";

export const metadata: Metadata = {
  title: "Services",
  description: "New websites and redesigns for architecture studios. Four packages, priced up front.",
};

const redesign = [
  {
    title: "Complete redesign",
    text: "New structure and new content. Priced the same as a new website.",
  },
  {
    title: "Visual refresh",
    text: "A new look for your existing content, at 30% less. I rarely recommend it: what goes on the site, and how, is what makes it work.",
  },
  { title: "Minor edits", text: "Small changes fall outside the projects I take on." },
];

export default function Services() {
  return (
    <>
      <PageHead
        sheet="A-03"
        caption="Services · 4 packages"
        title="Services"
        intro="New websites and redesigns for architecture studios. Four packages, priced up front."
        total="05"
        photo={
          <Photo
            src={hudsonYards}
            alt="Towers and the quilted facade of The Shed at Hudson Yards"
            sizes="(min-width: 900px) 340px, 100vw"
            caption="Hudson Yards, New York"
            priority
          />
        }
      />

      <Section num="02" label="Packages" sheet="A-03 · 02/05" spacing="page" gap={48}>
        <h2 className="h2">New website</h2>
        <ol className={styles.cards} data-still="">
          {packages.map((item, index) => (
            <li key={item.name} className={styles.card}>
              <span className="num">{String(index + 1).padStart(2, "0")}</span>
              <h3 className={`h3 ${styles.name}`}>{item.name}</h3>
              <p className={`h2 ${styles.price}`}>{item.price}</p>
              <dl>
                <div>
                  <dt className="mono muted">Included</dt>
                  <dd className="bodyS">{item.included}</dd>
                </div>
                <div>
                  <dt className="mono muted">You get</dt>
                  <dd className="bodyS">A refined, fully working website, ready to launch.</dd>
                </div>
                <div>
                  <dt className="mono muted">Time</dt>
                  <dd className="bodyS">{item.time}</dd>
                </div>
                <div>
                  <dt className="mono muted">Starts with</dt>
                  <dd className="bodyS">A conversation about your goals and challenges.</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
        <p className="bodyS" data-still="">
          Prices are starting points and scale with the scope of work: for example, from $2,500 for
          one page, $4,000 for three and $4,500 for five. Animation is priced the same way.
        </p>
      </Section>

      <Section num="03" label="Redesign" sheet="A-03 · 03/05" spacing="page" gap={48}>
        <div className={styles.redesignHead}>
          <h2 className="h2">Redesign</h2>
          <p className={styles.lead}>The price depends on how deep the change goes.</p>
        </div>
        <Rows items={redesign} />
      </Section>

      <Section num="04" label="Process" sheet="A-03 · 04/05" gap={72}>
        <h2 className="h2">How I work</h2>
        <ProcessSteps />
      </Section>

      <Section num="05" label="Next" sheet="A-03 · 05/05" spacing="page" gap={48}>
        <div className={styles.next}>
          <div>
            <h2 className="h2">Not sure which package fits?</h2>
            <p className={styles.lead}>
              Send a short RFI. We&apos;ll start with a conversation and find the right fit together.
            </p>
          </div>
          <Button href="/contact#rfi" mobileBlock>
            Start a project brief
          </Button>
        </div>
      </Section>
    </>
  );
}
