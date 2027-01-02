"use client";

import type { programs } from "@/lib/walkthroughs/databases/lecture-01";
import type { PanelIdOf } from "@/lib/widgets/walkthrough";
import { bi } from "../../../../types";
import { Arrow, Box, Mark, Svg, Table, Text, Token } from "../../../primitives";
import { sceneSet } from "../../../scene-set";

const RECORDS: [string, string][] = [
  ["Sara", "3.6"],
  ["Omar", "3.1"],
  ["Mona", "3.8"],
  ["Ali", "2.9"],
];

function Declarative({ control }: { control: string }) {
  if (control === "loop") {
    const code = ["f = open('students')", "for rec in f:", "    if rec.gpa >= 3.5:", "        print(rec.name)", "f.close()"];
    return (
      <Svg>
        <Text x={170} y={18} text={bi("You write how to get it", "تكتب كيف تحصل عليه")} tone="heading" size={12.5} d={0} />
        <Box x={20} y={44} w={300} h={168} r={10} tone="outline" d={0} />
        {code.map((line, i) => (
          <Text key={i} x={36} y={70 + i * 28} text={line} anchor="start" mono size={12} tone={i === 1 || i === 2 ? "gold" : "heading"} d={150 + i * 150} />
        ))}
        {RECORDS.map(([name, gpa], i) => (
          <Box key={name} x={376} y={44 + i * 44} w={130} h={34} r={6} label={`${name}  ${gpa}`} mono tone="outline" d={300 + i * 100} />
        ))}
        <Token pts={[[364, 61], [364, 105], [364, 149], [364, 193]]} d={1200} dur={2000} />
        {RECORDS.map(([name, gpa], i) => (
          <Mark key={name} x={522} y={61 + i * 44} ok={Number(gpa) >= 3.5} d={1300 + i * 600} />
        ))}
        <Text x={170} y={244} text={bi("every step is spelled out by hand", "كل خطوة مكتوبة يدويًا")} tone="muted" size={11.5} d={3500} />
      </Svg>
    );
  }
  return (
    <Svg>
      <Text x={170} y={18} text={bi("You write what you want", "تكتب ما تريد")} tone="heading" size={12.5} d={0} />
      <Box x={20} y={44} w={300} h={66} r={10} tone="outline" d={0} />
      <Text x={36} y={68} text="SELECT name FROM student" anchor="start" mono size={12.5} tone="heading" d={150} />
      <Text x={36} y={90} text="WHERE gpa >= 3.5;" anchor="start" mono size={12.5} tone="heading" d={300} />
      <Arrow pts={[[320, 77], [376, 77]]} tone="gold" d={600} />
      <Box x={380} y={46} w={150} h={62} label="DBMS" sub={bi("decides how", "يقرر الكيفية")} tone="navy" d={700} />
      <Arrow pts={[[455, 108], [455, 142]]} tone="gold" d={1100} />
      <Table
        x={395}
        y={146}
        cols={["NAME"]}
        cw={120}
        rows={[["Sara"], ["Mona"]]}
        d={1300}
      />
      <Text x={170} y={160} text={bi("the query compiler makes the plan", "يضع مترجم الاستعلامات الخطة")} tone="gold" size={12} d={1200} />
    </Svg>
  );
}

function Api() {
  const P = 110;
  const D = 450;
  const msgs: { label: string; to: boolean }[] = [
    { label: "connect", to: true },
    { label: "connected", to: false },
    { label: "send: SELECT name FROM student …", to: true },
    { label: "results: Sara, Mona", to: false },
    { label: "send: UPDATE student …", to: true },
    { label: "done", to: false },
  ];
  return (
    <Svg>
      <Box x={P - 80} y={2} w={160} h={40} label={bi("C or Java program", "برنامج C أو Java")} tone="slate" d={0} />
      <Box x={D - 70} y={8} w={140} h={34} label="DBMS" tone="navy" d={100} />
      <Arrow pts={[[P, 42], [P, 274]]} tone="faint" dashed head={false} d={150} />
      <Arrow pts={[[D, 42], [D, 274]]} tone="faint" dashed head={false} d={150} />
      {msgs.map((m, i) => {
        const y = 78 + i * 36;
        const pts: [number, number][] = m.to ? [[P + 4, y], [D - 4, y]] : [[D - 4, y], [P + 4, y]];
        return (
          <g key={i}>
            <Arrow pts={pts} tone={m.to ? "gold" : "slate"} dashed={!m.to} d={300 + i * 280} dur={360} />
            <Text x={(P + D) / 2} y={y - 8} text={m.label} mono size={10.5} tone={m.to ? "heading" : "slate"} d={400 + i * 280} />
          </g>
        );
      })}
    </Svg>
  );
}

