import { Fragment } from "react";

/*
 * Arabic translations shown under the English. Every element carries the `ar` class so the
 * header toggle (html[data-arabic="off"]) can hide them all; the text stays in the HTML.
 */

/** `<Ar>` on its own line: a translated block under a paragraph, heading, list or table. */
export function Ar({ children }: { children: React.ReactNode }) {
  return (
    <div className="ar" lang="ar" dir="rtl">
      {children}
    </div>
  );
}

/**
 * `<Ar>` inside a paragraph, list item or table cell. The remarkArabic plugin renames
 * text-level `Ar` elements to this, so it renders a span (a div inside <p> is invalid HTML).
 */
export function ArInline({ children }: { children: React.ReactNode }) {
  return (
    <span className="ar ar-inline" lang="ar" dir="rtl">
      {children}
    </span>
  );
}

/** A short Arabic line for a component's title, label or caption (the `…Ar` props). */
export function ArLine({ children, inline = false }: { children?: React.ReactNode; inline?: boolean }) {
  if (!children) return null;
  return (
    <span className="ar ar-line" lang="ar" dir="rtl" data-inline={inline || undefined}>
      {typeof children === "string" ? isolateLatin(children) : children}
    </span>
  );
}

/*
 * Inside right-to-left text, an English stretch ("(man pages)", "man -k", "--help", "1..5",
 * "-height : int = 10", "INSTR('HelloWorld', 'W')") must be isolated left-to-right, or its
 * neutral characters (dashes, slashes, dots, brackets, operators) jump to the wrong end.
 * The text is split into Arabic and non-Arabic stretches (Arabic punctuation and «» count as
 * Arabic); a non-Arabic stretch containing a letter or digit is one isolated run.
 * A bracket whose partner is in another stretch ("المثال 1 (الشريحة 12)") belongs to the
 * Arabic sentence: it stays outside, and the run is cut there.
 */
const ARABIC_STRETCH = /[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿«»]+(?:\s+[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿«»]+)*/g;

/** Index of the first bracket in `run` that has no partner inside it, or -1. */
function firstUnpaired(run: string): number {
  const open: number[] = [];
  for (let i = 0; i < run.length; i++) {
    if ("([{".includes(run[i])) open.push(i);
    else if (")]}".includes(run[i]) && open.pop() === undefined) return i;
  }
  return open.length ? open[0] : -1;
}

type Decorate = (piece: string, offset: number) => React.ReactNode;

/**
 * Wraps each English stretch of a plain Arabic string in <bdi dir="ltr"> so it reads correctly.
 * `decorate` renders each piece of text; `offset` is where the piece starts in `text`.
 */
export function isolateLatin(text: string, decorate: Decorate = (piece) => piece): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const push = (piece: string, offset: number) => {
    if (piece) out.push(decorate(piece, offset));
  };
  const pushLatin = (segment: string, offset: number) => {
    const cut = firstUnpaired(segment);
    if (cut >= 0) {
      pushLatin(segment.slice(0, cut), offset);
      push(segment[cut], offset + cut);
      pushLatin(segment.slice(cut + 1), offset + cut + 1);
      return;
    }
    // Keep surrounding spaces and sentence punctuation outside the isolated run (a closing ";" is code).
    const [, lead, core, trail] = /^(\s*(?:[.,:;!?]+\s+)?)(.*?)([\s.,:!?]*)$/s.exec(segment)!;
    if (!/[A-Za-z0-9]/.test(core)) {
      push(segment, offset);
      return;
    }
    const start = offset + lead.length;
    push(lead, offset);
    out.push(
      <bdi key={`ltr-${start}`} dir="ltr">
        {decorate(core, start)}
      </bdi>,
    );
    push(trail, start + core.length);
  };
  let last = 0;
  for (const match of text.matchAll(ARABIC_STRETCH)) {
    if (match.index > last) pushLatin(text.slice(last, match.index), last);
    push(match[0], match.index);
    last = match.index + match[0].length;
  }
  if (last < text.length) pushLatin(text.slice(last), last);
  return out;
}

const OPERATOR = "[=≈≤≥<>×÷·/+−→]";
const ENDS_IN_OPERATOR = new RegExp(`${OPERATOR}\\s*$`);
const STARTS_WITH_OPERATOR = new RegExp(`^\\s*${OPERATOR}`);

/**
 * Arabic text with `**bold**` marks. An equation with a bold result ("360° / 500 = **0.72°**")
 * is isolated as one run with the bold inside it, or its two halves would swap places. Any other
 * bold mark ("**(revolute)**: θ") still ends the run.
 */
export function richArabic(text: string): React.ReactNode[] {
  const groups: { text: string; bold: boolean }[][] = [];
  text.split("**").forEach((part, i, parts) => {
    const joined = i > 0 && (ENDS_IN_OPERATOR.test(parts[i - 1]) || STARTS_WITH_OPERATOR.test(part));
    if (!joined) groups.push([]);
    groups[groups.length - 1].push({ text: part, bold: i % 2 === 1 });
  });
  return groups.map((group, i) => (
    <Fragment key={i}>{isolateLatin(group.map((part) => part.text).join(""), (piece, offset) => embolden(piece, offset, group))}</Fragment>
  ));
}

/** Renders `piece`, which starts at `offset` in the joined text of `group`, with its bold parts. */
function embolden(piece: string, offset: number, group: { text: string; bold: boolean }[]): React.ReactNode {
  const nodes: React.ReactNode[] = [];
  let at = 0;
  for (const part of group) {
    const slice = piece.slice(Math.max(at - offset, 0), Math.max(at + part.text.length - offset, 0));
    if (slice) nodes.push(part.bold ? <strong key={at}>{slice}</strong> : slice);
    at += part.text.length;
  }
  return <Fragment key={offset}>{nodes}</Fragment>;
}

/** A plain Arabic string (frontmatter, subject.json) rendered with English runs isolated. */
export function ArText({ children }: { children?: string }) {
  return children ? <>{isolateLatin(children)}</> : null;
}
