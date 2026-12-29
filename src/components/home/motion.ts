import type { CSSProperties } from "react";

// Delay for [data-reveal] elements, so items of a list come in one after another.
export function delay(ms: number) {
  return { "--d": `${ms}ms` } as CSSProperties;
}
