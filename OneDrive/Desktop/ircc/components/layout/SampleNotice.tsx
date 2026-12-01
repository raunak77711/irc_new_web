/** Shown only under `pnpm dev:samples`, so placeholder entries cannot be mistaken for real ones. */
export function SampleNotice() {
  return (
    <p
      style={{
        position: "fixed",
        zIndex: 120,
        left: 0,
        bottom: 0,
        padding: "0.5rem 1rem",
        background: "#ffc60c",
        color: "#0a2233",
        fontSize: "0.875rem",
      }}
    >
      Sample content. Not published.
    </p>
  );
}
