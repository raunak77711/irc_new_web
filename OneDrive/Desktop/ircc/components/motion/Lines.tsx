import type { CSSProperties } from "react";

interface Props {
  /** One string per line, exactly as it should break. */
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  id?: string;
  /** load: reveals when the page opens. view: reveals when scrolled to. */
  mode?: "load" | "view";
  delay?: number;
}

/** A headline set line by line, each line rising out of its own mask. */
export function Lines({ lines, as: Tag = "h2", className = "", id, mode = "view", delay = 0 }: Props) {
  return (
    <Tag
      id={id}
      className={`lines ${className}`}
      data-mode={mode}
      data-reveal={mode === "view" ? "lines" : undefined}
      style={{ "--delay": `${delay}ms` } as CSSProperties}
    >
      {lines.map((line, i) => (
        <span key={line} style={{ "--i": i } as CSSProperties}>
          <span>{i < lines.length - 1 ? `${line} ` : line}</span>
        </span>
      ))}
    </Tag>
  );
}
