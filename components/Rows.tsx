import styles from "./Rows.module.css";

/** Numbered rows divided by thin lines: observations, audiences, redesign options. */
export function Rows({
  items,
  tone = "light",
}: {
  items: readonly { title: string; text: string }[];
  tone?: "light" | "dark";
}) {
  return (
    <ol className={`${styles.rows} ${styles[tone]}`}>
      {items.map((item, index) => (
        <li key={item.title} className={styles.row}>
          <span className={`num ${styles.number}`}>{String(index + 1).padStart(2, "0")}</span>
          <h3 className={`h3 ${styles.title}`}>{item.title}</h3>
          <p className={`bodyM ${styles.text}`}>{item.text}</p>
        </li>
      ))}
    </ol>
  );
}
