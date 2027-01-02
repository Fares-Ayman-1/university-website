"use client";

import type { evolution } from "@/lib/walkthroughs/databases/lecture-01";
import type { PanelIdOf } from "@/lib/widgets/walkthrough";
import { bi, type Bi } from "../../../../types";
import { Arrow, Box, Chip, In, Svg, Table, Text, type Pt } from "../../../primitives";
import { sceneSet } from "../../../scene-set";

const ERAS: [string, Bi][] = [
  ["early 1960s", bi("Hierarchical", "الهرمي")],
  ["late 1960s", bi("Network", "الشبكي")],
  ["1970", bi("Relational", "العلائقي")],
  ["1980s", bi("Deductive", "الاستنتاجي")],
  ["1990s", bi("Object-oriented", "الكائني")],
  ["late 1990s", bi("Object-relational", "الكائني العلائقي")],
  ["early 2000s", bi("Semi-structured", "شبه المهيكل")],
  ["recently", bi("RDF", "RDF")],
];

function Timeline() {
  const y = 140;
  return (
    <Svg>
      <Arrow pts={[[24, y], [536, y]]} tone="slate" head={false} d={0} dur={1300} width={2.4} />
      {ERAS.map(([era, model], i) => {
        const x = 52 + i * 65;
        const up = i % 2 === 1;
        const relational = era === "1970";
        return (
          <In key={era} d={200 + i * 200}>
            <circle cx={x} cy={y} r={relational ? 11 : 8} style={{ fill: "var(--gold)", stroke: "var(--surface)", strokeWidth: 3 }} />
            <Text x={x} y={up ? y - 24 : y + 26} text={era} tone="gold" size={10.5} mono />
            <Text x={x} y={up ? y - 60 : y + 48} text={model} tone="heading" size={relational ? 13 : 11.5} />
          </In>
        );
      })}
      <Text x={280} y={244} text={bi("relational: still the dominant model", "العلائقي: ما زال النموذج السائد")} tone="gold" size={12} d={1900} />
    </Svg>
  );
}

type Node = { id: string; label: Bi | string; at: Pt; tone?: "navy" | "slate" | "outline" | "danger" | "gold" };

function TreeGraph({ control }: { control: string }) {
  const network = control === "network";
  const nodes: Node[] = [
    { id: "root", label: bi("Faculty", "الكلية"), at: [280, 34], tone: "navy" },
    { id: "cs", label: bi("CS dept.", "قسم CS"), at: [130, 116], tone: "slate" },
    { id: "math", label: bi("Math dept.", "قسم الرياضيات"), at: [410, 116], tone: "slate" },
    { id: "ai", label: "AI", at: [70, 216] },
    { id: "alg", label: "Algebra", at: [490, 216] },
    ...(network
      ? [{ id: "db", label: "DB", at: [280, 216] as Pt, tone: "gold" as const }]
      : [
          { id: "db", label: "DB", at: [190, 216] as Pt },
          { id: "calc", label: "Calculus", at: [370, 216] as Pt },
        ]),
  ];
  const at = (id: string) => nodes.find((n) => n.id === id)!.at;
  const edges: [string, string][] = network
    ? [["root", "cs"], ["root", "math"], ["cs", "ai"], ["cs", "db"], ["math", "db"], ["math", "alg"]]
    : [["root", "cs"], ["root", "math"], ["cs", "ai"], ["cs", "db"], ["math", "calc"], ["math", "alg"]];
  const W = 110;
  const H = 40;
  return (
    <Svg>
      {edges.map(([a, b], i) => {
        const p = at(a);
        const q = at(b);
        return <Arrow key={`${a}-${b}`} pts={[[p[0], p[1] + H / 2], [q[0], q[1] - H / 2 - 2]]} tone="slate" d={300 + i * 120} dur={360} />;
      })}
      {nodes.map((n, i) => (
        <Box key={n.id} x={n.at[0] - W / 2} y={n.at[1] - H / 2} w={W} h={H} label={n.label} tone={n.tone ?? "outline"} size={12} d={i * 90} />
      ))}
      <Text
        x={280}
        y={256}
        text={network ? bi("a graph: DB is linked to two departments", "رسم بياني: يرتبط DB بقسمين") : bi("a tree: one root, parents and children", "شجرة: جذر واحد وآباء وأبناء")}
        tone="muted"
        size={11.5}
        d={1300}
      />
    </Svg>
  );
}

function Relational() {
  const y = (r: number) => 86 + r * 24;
  return (
    <Svg>
      <Text x={140} y={36} text="COURSE" tone="heading" size={12} mono d={0} />
      <Table
        x={30}
        y={50}
        cols={["CNO", "TITLE", "DNO"]}
        cw={[60, 100, 60]}
        rows={[
          ["C1", "Databases", "1"],
          ["C2", "AI", "1"],
          ["C3", "Algebra", "2"],
        ]}
        cell={(_, c) => (c === 2 ? "gold" : undefined)}
        d={0}
      />
      <Text x={440} y={36} text="DEPARTMENT" tone="heading" size={12} mono d={200} />
      <Table
        x={360}
        y={50}
        cols={["DNO", "DNAME"]}
        cw={[60, 100]}
        rows={[
          ["1", "CS"],
          ["2", "Math"],
        ]}
        cell={(_, c) => (c === 0 ? "gold" : undefined)}
        d={200}
      />
      <Arrow pts={[[250, y(0)], [358, y(0)]]} tone="gold" dashed head={false} d={900} />
      <Arrow pts={[[250, y(1)], [358, y(0)]]} tone="gold" dashed head={false} d={1050} />
      <Arrow pts={[[250, y(2)], [358, y(1)]]} tone="gold" dashed head={false} d={1200} />
      <Text x={304} y={170} text={bi("linked by equal values", "مرتبطة بقيم متساوية")} tone="gold" size={11.5} d={1300} />
      <Box x={40} y={196} w={480} h={66} r={10} tone="outline" d={1500} />
      <Text x={56} y={218} text="SELECT TITLE FROM COURSE C, DEPARTMENT D" anchor="start" mono size={11.5} tone="heading" d={1600} />
      <Text x={56} y={240} text="WHERE C.DNO = D.DNO AND D.DNAME = 'CS';  →  Databases, AI" anchor="start" mono size={11.5} tone="heading" d={1700} />
    </Svg>
  );
}

