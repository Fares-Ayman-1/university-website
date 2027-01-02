"use client";

import { useEffect, useRef } from "react";

/** Down to this size, a statement that is a little too wide stays on one line. */
const ONE_LINE_MIN = 0.85;
/**
 * How a wide table is squeezed, mildest first: each step may shrink the type to `min`. Values are
 * the last thing to break, because a split number (3000 / 0) reads as a different one.
 */
const TABLE_STEPS = [
  { squeeze: "", min: 0.85 },
  { squeeze: "tight", min: 0.7 },
  { squeeze: "tight headings", min: 0.62 },
  { squeeze: "tight headings values", min: 0.6 },
];

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

/** Equations wrap in CSS. One that cannot break (a wide matrix or set of cases on a phone) shrinks. */
function fitEquation(box: HTMLElement) {
  box.style.removeProperty("--fit");
  const { paddingLeft, paddingRight } = getComputedStyle(box);
  const available = box.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight) - 1;
  const parts = Array.from(box.querySelectorAll(".eq-part"), (part) =>
    Array.from(part.children, (base) => base.getBoundingClientRect().width),
  );
  if (available <= 0 || !parts.length) return;

  const oneLine = available / Math.max(...parts.map(sum));
  const keepLine = oneLine >= ONE_LINE_MIN;
  box.toggleAttribute("data-one-line", keepLine);
  const scale = keepLine ? oneLine : available / Math.max(...parts.flat());
  if (scale < 1) box.style.setProperty("--fit", (Math.floor(scale * 1000) / 1000).toString());
}

/** A table whose columns still do not fit is squeezed step by step until they do. */
export function fitTable(box: HTMLElement) {
  box.style.removeProperty("--fit");
  box.removeAttribute("data-squeeze");
  const tooWide = () => box.scrollWidth > box.clientWidth;
  let scale = 1;
  for (const { squeeze, min } of TABLE_STEPS) {
    if (!tooWide()) return;
    if (squeeze) box.setAttribute("data-squeeze", squeeze);
    // Cell padding does not shrink with the type, so the first guess can fall a little short.
    for (let i = 0; i < 4 && scale > min && tooWide(); i++) {
      scale = Math.max(min, scale * Math.min(0.98, box.clientWidth / box.scrollWidth));
      box.style.setProperty("--fit", scale.toFixed(3));
    }
  }
}

const fit = (box: HTMLElement) => {
  // Inside a closed <details> there is nothing to measure; the observer calls again on opening.
  if (!box.clientWidth) return;
  if (box.classList.contains("table-wrap")) fitTable(box);
  else fitEquation(box);
};

/** Keeps the equations and tables around it inside the page, so nothing has to be scrolled sideways. */
export function FitContent() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const boxes = ref.current?.parentElement?.querySelectorAll<HTMLElement>(".katex-display, .table-wrap");
    if (!boxes?.length) return;

    const widths = new WeakMap<Element, number>();
    const observer = new ResizeObserver((entries) => {
      for (const { target } of entries) {
        // Fitting changes the height, which reports here again: only a new width matters.
        const width = (target as HTMLElement).clientWidth;
        if (widths.get(target) === width) continue;
        widths.set(target, width);
        fit(target as HTMLElement);
      }
    });
    boxes.forEach((box) => observer.observe(box));

    // Fonts can arrive after the first measurement, and hiding the Arabic changes column widths.
    const refit = () => boxes.forEach(fit);
    document.fonts?.addEventListener("loadingdone", refit);
    const language = new MutationObserver(refit);
    language.observe(document.documentElement, { attributes: true, attributeFilter: ["data-arabic"] });

    return () => {
      observer.disconnect();
      language.disconnect();
      document.fonts?.removeEventListener("loadingdone", refit);
    };
  }, []);

  return <span ref={ref} hidden />;
}
