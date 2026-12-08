import styles from "./TitleBlock.module.css";

/** The drawing-sheet stamp that closes every section. */
export function TitleBlock({
  sheet,
  inverse,
  className,
}: {
  sheet: string;
  inverse?: boolean;
  className?: string;
}) {
  return (
    <div className={[styles.row, className].filter(Boolean).join(" ")}>
      <ul className={`mono ${styles.block} ${inverse ? styles.inverse : ""}`} aria-hidden="true">
        <li>{sheet}</li>
        <li>Scale 1:1</li>
        <li>Drawn by P. Semak</li>
        <li>Rev. 2027</li>
      </ul>
    </div>
  );
}
