/** The hand-drawn circle around the proof number, inline so its stroke can be drawn. */
export function ProofCircle({ wide, narrow }: { wide: string; narrow: string }) {
  return (
    <>
      <svg className={wide} viewBox="0 0 425 176" preserveAspectRatio="none" overflow="visible" aria-hidden="true">
        <path
          pathLength={1}
          d="M61.9792 102.4C31.875 41.6 168.229 9.6 285.104 16C386.042 22.4 423.229 70.4 394.896 118.4C361.25 164.8 161.146 172.8 81.4583 148.8C15.9375 128 23.0208 59.2 131.042 33.6C208.958 16 299.271 14.4 366.562 40"
          strokeWidth="2.75"
        />
      </svg>
      <svg className={narrow} viewBox="0 0 264 109" preserveAspectRatio="none" overflow="visible" aria-hidden="true">
        <path
          pathLength={1}
          d="M38.5 63.4182C19.8 25.7636 104.5 5.94545 177.1 9.90909C239.8 13.8727 262.9 43.6 245.3 73.3273C224.4 102.064 100.1 107.018 50.6 92.1545C9.9 79.2727 14.3 36.6636 81.4 20.8091C129.8 9.90909 185.9 8.91818 227.7 24.7727"
          strokeWidth="1.71"
        />
      </svg>
    </>
  );
}
