import styles from "./ProcessSteps.module.css";

const steps = [
  { title: "Conversation", text: "I listen and ask about your main task, pains and goals." },
  {
    title: "Analysis",
    text: "First presentation: work structure, competitor and client analysis, and how to use what I found.",
  },
  { title: "Structure", text: "We discuss the site structure together after your feedback." },
  { title: "Design", text: "First full draft, then revisions." },
  {
    title: "Website",
    text: "I move the design to a live website, we make revisions and launch.",
  },
];

export function ProcessSteps() {
  return (
    <div className={styles.process}>
      <p className={`mono muted ${styles.phase} ${styles.design}`}>(Design and concept)</p>
      <p className={`mono muted ${styles.phase} ${styles.website}`}>(Website)</p>
      <ol className={styles.steps}>
        {steps.map((step, index) => (
          <li
            key={step.title}
            className={styles.step}
            data-draw=""
            style={{ "--i": index } as React.CSSProperties}
          >
            <span className="num">{String(index + 1).padStart(2, "0")}</span>
            <h3 className={`h3 ${styles.title}`}>{step.title}</h3>
            <p className="bodyS">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
