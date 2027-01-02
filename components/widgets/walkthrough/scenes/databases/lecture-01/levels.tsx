"use client";

import type { levels } from "@/lib/walkthroughs/databases/lecture-01";
import type { PanelIdOf } from "@/lib/widgets/walkthrough";
import { bi } from "../../../../types";
import { Arrow, Box, Cylinder, Fade, Mark, Person, Svg, Table, Text, type Tone } from "../../../primitives";
import { sceneSet } from "../../../scene-set";

function Levels() {
  return (
    <Svg>
      {[150, 410].map((x, i) => (
        <g key={x}>
          <Person x={x} y={4} label="" d={i * 120} />
          <Box x={x - 62} y={50} w={124} h={42} label={bi("External view", "عرض خارجي")} tone="slate" d={150 + i * 120} />
          <Arrow pts={[[x, 94], [x < 280 ? 240 : 320, 116]]} both tone="gold" d={500 + i * 120} dur={300} />
        </g>
      ))}
      <Text x={280} y={70} text="…" tone="muted" size={18} d={300} />
      <Box x={180} y={118} w={200} h={42} label={bi("Conceptual schema", "المخطط المفاهيمي")} tone="navy" d={700} />
      <Arrow pts={[[280, 162], [280, 180]]} both tone="gold" d={900} dur={250} />
      <Box x={180} y={182} w={200} h={42} label={bi("Physical (internal) schema", "المخطط الفيزيائي (الداخلي)")} tone="gold" d={1000} />
      {[225, 280, 335].map((x, i) => (
        <Cylinder key={x} x={x - 20} y={238} w={40} h={36} tone="outline" d={1200 + i * 100} />
      ))}
      <Text x={394} y={134} text={bi("exactly one", "واحد بالضبط")} anchor="start" tone="muted" size={11} d={1400} />
      <Text x={394} y={198} text={bi("exactly one", "واحد بالضبط")} anchor="start" tone="muted" size={11} d={1400} />
      <Text x={488} y={64} text={bi("several", "عدة عروض")} anchor="start" tone="muted" size={11} d={1400} />
      <Text x={394} y={254} text={bi("stored database", "قاعدة البيانات المخزَّنة")} anchor="start" tone="muted" size={11} d={1400} />
    </Svg>
  );
}

const ORDER = ["Sara", "Omar", "Mona", "Ali"];

function Independence({ control }: { control: string }) {
  const after = control === "after";
  const records = after ? [...ORDER].sort() : ORDER;
  const target = records.indexOf("Omar");
  const y = (i: number) => 52 + i * 38;
  return (
    <Svg>
      <Box x={20} y={30} w={170} h={58} label={bi("Program", "البرنامج")} sub="get student 'Omar'" tone="slate" d={0} />
      <Arrow pts={[[190, 59], [228, 59]]} tone="gold" d={300} />
      <Box x={232} y={30} w={110} h={58} label="DBMS" tone="navy" d={150} />
      <Box x={380} y={14} w={164} h={254} r={14} tone="ghost" dashed d={200} />
      <Text x={462} y={30} text={bi("Stored records", "السجلات المخزَّنة")} tone="muted" size={11} d={200} />
      {records.map((r, i) => (
        <Box key={r} x={396} y={y(i)} w={132} h={30} r={6} label={r} mono tone={i === target ? "gold" : "outline"} d={300 + i * 100} />
      ))}
      {after ? <Box x={396} y={212} w={132} h={36} r={6} label="INDEX on NAME" mono tone="slate" d={800} /> : null}
      <Arrow pts={[[342, 74], [364, 74], [364, y(target) + 15], [394, y(target) + 15]]} tone="gold" d={after ? 1100 : 800} />
      <Fade d={after ? 1600 : 1300}>
        <Box x={40} y={112} w={130} h={36} label={bi("Omar found", "وُجد Omar")} tone="success" />
      </Fade>
      <Mark x={170} y={112} ok d={after ? 1700 : 1400} />
      <Text
        x={190}
        y={196}
        text={after ? bi("storage changed, program unchanged", "تغيّر التخزين ولم يتغير البرنامج") : bi("the program never sees storage", "البرنامج لا يرى التخزين أبدًا")}
        tone={after ? "success" : "muted"}
        size={12}
        d={after ? 1800 : 1500}
      />
    </Svg>
  );
}

const STUDENTS = [
  ["Sara", "CS", "3.6", "Giza"],
  ["Omar", "IS", "3.1", "Cairo"],
  ["Mona", "CS", "3.8", "Giza"],
];
const COLS = ["NAME", "MAJOR", "GPA", "ADDRESS"];
const WIDTHS = [76, 68, 56, 90];

function Views({ control }: { control: string }) {
  const visible = control === "library" ? [0, 3] : [0, 1, 2];
  const tone = (_: number, c: number): Tone => (visible.includes(c) ? "slate" : "muted");
  const vw = visible.map((c) => WIDTHS[c]);
  const vx = 280 - vw.reduce((s, v) => s + v, 0) / 2 + 30;
  return (
    <Svg>
      <Text x={285} y={16} text={bi("STUDENT, stored once", "STUDENT مخزَّن مرة واحدة")} tone="heading" size={12} d={0} />
      <Table x={140} y={38} cols={COLS} cw={WIDTHS} rows={STUDENTS} cell={tone} d={0} stagger={80} />
      <Text
        x={vx + vw.reduce((s, v) => s + v, 0) / 2}
        y={152}
        text={control === "library" ? bi("The library's view", "عرض المكتبة") : bi("The registrar's view", "عرض شؤون الطلاب")}
        tone="gold"
        size={12}
        d={600}
      />
      <Table
        x={vx}
        y={176}
        cols={visible.map((c) => COLS[c])}
        cw={vw}
        rows={STUDENTS.map((row) => visible.map((c) => row[c]))}
        head="gold"
        d={700}
        stagger={90}
      />
      <Person x={68} y={180} label={control === "library" ? bi("Librarian", "أمين المكتبة") : bi("Registrar", "شؤون الطلاب")} d={500} />
      <Arrow pts={[[94, 214], [vx - 6, 214]]} tone="gold" d={900} />
    </Svg>
  );
}

export const Scene = sceneSet<PanelIdOf<typeof levels>>({
  levels: Levels,
  independence: Independence,
  views: Views,
});
