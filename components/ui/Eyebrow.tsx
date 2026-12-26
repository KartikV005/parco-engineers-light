interface EyebrowProps {
  children: string;
  /** Stacks label above the rule (used in centered section headers). */
  centered?: boolean;
  /** Off-white variant for dark backgrounds. */
  light?: boolean;
}

/** Small uppercase label with the orange rule that precedes section headings. */
export function Eyebrow({ children, centered = false, light = false }: EyebrowProps) {
  const classes = [
    "eyebrow",
    centered && "eyebrow-center",
    light && "eyebrow-light",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <span>{children}</span>
      <span className="eyebrow-line" />
    </div>
  );
}
