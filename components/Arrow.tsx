/** The design's arrow. Drawn here because the web font subset has no arrow glyph. */
export function Arrow({ back }: { back?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 12"
      width="0.92em"
      height="0.69em"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      style={{
        display: "inline-block",
        verticalAlign: "-0.01em",
        transform: back ? "scaleX(-1)" : undefined,
      }}
    >
      <path d="M0.5 6H14.5M9.5 1L14.5 6L9.5 11" />
    </svg>
  );
}
