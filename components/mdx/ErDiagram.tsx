import { ER_WIDTH, erSegment, parseErLinks, parseErNodes, type ErNode } from "@/lib/diagrams/er";
import { Enlarge } from "@/components/Enlarge";
import { ArLine } from "./Arabic";
import styles from "./diagrams.module.css";

const diamond = (n: ErNode, inset = 0) => {
  const a = n.w / 2 - inset * 1.7;
  const b = n.h / 2 - inset;
  return `M${n.x - a},${n.y} L${n.x},${n.y - b} L${n.x + a},${n.y} L${n.x},${n.y + b} Z`;
};

function Shape({ node }: { node: ErNode }) {
  const { x, y, w, h, kind, label } = node;
  const box = { x: x - w / 2, y: y - h / 2, width: w, height: h };
  switch (kind) {
    case "entity":
    case "weak":
      return (
        <g>
          <rect {...box} className={styles.erEntity} />
          {kind === "weak" ? <rect x={box.x + 4} y={box.y + 4} width={w - 8} height={h - 8} className={styles.erInnerLight} /> : null}
          <text x={x} y={y + 5} className={styles.labelGoal}>
            {label}
          </text>
        </g>
      );
    case "rel":
    case "support":
      return (
        <g>
          <path d={diamond(node)} className={styles.erRelationship} />
          {kind === "support" ? <path d={diamond(node, 4)} className={styles.erInner} /> : null}
          <text x={x} y={y + 5} className={styles.label}>
            {label}
          </text>
        </g>
      );
    case "isa":
      return (
        <g>
          <path d={`M${x},${y - h / 2} L${x + w / 2},${y + h / 2} L${x - w / 2},${y + h / 2} Z`} className={styles.erRelationship} />
          <text x={x} y={y + 15} className={styles.label}>
            {label}
          </text>
        </g>
      );
    default:
      return (
        <g>
          <ellipse cx={x} cy={y} rx={w / 2} ry={h / 2} className={styles.node} />
          <text x={x} y={y + 5} className={styles.label} textDecoration={kind === "key" ? "underline" : undefined}>
            {label}
          </text>
        </g>
      );
  }
}

/**
 * An ER diagram in the course book's notation: boxes for entities, ellipses for attributes
 * (underlined when they are part of the key), diamonds for relationships, double lines for weak
 * entities and their supporting relationships. An arrow means "at most one", a rounded arrow
 * "exactly one", no arrow "many". Syntax: lib/diagrams/er.ts.
 */
export function ErDiagram({ nodes, links, height, caption, captionAr }: { nodes: string; links: string; height: number; caption: string; captionAr: string }) {
  const nodeList = parseErNodes(nodes);
  const byId = new Map(nodeList.map((n) => [n.id, n]));
  for (const n of nodeList) {
    if (n.x - n.w / 2 < 0 || n.x + n.w / 2 > ER_WIDTH || n.y - n.h / 2 < 0 || n.y + n.h / 2 > height) {
      throw new Error(`ErDiagram: "${n.label}" does not fit the ${ER_WIDTH} × ${height} drawing`);
    }
  }

  return (
    <figure className={`${styles.diagram} reveal`}>
      <Enlarge ratio={ER_WIDTH / height} label={caption}>
        <svg viewBox={`0 0 ${ER_WIDTH} ${height}`} className={styles.drawing} style={{ maxWidth: `min(100%, ${ER_WIDTH * 1.25}px)` }} role="img" aria-label={caption}>
          {parseErLinks(links).map((link, i) => {
            const a = byId.get(link.from);
            const b = byId.get(link.to);
            if (!a || !b) throw new Error(`ErDiagram: unknown node in link ${link.from}-${link.to}`);
            const { start, end } = erSegment(a, b, link.shift);
            const angle = (Math.atan2(end.y - start.y, end.x - start.x) * 180) / Math.PI;
            const mx = (start.x + end.x) / 2;
            const my = (start.y + end.y) / 2;
            return (
              <g key={i}>
                <line x1={start.x} y1={start.y} x2={end.x} y2={end.y} className={styles.erLink} />
                {link.end === "one" ? <path d="M0,0 L-11,-6 L-11,6 Z" transform={`translate(${end.x} ${end.y}) rotate(${angle})`} className={styles.erArrow} /> : null}
                {link.end === "exactly-one" ? (
                  <path d="M-13,-7 L-7,-7 A7,7 0 0 1 -7,7 L-13,7" transform={`translate(${end.x} ${end.y}) rotate(${angle})`} className={styles.erRound} />
                ) : null}
                {link.label ? (
                  <text x={mx} y={link.shift > 0 ? my + 17 : my - 8} className={styles.mapLabel}>
                    {link.label}
                  </text>
                ) : null}
              </g>
            );
          })}
          {nodeList.map((node) => (
            <Shape key={node.id} node={node} />
          ))}
        </svg>
      </Enlarge>
      <figcaption>
        {caption}
        <ArLine>{captionAr}</ArLine>
      </figcaption>
    </figure>
  );
}
