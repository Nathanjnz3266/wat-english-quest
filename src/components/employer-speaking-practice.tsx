"use client";

import { useState } from "react";
import { employerSpeakingQuestions } from "../data/employer-speaking-questions";

type Props = { chapterId: number; onComplete: () => void };
export default function EmployerSpeakingPractice({ chapterId, onComplete }: Props) {
  const [checked, setChecked] = useState(false);
  const questions = employerSpeakingQuestions[chapterId - 1] ?? [];
  const [active, setActive] = useState(0);
  const speak = (text: string) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.88;
    window.speechSynthesis.speak(utterance);
  };
  const current = questions[active];
  return <section className="guided-speaking-practice">
    <div className="guided-practice-heading"><span>LISTEN · REPEAT · PRACTISE</span><h4>Speaking practice — your own pace</h4><p>ฟังคำถามและตัวอย่างแนวทาง จากนั้นลองพูดตามด้วยตัวเอง ไม่บันทึกเสียงและไม่มีการตรวจจับหรือให้คะแนนเสียงพูด</p></div>
    <div className="guided-practice-question">
      <div className="guided-practice-progress"><span>QUESTION {active + 1} / {questions.length}</span><span>SELF-PRACTICE</span></div>
      <h5>{current.question}</h5><p>{current.thai}</p>
      <button type="button" className="audio-button" onClick={() => speak(current.question)}>▶ Listen to question</button>
      <div className="guided-practice-tip"><b>YOUR SPEAKING TIP</b><p>{current.tip}</p></div>
      <div className="guided-practice-controls"><button type="button" className="secondary-button" disabled={active === 0} onClick={() => setActive(v => v - 1)}>← Previous</button><button type="button" className="primary-button" disabled={active === questions.length - 1} onClick={() => setActive(v => v + 1)}>Next question →</button></div>
    </div>
    <label className="guided-practice-check"><input type="checkbox" checked={checked} onChange={e => setChecked(e.target.checked)} /><span><b>I practised speaking aloud</b><small>ฉันลองพูดตอบคำถามด้วยตัวเองแล้ว</small></span></label>
    <button type="button" className="primary-button" disabled={!checked} onClick={onComplete}>Complete speaking practice →</button>
  </section>;
}
