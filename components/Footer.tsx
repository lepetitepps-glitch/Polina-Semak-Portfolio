import Link from "next/link";
import { nav, site } from "@/lib/site";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={`frame ${styles.footer}`}>
      <p className={styles.logo}>{site.name}</p>
      <nav className={styles.index} aria-label="Sheet index">
        <p className="mono muted">(Sheet index)</p>
        <ul>
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>
                <span className="num">{item.sheet}</span>
                <span className={styles.label}>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <p className={`mono muted ${styles.legal}`}>(Vancouver, WA)&nbsp; © 2027</p>
    </footer>
  );
}
