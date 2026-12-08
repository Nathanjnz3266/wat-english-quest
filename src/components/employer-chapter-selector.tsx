"use client";

import { employerSections } from "../data/course";

type Props = { completed: number[]; onSelect: (chapterId: number) => void };

export default function EmployerChapterSelector({ completed, onSelect }: Props) {
  const isDone = (id: number) => completed.includes(100 + id) || (id === 1 && completed.includes(101));
  const count = employerSections.filter(chapter => isDone(chapter.id)).length;
  return (
    <section className="employer-chapter-select">
      <div className="employer-chapter-select-head">
        <div><p className="eyebrow">YOUR LEARNING PATH</p><h3>Choose a chapter</h3><p>Complete each chapter to unlock the next one. Follow the learning path in order.</p></div>
        <span>{count} / 7 COMPLETED</span>
      </div>
      <div className="employer-chapter-grid">
        {employerSections.map((chapter, index) => {
          const done = isDone(chapter.id);
          const available = index === 0 || isDone(index);
          return <button type="button" key={chapter.id} disabled={!available} onClick={() => onSelect(chapter.id)} className={"employer-chapter-card " + (done ? "is-complete" : available ? "is-unlocked" : "is-locked")}>
            <span className="employer-chapter-card-top"><span className="employer-chapter-card-number">{done ? "✓" : String(chapter.id).padStart(2, "0")}</span><span className="employer-chapter-card-status">{done ? "COMPLETED" : available ? "AVAILABLE" : "LOCKED"}</span></span>
            <b>{chapter.title}</b><p>{chapter.goal}</p>
            <span className="employer-chapter-card-footer"><small>{chapter.minutes} min · 12 lessons</small><strong>{done ? "Review chapter →" : available ? "Start chapter →" : "🔒 Complete previous chapter"}</strong></span>
          </button>;
        })}
      </div>
    </section>
  );
}
