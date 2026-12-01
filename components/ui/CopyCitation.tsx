"use client";

import { useState } from "react";

export function CopyCitation({ text }: { text: string }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("done");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2400);
  };

  return (
    <button type="button" className="thread mt-5" onClick={copy}>
      <span aria-live="polite">
        {state === "done" ? "Citation copied" : state === "failed" ? "Select the text to copy it" : "Copy citation"}
      </span>
    </button>
  );
}
