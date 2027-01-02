"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, BookOpen, FileText } from "lucide-react";
import type { QaBank, QaDrillData, QaLecture, QaQuestion } from "@/lib/qa-schema";
import { QaDrill } from "./QaDrill";
import styles from "./FinalDrill.module.css";

/*
 * A final drill holds every past exam of a subject. It first asks how to sort the questions:
 * by lecture (a question asked in several exams appears once, most-asked first) or by exam
 * (each paper as it was). Each sort keeps its own progress in this browser.
 */

type Sort = "lecture" | "exam";

type Props = {
  drill: Pick<QaDrillData, "kicker" | "heading" | "lede" | "foot" | "banks" | "progressVersion"> & { lectures: QaLecture[] };
  questionCount: number;
  /** Prefix of the two localStorage keys */
  storageKey: string;
};

const keyFor = (storageKey: string, sort: Sort, version: number) => `${storageKey}:${sort}:v${version}`;

/** One bank per lecture, with each question once and a label saying which exams asked it. */
function byLecture(lectures: QaLecture[], exams: QaBank[]): QaBank[] {
  // Two doctors can have an exam in the same month: then the label needs the doctor too.
  const tagCount = new Map<string, number>();
  for (const exam of exams) tagCount.set(exam.tag, (tagCount.get(exam.tag) ?? 0) + 1);
  const label = (exam: QaBank) => ((tagCount.get(exam.tag) ?? 0) > 1 ? `${exam.tag} (${exam.name})` : exam.tag);

  const merged = new Map<string, { q: QaQuestion; exams: string[] }>();
  for (const exam of exams) {
    for (const q of exam.questions) {
      const id = q.id ?? `${exam.id}-${q.group}`;
      const seen = merged.get(id);
      if (!seen) merged.set(id, { q, exams: [label(exam)] });
      else if (!seen.exams.includes(label(exam))) seen.exams.push(label(exam));
    }
  }
  const all = [...merged.values()];
  return lectures
    .map((lecture) => ({
      ...lecture,
      questions: all
        .filter(({ q }) => q.lecture === lecture.id)
        .sort((a, b) => Number(a.q.kind === "open") - Number(b.q.kind === "open") || b.exams.length - a.exams.length)
        .map(({ q, exams: in_ }) => ({
          ...q,
          group: in_.length > 1 ? `Asked in ${in_.length} exams: ${in_.join(", ")}` : `${in_[0]} · ${q.group}`,
        })),
    }))
    .filter((bank) => bank.questions.length > 0);
}

/** How many questions are answered in a saved drill (a model answer that is only shown does not count). */
function savedCount(key: string): number {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "null");
    return Object.values(saved?.answers ?? {})
      .flatMap((bank) => Object.values(bank as Record<string, unknown>))
      .filter((v) => v !== "shown").length;
  } catch {
    return 0;
  }
}

export function FinalDrill({ drill, questionCount, storageKey }: Props) {
  const { banks: exams, lectures, progressVersion } = drill;
  const [sort, setSort] = useState<Sort | null>(null);
  const [saved, setSaved] = useState<Record<Sort, number>>({ lecture: 0, exam: 0 });
  const lectureBanks = useMemo(() => byLecture(lectures, exams), [lectures, exams]);

  // A link or a reload that names a lecture or an exam (#l3, #f25) opens it directly.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    if (lectures.some((l) => l.id === id)) setSort("lecture");
    else if (exams.some((e) => e.id === id)) setSort("exam");
  }, [lectures, exams]);

  useEffect(() => {
    if (sort) return;
    setSaved({ lecture: savedCount(keyFor(storageKey, "lecture", progressVersion)), exam: savedCount(keyFor(storageKey, "exam", progressVersion)) });
  }, [sort, storageKey, progressVersion]);

  function changeSort() {
    window.history.replaceState(window.history.state, "", window.location.pathname);
    setSort(null);
  }

  if (sort) {
    const lecture = sort === "lecture";
    return (
      <div>
        <div className={styles.sortBar}>
          <span>
            Sorted by <strong>{lecture ? "lecture" : "exam"}</strong>
          </span>
          <button type="button" className={styles.change} onClick={changeSort}>
            <ArrowLeft aria-hidden="true" /> Change sort
          </button>
        </div>
        <QaDrill
          key={sort}
          drill={{
            kicker: drill.kicker,
            heading: drill.heading,
            lede: lecture
              ? "Each question appears once under its lecture. The questions asked in the most exams come first."
              : "Each exam with its questions in the order of the paper.",
            foot: drill.foot,
            banksLabel: lecture ? "Lectures" : "Exams",
            unit: lecture ? "lectures" : "exams",
            banks: lecture ? lectureBanks : exams,
          }}
          storageKey={keyFor(storageKey, sort, progressVersion)}
        />
      </div>
    );
  }

  const placed = exams.reduce((n, exam) => n + exam.questions.length, 0);
  const choices = [
    {
      sort: "lecture" as const,
      Icon: BookOpen,
      title: "Sort by lecture",
      text: "Study one topic at a time. A repeated question appears once, and the most asked come first.",
      count: `${questionCount} questions · ${lectureBanks.length} lectures`,
      total: questionCount,
    },
    {
      sort: "exam" as const,
      Icon: FileText,
      title: "Sort by exam",
      text: "Solve one past paper at a time, in the order of the paper.",
      count: `${placed} questions · ${exams.length} exams`,
      total: placed,
    },
  ];

  return (
    <div>
      <p className="kicker">{drill.kicker}</p>
      <h2 className={styles.title}>{drill.heading}</h2>
      <p className={styles.lede}>{drill.lede}</p>
      <h3 className={styles.ask} id="final-sort">
        How do you want to sort the questions?
      </h3>
      <div className={styles.choices} role="group" aria-labelledby="final-sort">
        {choices.map(({ sort: value, Icon, title, text, count, total }) => (
          <button key={value} type="button" className={styles.choice} onClick={() => setSort(value)}>
            <span className={styles.icon} aria-hidden="true">
              <Icon />
            </span>
            <span className={styles.name}>{title}</span>
            <span className={styles.text}>{text}</span>
            <span className={styles.count}>{count}</span>
            {saved[value] > 0 ? (
              <span className={styles.saved}>
                Continue: {saved[value]} of {total} answered
              </span>
            ) : null}
          </button>
        ))}
      </div>
      <p className={styles.note}>You can change the sort at any time. Each one keeps its own progress in this browser.</p>
    </div>
  );
}
