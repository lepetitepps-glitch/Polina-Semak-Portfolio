"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { Arrow } from "./Arrow";
import { Button } from "./Button";
import styles from "./Rfi.module.css";

type Status = "idle" | "sending" | "sent" | "failed";

export function RfiForm({
  withWebsite,
  initiallySent,
}: {
  withWebsite: boolean;
  initiallySent?: boolean;
}) {
  const [status, setStatus] = useState<Status>(initiallySent ? "sent" : "idle");
  const [fallback, setFallback] = useState("");
  const sentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "sent" && !initiallySent) sentRef.current?.focus();
  }, [status, initiallySent]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error(String(response.status));
      setStatus("sent");
    } catch {
      // Never lose what the visitor typed: offer the same message as an email.
      const body = [data.message, "", data.name, data.email, data.website]
        .filter((line) => line !== undefined)
        .join("\n");
      setFallback(
        `mailto:${site.email}?subject=${encodeURIComponent("RFI: my website")}&body=${encodeURIComponent(body)}`,
      );
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div className={styles.sent} ref={sentRef} tabIndex={-1} role="status">
        <p className="mono">(RFI received)</p>
        <p className="h2">
          Thank you.
          <br />
          I&apos;ll reply by tomorrow.
        </p>
        <p className="bodyM">Your brief is on my desk. Talk soon.</p>
        <p className={`hand ${styles.signature}`} data-write="load">
          Polina
        </p>
        <Link href="/work/clearpath" className={`textLink ${styles.sentLink}`}>
          While you wait, see the ClearPath case study <Arrow />
        </Link>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      <ul className={`mono ${styles.stamp}`} aria-hidden="true">
        <li>RFI</li>
        <li>To: P. Semak</li>
        <li>Re: your website</li>
        <li>Reply: {site.replyTime}</li>
      </ul>

      <label className={styles.field}>
        <span className="mono">01 · From</span>
        <input name="name" autoComplete="name" placeholder="Your name" required maxLength={120} />
      </label>
      <label className={styles.field}>
        <span className="mono">02 · Reply to</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@studio.com"
          required
          maxLength={200}
        />
      </label>
      <label className={styles.field}>
        <span className="mono">03 · Query</span>
        <textarea
          name="message"
          placeholder="A few words about your project"
          required
          maxLength={4000}
        />
      </label>
      {withWebsite && (
        <label className={styles.field}>
          <span className="mono">04 · Current website (optional)</span>
          <input name="website" autoComplete="url" placeholder="yourstudio.com" maxLength={200} />
        </label>
      )}
      {/* Hidden from people; bots fill it in. */}
      <input
        name="company"
        className="visuallyHidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <Button type="submit" variant="inverted" mobileBlock disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Start a project brief"}
      </Button>

      <p className={styles.error} role="alert">
        {status === "failed" && (
          <>
            The form could not send this. <a href={fallback}>Send it as an email instead <Arrow /></a>
          </>
        )}
      </p>

      <div className={`mono ${styles.availability}`}>
        <p>(Taking 1 project at a time)</p>
        <p>(Next opening: {site.nextOpening})</p>
      </div>
    </form>
  );
}
