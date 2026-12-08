"use client";
import { useState } from "react";
import { skillGates, skillTests } from "../data/course";

type Skill = "reading" | "listening";
type Props = {
  completedChapters: number;
  scores: Partial<Record<Skill, number>>;
  speakingDone: boolean;
  onScore: (skill: Skill, score: number) => void;
  onSpeakingComplete: () => void;
  speak: (text: string) => void;
};
export default function SkillAssessmentPanel({completedChapters,scores,speakingDone,onScore,onSpeakingComplete,speak}:Props) {
  const [skill,setSkill]=useState<Skill>("reading");
  const [index,setIndex]=useState(0);
  const [answers,setAnswers]=useState<number[]>([]);
  const [result,setResult]=useState<number|null>(null);
  const [showSpeaking,setShowSpeaking]=useState(false);
  const [promptIndex,setPromptIndex]=useState(0);
  const [practised,setPractised]=useState<number[]>([]);
  const questions=skillTests[skill];
  const prompts=[
    {phase:"WEEKS 1–3 · ENGLISH FOUNDATIONS",q:"Could you introduce yourself?",th:"ช่วยแนะนำตัวเองได้ไหม",model:"Hello, my name is ___. I am from Thailand. I am a university student."},
    {phase:"WEEKS 4–6 · PERSONAL & ACADEMIC PROFILE",q:"What are you studying, and why did you choose it?",th:"คุณเรียนอะไร และทำไมถึงเลือกสาขานี้",model:"I study ___. I chose this major because I am interested in ___."},
    {phase:"WEEKS 7–9 · J-1 PROGRAM KNOWLEDGE",q:"Why do you want to join the Summer Work Travel program?",th:"ทำไมคุณอยากเข้าร่วมโครงการ Summer Work Travel",model:"I want to improve my English, experience American culture, and meet people from different backgrounds."},
    {phase:"WEEKS 7–9 · PROGRAM & EMPLOYER",q:"Where will you work, and what will your duties be?",th:"คุณจะทำงานที่ไหน และมีหน้าที่อะไร",model:"I will work at ___. My main duties will be ___."},
    {phase:"WEEKS 10–12 · VISA INTERVIEW READY",q:"What will you do after the program ends?",th:"คุณจะทำอะไรหลังโครงการสิ้นสุด",model:"After the program, I will return to Thailand and ___."}
  ];
  const start=(next:Skill)=>{setSkill(next);setIndex(0);setAnswers([]);setResult(null);};
  const submit=()=>{const score=Math.round(answers.filter((a,i)=>a===questions[i].correct).length/questions.length*100);setResult(score);onScore(skill,score);};
  const choose=(i:number)=>setAnswers(old=>{const n=[...old];n[index]=i;return n;});
  const prompt=prompts[promptIndex];
  const markPrompt=()=>setPractised(old=>old.includes(promptIndex)?old.filter(x=>x!==promptIndex):[...old,promptIndex]);
  return <section className="course-section skill-assessment-page">
    <div className="course-intro skill-intro"><div><p className="eyebrow">12-WEEK J-1 ENGLISH ROADMAP</p><h2>English Skill Assessment</h2><p>ประเมินทักษะที่จำเป็นต่อ Work & Travel USA ตลอดหลักสูตร 3 เดือน โดยแยกการทดสอบ Reading / Listening ออกจาก Speaking Practice ที่ผู้เรียนฝึกเอง</p></div><div className="course-progress-badge"><b>12</b><small>Weeks · 3 months</small></div></div>
    <div className="skill-roadmap-strip">{[{n:"01",w:"WEEKS 1–3",t:"English Foundations",d:"คำศัพท์พื้นฐาน ประโยคง่าย และอ่านประกาศสั้น ๆ"},{n:"02",w:"WEEKS 4–6",t:"Personal & Academic",d:"ข้อมูลส่วนตัว การเรียน และการฟังบทสนทนา"},{n:"03",w:"WEEKS 7–9",t:"J-1 Program Knowledge",d:"โครงการ นายจ้าง Job Offer และข้อมูลการทำงาน"},{n:"04",w:"WEEKS 10–12",t:"Visa Interview Ready",d:"เอกสาร คำถามสัมภาษณ์ และการตอบอย่างชัดเจน"}].map(x=><article key={x.n}><span>{x.n}</span><small>{x.w}</small><b>{x.t}</b><p>{x.d}</p></article>)}</div>
    <div className="skill-test-grid skill-test-grid-refined">
      {(["reading","listening"] as Skill[]).map(s=><article className="skill-test-card" key={s}><div className="skill-icon">{s==="reading"?"Aa":"♫"}</div><p className="eyebrow">KNOWLEDGE CHECK</p><h3>{s==="reading"?"Reading":"Listening"}</h3><p>{s==="reading"?"อ่านประกาศ ตารางงาน Job Offer และคำแนะนำด้านความปลอดภัย":"ฟังเวลา สถานที่ คำสั่งจากหัวหน้างาน และบทสนทนาในที่ทำงาน"}</p><div className="gate-info"><span>Unlock requirement</span><b>{skillGates[s]} J-1 chapters completed</b></div>{scores[s]!==undefined&&<div className="assessment-result">Latest score <b>{scores[s]}%</b></div>}<button className="primary-button full" disabled={completedChapters<skillGates[s]} onClick={()=>start(s)}>{completedChapters<skillGates[s]?"🔒 Complete more chapters":"Start assessment →"}</button></article>)}
      <article className="skill-test-card skill-speaking-card"><div className="skill-icon">◖</div><p className="eyebrow">GUIDED SELF-PRACTICE</p><h3>Speaking Practice</h3><p>ฟังคำถามและตัวอย่างคำตอบภาษาอังกฤษ แล้วพูดตามด้วยตัวเอง ไม่มีการอัดเสียง ตรวจจับเสียง หรือให้คะแนนการพูด</p><div className="gate-info"><span>Practice plan</span><b>5 prompts · 12-week course</b></div><div className="assessment-result">{speakingDone?"✓ Practice completed":"Listen · Repeat · Speak aloud"}</div><button className="primary-button full" onClick={()=>setShowSpeaking(v=>!v)}>{showSpeaking?"Close practice":"Start speaking practice →"}</button></article>
    </div>
    {showSpeaking&&<div className="j1-speaking-practice"><div className="j1-speaking-intro"><span>12-WEEK SPEAKING ROUTINE</span><h3>Listen first. Then speak in your own words.</h3><p>ไม่มีการอัดเสียง ไม่มี Speech Recognition และไม่มี AI ตรวจคำตอบ</p><div className="j1-speaking-progress"><span style={{width:practised.length/prompts.length*100+"%"}}/></div><small>{practised.length} / {prompts.length} prompts practised</small></div><div className="j1-speaking-phase">{prompt.phase}</div><article className="j1-speaking-prompt"><span>QUESTION {promptIndex+1} / {prompts.length}</span><h4>{prompt.q}</h4><p>{prompt.th}</p><button className="audio-button" onClick={()=>speak(prompt.q)}>▶ Listen to question</button><div className="j1-speaking-model"><small>BEGINNER MODEL ANSWER</small><p>{prompt.model}</p><button className="audio-button" onClick={()=>speak(prompt.model)}>♫ Play model answer</button></div><label className="j1-speaking-done"><input type="checkbox" checked={practised.includes(promptIndex)} onChange={markPrompt}/><span>I have spoken this answer aloud</span></label></article><div className="j1-speaking-controls"><button className="secondary-button" disabled={!promptIndex} onClick={()=>setPromptIndex(v=>v-1)}>← Previous</button><button className="primary-button" disabled={promptIndex===prompts.length-1} onClick={()=>setPromptIndex(v=>v+1)}>Next prompt →</button></div><button className="primary-button" disabled={practised.length!==prompts.length} onClick={()=>{onSpeakingComplete();setShowSpeaking(false);}}>Finish guided practice →</button></div>}
    {result!==null&&<div className="assessment-result-panel"><h3>{skill} assessment complete</h3><b>{result}%</b><p>คะแนนจากแบบฝึกในเว็บไซต์ ไม่ใช่ใบรับรอง CEFR อย่างเป็นทางการ</p><button className="secondary-button" onClick={()=>setResult(null)}>Close results</button></div>}
    {result===null&&completedChapters>=skillGates[skill]&&<div className="exercise-panel assessment-panel"><span className="exercise-type">{skill.toUpperCase()} · QUESTION {index+1}/{questions.length}</span><h3>{questions[index].q}</h3>{skill==="listening"&&<button className="audio-button" onClick={()=>speak("audio" in questions[index]?questions[index].audio:"")}>▶ Play audio</button>}<div className="choice-list">{(questions[index].a??[]).map((a:string,i:number)=><button key={a} className={answers[index]===i?"choice selected-choice":"choice"} onClick={()=>choose(i)}>{a}</button>)}</div><button className="primary-button" disabled={answers[index]===undefined} onClick={()=>index<questions.length-1?setIndex(v=>v+1):submit()}>{index===questions.length-1?"Submit assessment":"Next question →"}</button></div>}
    {result===null&&completedChapters<skillGates[skill]&&<p className="hint-copy">Complete at least {skillGates[skill]} J-1 chapters to unlock Reading / Listening assessments. Speaking Practice is available separately without a microphone.</p>}
  </section>;
}
