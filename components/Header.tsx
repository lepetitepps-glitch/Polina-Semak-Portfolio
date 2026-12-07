"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { Button } from "./Button";
import styles from "./Header.module.css";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // The main button always leads to the request form.
  const formHref = pathname === "/" || pathname === "/contact" ? "#rfi" : "/contact#rfi";
  // The home page opens on a solid blue first screen, header included.
  const onBlue = pathname === "/";
  const isActive = (href: string) => href !== "/" && pathname.startsWith(href);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`frame ${styles.header} ${onBlue ? `gridBlue ${styles.onBlue}` : ""}`}>
      <Link href="/" className={styles.logo}>
        {site.name}
      </Link>

      <nav className={styles.nav} aria-label="Main">
        {nav.slice(1).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={styles.navItem}
            aria-current={isActive(item.href) ? "page" : undefined}
          >
            <span className="num">{item.sheet}</span>
            <span className={styles.navLabel}>{item.label}</span>
          </Link>
        ))}
      </nav>

      <Button
        href={formHref}
        size="compact"
        variant={onBlue ? "inverted" : "primary"}
        className={styles.cta}
      >
        Let&apos;s talk about your website
      </Button>

      <button
        type="button"
        className={styles.menuButton}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>

      <div id="mobile-menu" className={styles.menu} hidden={!open}>
        <nav aria-label="Mobile">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.menuItem}
              aria-current={pathname === item.href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              <span className="num">{item.sheet}</span>
              <span className={styles.navLabel}>{item.label}</span>
            </Link>
          ))}
        </nav>
        <Button href={formHref} block onClick={() => setOpen(false)}>
          Let&apos;s talk about your website
        </Button>
      </div>
    </header>
  );
}
