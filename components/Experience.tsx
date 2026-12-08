"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

type Entry = {
  name: string;
  /** Small logo in public/logos, shown beside the name. */
  logo?: string;
  role: string;
  dates: string;
  notes: string[];
};

const entries: Entry[] = [
  {
    name: "SMK Sultan Omar",
    logo: "/logos/smk.jpg",
    role: "high school · science stream",
    dates: "2017 – 2021",
    notes: ["SPM 10A+.", "School Prefect"],
  },
  {
    name: "JPA Scholar",
    logo: "/logos/jpa.png",
    role: "LSPM full scholarship recipient",
    dates: "2022",
    notes: [
      "Awarded for outstanding academic performance and leadership potential.",
      "Maintained high academic results throughout the degree.",
    ],
  },
  {
    name: "Sunway College",
    logo: "/logos/sunway.png",
    role: "monash university foundation year",
    dates: "2022 – 2023",
    notes: ["Math, ICT, Physics and English.", "CGPA 4.00 / 4.00.", "Full scholarship."],
  },
  {
    name: "Monash University",
    logo: "/logos/monash.png",
    role: "bachelor of computer science",
    dates: "2023 – 2026",
    notes: ["CGPA 3.95 / 4.00 First Class Honours.", "Student Mentor of School of IT", "Full scholarship."],
  },
  {
    name: "Ant International",
    logo: "/logos/ant.png",
    role: "SRE intern · fund risk",
    dates: "nov 2025 – feb 2026",
    notes: [
      "Tuned Hong Kong risk-check rules, reducing unnecessary alerts.",
      "Migrated 50+ SQL rules to Java Spring Boot.",
      "Built an AI-assisted migration workflow with MCP + ReAct agents.",
    ],
  },
];

/** A text-only career index: pick an entry on the left, read it on the right. */
export default function Experience() {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const entry = entries[current];

  // Up/down (or left/right) moves through the list, as in any set of tabs.
  const onKey = (event: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    let next: number;
    if (step) next = (current + step + entries.length) % entries.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = entries.length - 1;
    else return;
    event.preventDefault();
    setCurrent(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="xp">
      <h2 className="xp-title">Experiences</h2>

      <div className="xp-body">
        <div className="xp-list" role="tablist" aria-label="Experiences" aria-orientation="vertical" onKeyDown={onKey}>
          {entries.map((e, i) => (
            <button
              key={e.name}
              ref={(node) => {
                tabs.current[i] = node;
              }}
              type="button"
              role="tab"
              id={`xp-tab-${i}`}
              aria-selected={i === current}
              aria-controls="xp-panel"
              tabIndex={i === current ? 0 : -1}
              className="xp-row"
              onClick={() => setCurrent(i)}
            >
              <span className="xp-row-name">{e.name}</span>
              <span className="xp-row-arrow" aria-hidden="true">→</span>
            </button>
          ))}
        </div>

        <div className="xp-panel" id="xp-panel" role="tabpanel" aria-labelledby={`xp-tab-${current}`}>
          {/* Keyed by entry, so the text rises in each time it changes. */}
          <div key={current} className="xp-detail is-in">
            <h3 className="xp-name">
              {entry.logo && <Image className="xp-logo" src={entry.logo} alt="" width={64} height={64} />}
              <span>{entry.name}</span>
            </h3>
            <p className="xp-role">{entry.role}</p>
            <p className="xp-dates">{entry.dates}</p>
            <ul className="xp-notes">
              {entry.notes.map((note, i) => (
                <li key={note} style={{ "--k": i } as CSSProperties}>{note}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