function ObjectModel() {
  return (
    <Svg>
      <Box x={60} y={30} w={210} h={40} r={0} label="Student" mono tone="navy" d={0} />
      <Box x={60} y={70} w={210} h={70} r={0} tone="outline" d={200} />
      <Text x={76} y={92} text="name : String" anchor="start" mono size={12} d={300} />
      <Text x={76} y={118} text="gpa  : Decimal" anchor="start" mono size={12} d={400} />
      <Box x={60} y={140} w={210} h={84} r={0} tone="slate" d={600} />
      <Text x={76} y={164} text="enroll(course)" anchor="start" mono size={12} d={700} />
      <Text x={76} y={190} text="transcript()" anchor="start" mono size={12} d={800} />
      <Arrow pts={[[324, 105], [276, 105]]} tone="faint" d={500} />
      <Text x={336} y={105} text={bi("attributes", "السمات")} anchor="start" tone="muted" size={11.5} d={500} />
      <Arrow pts={[[324, 182], [276, 182]]} tone="faint" d={900} />
      <Text x={336} y={182} text={bi("methods", "الدوال")} anchor="start" tone="muted" size={11.5} d={900} />
      <Text x={455} y={36} text={bi("Object-relational", "الكائني العلائقي")} tone="heading" size={12} d={1200} />
      <Table
        x={400}
        y={62}
        cols={["NAME", "GPA"]}
        cw={55}
        rows={[
          ["Sara", "3.6"],
          ["Omar", "3.1"],
        ]}
        d={1300}
      />
      <Chip x={455} y={160} text="+ enroll()" tone="gold" center d={1700} />
      <Text x={455} y={212} text={bi("features of both models", "خصائص النموذجين")} tone="muted" size={11} d={1800} />
    </Svg>
  );
}

const ITEM_A = ["<student>", "  <name>Sara</name>", "  <phone>0100</phone>", "  <phone>0111</phone>", "</student>"];
const ITEM_B = ["<student>", "  <name>Omar</name>", "  <email>omar@cs</email>", "</student>"];

function Semi({ control }: { control: string }) {
  if (control === "rdf") {
    const n = { book: [280, 136] as Pt, a: [96, 56] as Pt, b: [96, 216] as Pt, p: [470, 136] as Pt };
    return (
      <Svg>
        <Box x={n.book[0] - 64} y={n.book[1] - 20} w={128} h={40} label="Databases" mono tone="gold" d={0} />
        <Box x={n.a[0] - 56} y={n.a[1] - 18} w={112} h={36} label="Sara" mono tone="slate" d={200} />
        <Box x={n.b[0] - 56} y={n.b[1] - 18} w={112} h={36} label="Omar" mono tone="slate" d={350} />
        <Box x={n.p[0] - 56} y={n.p[1] - 18} w={112} h={36} label="Room 5" mono tone="slate" d={500} />
        <Arrow pts={[[152, 70], [218, 118]]} tone="navy" d={700} label="takes" labelAt={[160, 104]} labelTone="heading" />
        <Arrow pts={[[152, 202], [218, 154]]} tone="navy" d={900} label="takes" labelAt={[160, 168]} labelTone="heading" />
        <Arrow pts={[[344, 136], [412, 136]]} tone="navy" d={1100} label="meets in" labelAt={[378, 120]} labelTone="heading" />
        <Text x={280} y={256} text="(Sara, takes, Databases)" mono size={11.5} tone="muted" d={1400} />
      </Svg>
    );
  }
  const line = (text: string, i: number, x: number, key: string, hi: boolean) => <Text key={key} x={x} y={62 + i * 24} text={text} anchor="start" mono size={11.5} tone={hi ? "gold" : "heading"} d={200 + i * 150} />;
  return (
    <Svg>
      <Box x={20} y={40} w={250} h={140} r={10} tone="outline" d={0} />
      {ITEM_A.map((t, i) => line(t, i, 34, `a${i}`, t.includes("phone")))}
      <Box x={290} y={40} w={250} h={140} r={10} tone="outline" d={600} />
      {ITEM_B.map((t, i) => line(t, i, 304, `b${i}`, t.includes("email")))}
      <Chip x={145} y={208} text={bi("two phones", "رقما هاتف")} tone="gold" center d={1200} />
      <Chip x={415} y={208} text={bi("an email, no phone", "بريد بلا هاتف")} tone="gold" center d={1350} />
      <Text x={280} y={252} text={bi("same type, different attributes", "النوع نفسه بسمات مختلفة")} tone="muted" size={11.5} d={1500} />
    </Svg>
  );
}

export const Scene = sceneSet<PanelIdOf<typeof evolution>>({
  timeline: Timeline,
  "tree-graph": TreeGraph,
  relational: Relational,
  object: ObjectModel,
  semi: Semi,
});
