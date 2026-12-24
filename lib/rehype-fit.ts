/**
 * Prepares wide content so it can fit the page without sideways scrolling. Runs after KaTeX and
 * rehype-pretty-code.
 * - Equations: long lists can break after a comma. In display equations, several statements written
 *   on one line (separated by `\quad` or `\qquad`) become separate `.eq-part` spans, so a new line
 *   starts between statements before it starts inside one.
 * - Code: each block gets `--cols` (its longest line) and each line `--indent`, which the
 *   stylesheet uses to pick a type size that fits and to indent the rest of a wrapped line.
 */
type Node = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: Node[];
};

const classes = (node: Node): string[] => {
  const value = node.properties?.className;
  return Array.isArray(value) ? value.map(String) : typeof value === "string" ? value.split(" ") : [];
};

const text = (node: Node): string => node.value ?? (node.children ?? []).map(text).join("");

const addStyle = (node: Node, style: string) => {
  const current = node.properties?.style;
  node.properties = { ...node.properties, style: current ? `${current};${style}` : style };
};

/** A `\quad` (1em) or `\qquad` (2em) written between two statements. */
const isGap = (node: Node) =>
  classes(node).includes("mspace") && /margin-right:\s*[12]em/.test(String(node.properties?.style ?? ""));

/** KaTeX only breaks lines at operators, so a list longer than this is cut into breakable pieces. */
const LONG_LIST = 24;

/** Splits a long `.base` after each of its outermost commas; anything else comes back unchanged. */
function splitList(base: Node): Node[] {
  const [strut, ...items] = base.children ?? [];
  if (text(base).length <= LONG_LIST) return [base];

  let depth = 0;
  const commas: { index: number; depth: number }[] = [];
  items.forEach((item, index) => {
    if (classes(item).includes("mopen")) depth++;
    if (classes(item).includes("mclose")) depth--;
    if (classes(item).includes("mpunct")) commas.push({ index, depth });
  });
  const outermost = Math.min(...commas.map((comma) => comma.depth));

  const pieces: Node[] = [];
  let start = 0;
  const cut = (end: number) => {
    if (end > start) pieces.push({ ...base, children: [structuredClone(strut), ...items.slice(start, end)] });
    start = end;
  };
  for (const comma of commas) {
    if (comma.depth !== outermost) continue;
    // The space after the comma stays at the end of the line.
    let end = comma.index + 1;
    while (end < items.length && classes(items[end]).includes("mspace")) end++;
    cut(end);
  }
  cut(items.length);
  return pieces;
}

function splitEquation(html: Node, display: boolean) {
  const bases = html.children ?? [];
  if (!bases.length || !bases.every((base) => classes(base).includes("base"))) return;
  if (!display) {
    html.children = bases.flatMap(splitList);
    return;
  }

  const parts: Node[][] = [[]];
  for (const base of bases) {
    const [strut, ...items] = base.children ?? [];
    let run: Node[] = [];
    const flush = () => {
      if (run.length) parts[parts.length - 1].push({ ...base, children: [structuredClone(strut), ...run] });
      run = [];
    };
    for (const item of items) {
      if (isGap(item)) {
        flush();
        if (parts[parts.length - 1].length) parts.push([]);
      } else {
        run.push(item);
      }
    }
    flush();
  }

  html.properties = { ...html.properties, className: [...classes(html), "eq-parts"] };
  const filled = parts.filter((part) => part.length);
  html.children = filled.map((children) => ({
    type: "element",
    tagName: "span",
    properties: { className: ["eq-part"] },
    children: children.flatMap(splitList),
  }));
}

function measureCode(pre: Node) {
  let longest = 0;
  const walk = (node: Node) => {
    if (node.properties && "data-line" in node.properties) {
      const line = text(node);
      longest = Math.max(longest, line.trimEnd().length);
      const indent = line.length - line.trimStart().length;
      if (indent) addStyle(node, `--indent:${indent}`);
      return;
    }
    node.children?.forEach(walk);
  };
  walk(pre);
  if (longest) addStyle(pre, `--cols:${longest}`);
}

export function rehypeFit() {
  return (tree: Node) => {
    const walk = (node: Node, inDisplay: boolean) => {
      const display = inDisplay || classes(node).includes("katex-display");
      if (classes(node).includes("katex-html")) return splitEquation(node, display);
      if (node.tagName === "pre") return measureCode(node);
      node.children?.forEach((child) => walk(child, display));
    };
    walk(tree, false);
  };
}