function Embedded() {
  const src = ["int main() {", "  EXEC SQL SELECT name", "    INTO :n FROM student", "    WHERE id = :id;", '  printf("%s", n);', "}"];
  const out = ["int main() {", "  call_db(query, …);", "  set_input(&id);", "  get_result(&n);", '  printf("%s", n);', "}"];
  return (
    <Svg>
      <Text x={115} y={14} text={bi("Your source", "شيفرتك المصدرية")} tone="heading" size={12} d={0} />
      <Box x={15} y={36} w={200} h={146} r={10} tone="outline" d={0} />
      {src.map((l, i) => (
        <Text key={i} x={26} y={56 + i * 22} text={l} anchor="start" mono size={10.5} tone={i >= 1 && i <= 3 ? "gold" : "heading"} d={100 + i * 100} />
      ))}
      <Arrow pts={[[215, 110], [236, 110]]} tone="gold" d={800} dur={200} />
      <Box x={238} y={84} w={100} h={52} label={bi("Pre-compiler", "المترجم الأولي")} tone="gold" d={900} />
      <Arrow pts={[[338, 110], [356, 110]]} tone="gold" d={1100} dur={200} />
      <Text x={452} y={14} text={bi("After pre-compiling", "بعد الترجمة الأولية")} tone="heading" size={12} d={1200} />
      <Box x={358} y={36} w={190} h={146} r={10} tone="outline" d={1200} />
      {out.map((l, i) => (
        <Text key={i} x={368} y={56 + i * 22} text={l} anchor="start" mono size={10.5} tone={i >= 1 && i <= 3 ? "slate" : "heading"} d={1300 + i * 100} />
      ))}
      <Arrow pts={[[452, 182], [452, 198]]} d={1900} dur={250} />
      <Box x={358} y={200} w={190} h={68} label={bi("C compiler", "مترجم C")} sub={bi("builds the program", "يبني البرنامج")} tone="slate" d={2000} />
      <Text x={115} y={214} text={bi("DML lines become procedure calls", "تصبح أسطر DML استدعاءات إجراءات")} tone="muted" size={11.5} d={1600} />
    </Svg>
  );
}

function Tiers({ control }: { control: string }) {
  const three = control === "three";
  return (
    <Svg>
      <Box x={60} y={10} w={440} h={three ? 104 : 108} r={14} tone="ghost" dashed d={0} />
      <Text x={74} y={28} text={bi("client", "العميل")} anchor="start" tone="muted" size={11.5} d={0} />
      <Box x={60} y={three ? 148 : 156} w={440} h={three ? 124 : 104} r={14} tone="ghost" dashed d={100} />
      <Text x={74} y={three ? 166 : 174} text={bi("server", "الخادم")} anchor="start" tone="muted" size={11.5} d={100} />
      <Box x={205} y={18} w={150} h={36} label={bi("user", "المستخدم")} tone="outline" d={200} />
      <Arrow pts={[[280, 54], [280, 68]]} both d={350} dur={200} />
      <Box x={205} y={70} w={150} h={38} label={three ? bi("application client", "عميل التطبيق") : bi("application", "التطبيق")} tone={three ? "slate" : "gold"} d={400} />
      <Arrow pts={[[280, 108], [280, three ? 156 : 186]]} both tone="gold" d={700} />
      <Text x={304} y={three ? 124 : 130} text={bi("network", "الشبكة")} anchor="start" tone="gold" size={11.5} d={800} />
      {three ? (
        <>
          <Box x={200} y={158} w={160} h={42} label={bi("application server", "خادم التطبيقات")} tone="gold" d={1000} />
          <Arrow pts={[[280, 200], [280, 218]]} both tone="gold" d={1250} dur={200} />
          <Box x={200} y={220} w={160} h={42} label={bi("database system", "نظام قاعدة البيانات")} tone="navy" d={1350} />
        </>
      ) : (
        <Box x={200} y={188} w={160} h={48} label={bi("database system", "نظام قاعدة البيانات")} tone="navy" d={1000} />
      )}
      <Token pts={three ? [[280, 89], [280, 179], [280, 241]] : [[280, 89], [280, 212]]} d={1700} dur={1300} />
    </Svg>
  );
}

export const Scene = sceneSet<PanelIdOf<typeof programs>>({
  tiers: Tiers,
  declarative: Declarative,
  api: Api,
  embedded: Embedded,
});
