/**
 * Entity–relationship diagrams in the course book's notation (Databases, Appendix 6): parse the
 * <ErDiagram> syntax and work out where links meet their shapes. Pure (no React, no imports).
 *
 *   nodes="fac:entity:90,50:Faculty; in:rel:280,50:In; dep:entity:470,50:Depts"
 *          id:kind:x,y:label, separated by ";" (pixels on a 560-wide drawing)
 *   links="fac-in; in-)dep"
 *          a-b   no arrow: many          a->b  arrow at b: at most one
 *          a-)b  rounded arrow at b: exactly one
 *          an optional :label, and @n to shift the line n pixels down (two links between the same shapes)
 */

export const ER_WIDTH = 560;

export const ER_KINDS = ["entity", "weak", "rel", "support", "attr", "key", "isa"] as const;
export type ErKind = (typeof ER_KINDS)[number];
export type ErNode = { id: string; kind: ErKind; x: number; y: number; label: string; w: number; h: number };
export type ErEnd = "many" | "one" | "exactly-one";
export type ErLink = { from: string; to: string; end: ErEnd; label?: string; shift: number };
export type Point = { x: number; y: number };

const clauses = (source: string) => source.split(";").map((s) => s.trim()).filter(Boolean);

/** Box size for a label, by shape (diamonds and triangles need room around the text). */
function sizeOf(kind: ErKind, label: string): { w: number; h: number } {
  const text = label.length * 7.6;
  switch (kind) {
    case "entity":
    case "weak":
      return { w: Math.max(text + 26, 76), h: 40 };
    case "rel":
    case "support":
      return { w: Math.max(text * 1.45 + 36, 92), h: 56 };
    case "isa":
      return { w: 64, h: 44 };
    default:
      return { w: Math.max(text + 26, 58), h: 30 };
  }
}

export function parseErNodes(source: string): ErNode[] {
  return clauses(source).map((clause) => {
    const match = /^([\w-]+):(\w+):(\d+),(\d+):(.+)$/.exec(clause);
    if (!match) throw new Error(`ErDiagram: cannot read the node "${clause}" (id:kind:x,y:label)`);
    const [, id, kind, x, y, label] = match;
    if (!ER_KINDS.includes(kind as ErKind)) throw new Error(`ErDiagram: unknown kind "${kind}" (known: ${ER_KINDS.join(", ")})`);
    return { id, kind: kind as ErKind, x: Number(x), y: Number(y), label, ...sizeOf(kind as ErKind, label) };
  });
}

const ENDS: Record<string, ErEnd> = { "-": "many", "->": "one", "-)": "exactly-one" };

export function parseErLinks(source: string): ErLink[] {
  return clauses(source).map((clause) => {
    const match = /^(\w+)(->|-\)|-)(\w+)(?::([^@]+))?(?:@(-?\d+))?$/.exec(clause);
    if (!match) throw new Error(`ErDiagram: cannot read the link "${clause}" (a-b, a->b or a-)b, then :label and @shift)`);
    const [, from, arrow, to, label, shift] = match;
    return { from, to, end: ENDS[arrow], label: label?.trim(), shift: Number(shift ?? 0) };
  });
}

function inside(node: ErNode, p: Point): boolean {
  const dx = Math.abs(p.x - node.x) / (node.w / 2);
  const dy = Math.abs(p.y - node.y) / (node.h / 2);
  if (node.kind === "rel" || node.kind === "support") return dx + dy <= 1;
  if (node.kind === "attr" || node.kind === "key") return dx * dx + dy * dy <= 1;
  // The triangle's half-width grows from 0 at the tip to full at the base.
  if (node.kind === "isa") return dy <= 1 && dx <= (p.y - (node.y - node.h / 2)) / node.h;
  return dx <= 1 && dy <= 1;
}

/** Where the line from `from` (inside the shape) to `to` (outside) crosses the shape's outline. */
function crossing(node: ErNode, from: Point, to: Point): Point {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2;
    if (inside(node, { x: from.x + (to.x - from.x) * mid, y: from.y + (to.y - from.y) * mid })) lo = mid;
    else hi = mid;
  }
  return { x: from.x + (to.x - from.x) * lo, y: from.y + (to.y - from.y) * lo };
}

/** The visible part of a link, outline to outline. */
export function erSegment(a: ErNode, b: ErNode, shift: number): { start: Point; end: Point } {
  const from = { x: a.x, y: a.y + shift };
  const to = { x: b.x, y: b.y + shift };
  return { start: crossing(a, from, to), end: crossing(b, to, from) };
}
