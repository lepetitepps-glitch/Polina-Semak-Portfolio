import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow } from "./Arrow";
import styles from "./Button.module.css";

type Props = {
  children: ReactNode;
  /** Renders a link. Without it, renders a button. */
  href?: string;
  type?: "button" | "submit";
  variant?: "primary" | "inverted" | "outline";
  size?: "default" | "compact";
  /** Full width on every screen. */
  block?: boolean;
  /** Full width on phones only. */
  mobileBlock?: boolean;
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
};

export function Button({
  children,
  href,
  type = "button",
  variant = "primary",
  size = "default",
  block,
  mobileBlock,
  disabled,
  className,
  onClick,
}: Props) {
  const classes = [
    styles.button,
    styles[variant],
    size === "compact" && styles.compact,
    block && styles.block,
    mobileBlock && styles.mobileBlock,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span>{children}</span>
      <span className={styles.arrow}>
        <Arrow />
      </span>
    </>
  );

  if (!href) {
    return (
      <button data-still="" type={type} className={classes} disabled={disabled} onClick={onClick}>
        {content}
      </button>
    );
  }

  const external = /^(https?:|mailto:)/.test(href);
  return external ? (
    <a data-still="" href={href} className={classes} onClick={onClick}>
      {content}
    </a>
  ) : (
    <Link data-still="" href={href} className={classes} onClick={onClick}>
      {content}
    </Link>
  );
}
