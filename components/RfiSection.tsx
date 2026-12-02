import { site } from "@/lib/site";
import { Button } from "./Button";
import { RfiForm } from "./RfiForm";
import styles from "./Rfi.module.css";
import { Section } from "./Section";

type Props = {
  num: string;
  sheet: string;
  /** The contact page adds a website field and a larger email with a booking button. */
  variant: "home" | "contact";
  /** Shows the confirmation instead of the form. */
  sent?: boolean;
};

export function RfiSection({ num, sheet, variant, sent }: Props) {
  const bookingHref =
    site.bookingUrl || `mailto:${site.email}?subject=${encodeURIComponent("Book a call")}`;

  return (
    <Section id="rfi" num={num} label="Contact" sheet={sheet} tone="blue">
      <div className={styles.layout}>
        <div className={styles.intro}>
          <h2 className="h2">
            Request for <br className={styles.desktopBreak} />
            information
          </h2>
          <p className={styles.lead}>
            Send a short RFI about your website. <br className={styles.desktopBreak} />I reply within{" "}
            {site.replyTime}.
          </p>
        </div>

        <div className={styles.ways}>
          {variant === "home" ? (
            <>
              <p className="mono">
                (Or email)&nbsp;{" "}
                <a href={`mailto:${site.email}`} className={styles.inlineLink}>
                  {site.email}
                </a>
              </p>
              {site.bookingUrl && (
                <p className="mono">
                  (Or book a call)&nbsp;{" "}
                  <a href={site.bookingUrl} className={styles.inlineLink}>
                    Pick a time
                  </a>
                </p>
              )}
            </>
          ) : (
            <>
              <div>
                <p className="mono">(Or email)</p>
                <a href={`mailto:${site.email}`} className={styles.email}>
                  {site.email}
                </a>
              </div>
              <Button href={bookingHref} variant="outline" mobileBlock>
                Book a call
              </Button>
            </>
          )}
        </div>

        <div className={styles.formColumn}>
          <RfiForm withWebsite={variant === "contact"} initiallySent={sent} />
        </div>
      </div>
    </Section>
  );
}
