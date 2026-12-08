"use client";

import { useState } from "react";
import { employerSections } from "../data/course";

type Props = { completed: number[]; selected?: number; onSelect: (chapterId: number) => void };

function point(angle: number, radius: number) {
  const radians = (angle - 90) * Math.PI / 180;
  return { x: 160 + radius * Math.cos(radians), y: 160 + radius * Math.sin(radians) };
}
function segmentPath(start: number, end: number) {
  const outerStart = point(start, 142), outerEnd = point(end, 142);
  const innerEnd = point(end, 88), innerStart = point(start, 88);
  return `M ${outerStart.x} ${outerStart.y} A 142 142 0 0 1 ${outerEnd.x} ${outerEnd.y} L ${innerEnd.x} ${innerEnd.y} A 88 88 0 0 0 ${innerStart.x} ${innerStart.y} Z`;
}

export default function EmployerChapterWheel({ completed, selected, onSelect }: Props) {
  const [hovered, setHovered] = useState(1);
  const isDone = (id: number) => completed.includes(100 + id);
  const isOpen = (id: number) => id === 1 || isDone(id - 1);
  const active = employerSections.find((chapter) => chapter.id === hovered) ?? employerSections[0];
  const count = employerSections.filter((chapter) => isDone(chapter.id)).length;

  return (
    <section className="employer-wheel-layout" aria-label="Employer Interview Bootcamp chapters">
      <div className="employer-wheel-wrap">
        <svg className="employer-chapter-wheel" viewBox="0 0 320 320" role="group" aria-label="Seven chapter learning wheel">
          {employerSections.map((chapter, index) => {
            const start = index * (360 / 7) + 2.2;
            const end = (index + 1) * (360 / 7) - 2.2;
            const done = isDone(chapter.id);
            const available = isOpen(chapter.id);
            const focused = hovered === chapter.id || selected === chapter.id;
            const mid = (start + end) / 2;
            const label = point(mid, 115);
            return (
              <g key={chapter.id}
                className={`employer-wheel-segment ${done ? "done" : available ? "available" : "locked"} ${focused ? "focused" : ""}`}
                onMouseEnter={() => setHovered(chapter.id)}
                onFocus={() => setHovered(chapter.id)}
              >
                <path d={segmentPath(start, end)} role="button" tabIndex={available ? 0 : -1}
                  aria-label={`Chapter ${chapter.id}: ${chapter.title}. ${done ? "Completed" : available ? "Available" : "Locked"}`}
                  aria-disabled={!available}
                  onClick={() => available && onSelect(chapter.id)}
                  onKeyDown={(event) => { if (available && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); onSelect(chapter.id); } }}
                />
                <text x={label.x} y={label.y + 5} textAnchor="middle" aria-hidden="true">{done ? "✓" : String(chapter.id).padStart(2, "0")}</text>
              </g>
            );
          })}
          <circle className="employer-wheel-center" cx="160" cy="160" r="78" />
          <text className="employer-wheel-center-kicker" x="160" y="145" textAnchor="middle">YOUR PROGRESS</text>
          <text className="employer-wheel-center-count" x="160" y="178" textAnchor="middle">{count}<tspan> / 7</tspan></text>
          <text className="employer-wheel-center-label" x="160" y="198" textAnchor="middle">CHAPTERS</text>
        </svg>
        <div className="employer-wheel-legend"><span><i className="legend-done" /> Completed</span><span><i className="legend-open" /> Available</span><span><i className="legend-locked" /> Locked</span></div>
      </div>
      <aside className="employer-wheel-summary" aria-live="polite">
        <span className="employer-wheel-summary-index">CHAPTER {String(active.id).padStart(2, "0")} · {active.minutes} MIN</span>
        <h4>{active.title}</h4>
        <p>{active.goal}</p>
        <div className="employer-wheel-outcomes"><b>WHAT YOU WILL LEARN</b>{active.topics.map((topic) => <span key={topic}>✦ {topic}</span>)}</div>
        <div className="employer-wheel-summary-footer">
          <span className={isDone(active.id) ? "status-done" : isOpen(active.id) ? "status-open" : "status-locked"}>{isDone(active.id) ? "✓ COMPLETED" : isOpen(active.id) ? "● AVAILABLE" : "🔒 COMPLETE THE PREVIOUS CHAPTER"}</span>
          <button type="button" disabled={!isOpen(active.id)} onClick={() => onSelect(active.id)}>{isDone(active.id) ? "Review chapter →" : "Start chapter →"}</button>
        </div>
      </aside>
    </section>
  );
}
