"use client";

import { useCallback, useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";
import Image from "next/image";
import { chapters, employerSections, rankBands, skillGates, skillTests } from "../../data/course";
import ChapterLearningFlow from "../../components/chapter-learning-flow";
import LogoutButton from "../../components/logout-button";
import { employerQuestionBank, visaQuestionBank } from "../../data/interview-question-bank";
import researchSources from "../../data/research-sources.json";
import { rolePractice, workplaceScenarios } from "../../data/employer-scenarios";
import { employerLessonDetails } from "../../data/employer-course-content";

const employerQuestionCategories = [
 ["Preparation","Job fit","Availability","Salary & accommodation"],
 ["Self introduction","Personality","Strengths & weaknesses"],
 ["Motivation","Job fit","Hiring decision"],
 ["Teamwork","Problem solving"],
 ["Work experience","Strengths & weaknesses","Working conditions","Time management"],
 ["Communication","Customer service","Working conditions"],
 ["Hiring decision","Motivation","Availability","Salary & accommodation"]
];

type View = "home" | "courses" | "visa" | "employer" | "skills" | "tutor" | "profile" | "research" | "settings";
type Skill = "reading" | "listening" | "speaking";
type Message = { role: "assistant" | "user"; text: string };
type SkillQuestion = { q:string; a?:string[]; correct?:number; why?:string; audio?:string; rubric?:string };
type SpeechRecognitionEventLike = { results: ArrayLike<ArrayLike<{transcript:string}>> };
type SpeechRecognitionLike = { lang:string; interimResults:boolean; maxAlternatives:number; onstart?:()=>void; onresult?:(e:SpeechRecognitionEventLike)=>void; onerror?:()=>void; onend?:()=>void; start:()=>void };
type SpeechRecognitionWindow = Window & { SpeechRecognition?: new()=>SpeechRecognitionLike; webkitSpeechRecognition?: new()=>SpeechRecognitionLike };
type Progress = { completed: number[]; chapterScores: Record<number,number>; employerCompleted: number[]; xp: number; minutes: number; learningSeconds: number; answers: Record<string,string>; attempts: Record<string,number>; assessments: Partial<Record<Skill,number>>; seen: string[]; streak: number; lastDay: string; correctAnswers:number; wrongAnswers:number; achievements:string[]; equippedTitleId:string|null };
const initial: Progress = { completed: [], chapterScores: {}, employerCompleted: [], xp: 0, minutes: 0, learningSeconds: 0, answers: {}, attempts: {}, assessments: {}, seen: [], streak: 1, lastDay: "", correctAnswers:0, wrongAnswers:0, achievements:[], equippedTitleId:null };
type Achievement = {id:string;name:string;description:string;title:string;condition:(p:Progress)=>boolean};
const achievementDefinitions:Achievement[]=[
 {id:"first-chapter",name:"First Steps",description:"Complete your first J-1 chapter.",title:"Trail Starter",condition:p=>p.completed.length>=1},
 {id:"five-chapters",name:"Foundation Builder",description:"Complete five J-1 chapters.",title:"Word Builder",condition:p=>p.completed.length>=5},
 {id:"j1-finisher",name:"J-1 Journey Finisher",description:"Complete all 20 J-1 chapters.",title:"Visa Pathfinder",condition:p=>p.completed.length>=20},
 {id:"first-shift",name:"First Shift",description:"Finish your first Employer chapter.",title:"Team Player",condition:p=>p.employerCompleted.includes(101)},
 {id:"workplace-graduate",name:"Workplace Graduate",description:"Complete all 7 Employer Bootcamp chapters.",title:"Workplace Pro",condition:p=>[101,102,103,104,105,106,107].every(id=>p.employerCompleted.includes(id))},
 {id:"full-quest",name:"The Full Quest",description:"Complete all 27 chapters across both courses.",title:"Quest Champion",condition:p=>p.completed.length>=20&&[101,102,103,104,105,106,107].every(id=>p.employerCompleted.includes(id))},
 {id:"perfect-chapter",name:"Perfect Chapter",description:"Earn a 100% chapter score.",title:"Perfectionist",condition:p=>Object.values(p.chapterScores).some(v=>v>=100)},
 {id:"accuracy-ace",name:"Accuracy Ace",description:"Reach at least 90% accuracy across 20 graded answers.",title:"Sharp Mind",condition:p=>p.correctAnswers+p.wrongAnswers>=20&&p.correctAnswers/(p.correctAnswers+p.wrongAnswers)>=.9},
 {id:"steady-learner",name:"Steady Learner",description:"Spend five hours learning.",title:"Consistent Learner",condition:p=>p.minutes>=300},
 {id:"skill-collector",name:"Skill Collector",description:"Complete all three skill assessments.",title:"Skill Seeker",condition:p=>Object.keys(p.assessments).length>=3},
 {id:"mock-interview",name:"Interview Courage",description:"Complete five mock interview answers.",title:"Courageous Candidate",condition:p=>p.seen.filter(x=>x.startsWith("mock-")).length>=5}
];
const awardEligibleAchievements=(p:Progress):Progress=>{const ids=achievementDefinitions.filter(a=>a.condition(p)).map(a=>a.id);const next=[...new Set([...p.achievements,...ids])];return next.length===p.achievements.length?p:{...p,achievements:next};};
const phases = [
 {id:1,title:"Phase 1 · English Foundations",range:"Chapters 01–05",start:0,end:5,weeks:"Weeks 1–3",goal:"ปูพื้นฐานภาษาอังกฤษ การเรียงประโยค คำถาม และการแนะนำตัว"},
 {id:2,title:"Phase 2 · Personal & Academic Profile",range:"Chapters 06–10",start:5,end:10,weeks:"Weeks 4–6",goal:"พูดเกี่ยวกับการเรียน ครอบครัว ประสบการณ์ ตัวเลข และการฟังคำสั่ง"},
 {id:3,title:"Phase 3 · J-1 Program Knowledge",range:"Chapters 11–15",start:10,end:15,weeks:"Weeks 7–9",goal:"เข้าใจโครงการ J-1 นายจ้าง Job Offer แผนเดินทาง และหน้าที่ผู้เข้าร่วม"},
 {id:4,title:"Phase 4 · Visa Interview Ready",range:"Chapters 16–20",start:15,end:20,weeks:"Weeks 10–12",goal:"เตรียมเอกสาร อธิบายวัตถุประสงค์ แผนอนาคต และฝึกสัมภาษณ์เต็มรูปแบบ"}
];
const rankFor = (score:number) => rankBands.find(x => score >= x.min && score <= x.max) ?? rankBands[0];
const speak = (text:string) => { if (typeof window !== "undefined" && "speechSynthesis" in window) { window.speechSynthesis.cancel(); let rate=0.88; try { const settings=JSON.parse(localStorage.getItem("wat-quest-settings-v1")||"{}"); if(typeof settings.speechRate==="number") rate=settings.speechRate; } catch {} const utterance = new SpeechSynthesisUtterance(text); utterance.lang = "en-US"; utterance.rate = rate; window.speechSynthesis.speak(utterance); } };
function useProgress() {
 const [progress,setProgressState] = useState<Progress>(initial);
 const setProgress=useCallback<Dispatch<SetStateAction<Progress>>>((action)=>setProgressState(prev=>awardEligibleAchievements(typeof action==="function"?(action as (p:Progress)=>Progress)(prev):action)),[]);
 const [ready,setReady] = useState(false);
 // Hydrate browser-only progress after the first render to avoid server/client markup mismatch.
 // eslint-disable-next-line react-hooks/set-state-in-effect
 useEffect(()=>{ try { const raw=localStorage.getItem("wat-quest-progress-v2"); if(raw) { const saved=JSON.parse(raw); const merged={...initial,...saved}; merged.correctAnswers=Number(merged.correctAnswers)||0; merged.wrongAnswers=Number(merged.wrongAnswers)||0; merged.achievements=Array.isArray(merged.achievements)?merged.achievements:[]; merged.equippedTitleId=merged.equippedTitleId??null; merged.learningSeconds=Number.isFinite(merged.learningSeconds)?Math.max(0,merged.learningSeconds):Math.max(0,Number(merged.minutes)||0)*60; merged.minutes=Math.floor(merged.learningSeconds/60); if(!saved.chapterScores) merged.chapterScores=Object.fromEntries((saved.completed??[]).map((index:number)=>[index+1,100])); setProgress(merged); } } catch {} setReady(true); },[setProgress]);
 useEffect(()=>{ if(ready) localStorage.setItem("wat-quest-progress-v2",JSON.stringify(progress)); },[progress,ready]);
 return [progress,setProgress,ready] as const;
}
export default function Home() {
 const [progress,setProgress,ready] = useProgress();
 const [view,setView] = useState<View>("home");
 const learningTickRef=useRef(0);
 useEffect(()=>{
  if(!ready||(view!=="visa"&&view!=="employer"))return;
  const flushElapsed=()=>{
   if(!learningTickRef.current||document.visibilityState!=="visible")return;
   const now=Date.now();
   const elapsed=Math.floor((now-learningTickRef.current)/1000);
   if(elapsed>0)setProgress(p=>{const learningSeconds=p.learningSeconds+elapsed;return {...p,learningSeconds,minutes:Math.floor(learningSeconds/60)};});
   learningTickRef.current=now;
  };
  learningTickRef.current=document.visibilityState==="visible"?Date.now():0;
  const onVisibilityChange=()=>{
   if(document.visibilityState==="hidden"){flushElapsed();learningTickRef.current=0;}
   else learningTickRef.current=Date.now();
  };
  const timer=window.setInterval(flushElapsed,15000);
  document.addEventListener("visibilitychange",onVisibilityChange);
  return()=>{flushElapsed();window.clearInterval(timer);document.removeEventListener("visibilitychange",onVisibilityChange);learningTickRef.current=0;};
 },[ready,view,setProgress]);
 const [accountRole,setAccountRole] = useState<string>("learner");
 const [accountName,setAccountName] = useState<string>("");
 const [speechRate,setSpeechRate] = useState(0.88);
 const [reducedMotion,setReducedMotion] = useState(false);
 const [settingsReady,setSettingsReady] = useState(false);
 // eslint-disable-next-line react-hooks/set-state-in-effect
 useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem("wat-quest-settings-v1")||"{}");if(typeof saved.speechRate==="number")setSpeechRate(saved.speechRate);if(typeof saved.reducedMotion==="boolean")setReducedMotion(saved.reducedMotion);}catch{}setSettingsReady(true);},[]);
 useEffect(()=>{if(!settingsReady)return;localStorage.setItem("wat-quest-settings-v1",JSON.stringify({speechRate,reducedMotion}));document.documentElement.dataset.reducedMotion=reducedMotion?"true":"false";},[speechRate,reducedMotion,settingsReady]);
 useEffect(()=>{let active=true;fetch("/api/account",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(data=>{if(!active||!data)return;if(data.role)setAccountRole(data.role);const profile=data.profile??{};setAccountName(profile.display_name||profile.username||data.user?.email?.split("@")[0]||"Learner");}).catch(()=>{});return()=>{active=false;};},[]);
 const [activeChapter,setActiveChapter] = useState<number|null>(null);
 const [feedback,setFeedback] = useState("");
 const [employerSection,setEmployerSection] = useState(1);
 const [employerChapterSelected,setEmployerChapterSelected] = useState(false);
 const [employerLessonTab,setEmployerLessonTab] = useState<"lesson"|"answers"|"practice"|"questions"|"mock">("lesson");
 const [employerLessonIndex,setEmployerLessonIndex] = useState(0);
 const [employerMode,setEmployerMode] = useState<"learn"|"questions"|"mock">("learn");
 const [mockSet,setMockSet] = useState<string[]>([]);
 const [mockIndex,setMockIndex] = useState(0);
 const [mockAnswer,setMockAnswer] = useState("");
 const [skill,setSkill] = useState<Skill>("reading");
 const [assessmentIndex,setAssessmentIndex] = useState(0);
 const [assessmentAnswers,setAssessmentAnswers] = useState<number[]>([]);
 const [assessmentDone,setAssessmentDone] = useState(false);
 const [speakingRating,setSpeakingRating] = useState(6);
 const [speechText,setSpeechText] = useState("");
 const [speechStatus,setSpeechStatus] = useState("");
 const [messages,setMessages] = useState<Message[]>([{role:"assistant",text:"สวัสดีครับ! ผมเป็น English Practice Coach ช่วยฝึกประโยคพื้นฐาน อธิบายแกรมมาร์ และซ้อมตอบสัมภาษณ์ได้ ลองพิมพ์ประโยคภาษาอังกฤษที่อยากฝึกได้เลยครับ"}]);
 const [chatInput,setChatInput] = useState("");
 const [employerResponse,setEmployerResponse] = useState("");
 const [expandedQuestion,setExpandedQuestion] = useState<string|null>(null);
 const [researchTrack,setResearchTrack] = useState<"employer"|"visa">("employer");
 const completed = progress.completed;
 const completedAssessmentCount = Object.keys(progress.assessments).length;
 const assessmentTotal = (progress.assessments.reading ?? 0) + (progress.assessments.listening ?? 0) + (progress.assessments.speaking ?? 0);
 const assessmentLevelScore = completedAssessmentCount ? assessmentTotal/completedAssessmentCount : 0;
 const currentRank = rankFor(assessmentLevelScore);
 const chapter = activeChapter === null ? null : chapters[activeChapter];
 const totalProgress = Math.round(completed.length/chapters.length*100);
 const totalCourseChapters=chapters.length+employerSections.length;
 const completedCourseChapters=completed.length+progress.employerCompleted.length;
 const gradedAnswers=progress.correctAnswers+progress.wrongAnswers;
 const correctPercent=gradedAnswers?Math.round(progress.correctAnswers/gradedAnswers*100):0;
 const wrongPercent=gradedAnswers?100-correctPercent:0;
 const earnedAchievements=achievementDefinitions.filter(a=>progress.achievements.includes(a.id));
 const equippedTitle=achievementDefinitions.find(a=>a.id===progress.equippedTitleId&&progress.achievements.includes(a.id));
 const phaseScore = (phaseIndex:number) => { const phase=phases[phaseIndex]; const scores=Array.from({length:phase.end-phase.start},(_,offset)=>progress.chapterScores[phase.start+offset+1]??0); return Math.round(scores.reduce((sum,score)=>sum+score,0)/scores.length); };
 const phaseComplete = (phaseIndex:number) => { const phase=phases[phaseIndex]; const allDone=Array.from({length:phase.end-phase.start},(_,offset)=>completed.includes(phase.start+offset)).every(Boolean); return allDone && phaseScore(phaseIndex)>80; };
 const phaseUnlocked = (phaseIndex:number) => phaseIndex===0 || phaseComplete(phaseIndex-1);
 const unlockedChapter = (index:number) => { const phaseIndex=phases.findIndex(p=>index>=p.start && index<p.end); return phaseUnlocked(phaseIndex) && (index===0 || completed.includes(index-1)); };
 const questions: SkillQuestion[] = skill==="reading" ? skillTests.reading : skill==="listening" ? skillTests.listening : skillTests.speaking;
 const gateMet = progress.completed.length >= skillGates[skill];
 const startChapter = (index:number) => { if(!unlockedChapter(index)) return; setActiveChapter(index); setView("visa"); };
 const beginAssessment = () => { setAssessmentIndex(0); setAssessmentAnswers([]); setAssessmentDone(false); setSpeechText(""); setSpeakingRating(6); };
 const assessmentSubmit = () => {
  const score = skill==="speaking" ? speakingRating*10 : Math.round(assessmentAnswers.filter((a,i)=>a===(questions[i].correct ?? -1)).length / questions.length *100);
  setAssessmentDone(true);
  setProgress(p=>({...p,assessments:{...p.assessments,[skill]:score},xp:p.xp+Math.round(score/10)*5}));
 };
 const beginMock = () => { const chapterQuestions=employerQuestionBank.filter(q=>employerQuestionCategories[employerSection-1].includes(q.category)).map(q=>q.question); const pool=[...new Set([...employerSections[employerSection-1].prompts,...chapterQuestions])]; const unseen=pool.filter(q=>!progress.seen.includes("mock-"+q)); const selected=[...(unseen.length>=5?unseen:pool)].sort(()=>Math.random()-.5).slice(0,5); setMockSet(selected); setMockIndex(0); setMockAnswer(""); setEmployerLessonTab("mock"); };
 const submitMock = () => { if(!mockAnswer.trim()) return; setProgress(p=>({...p,seen:[...p.seen,"mock-"+mockSet[mockIndex]],xp:p.xp+5})); if(mockIndex<mockSet.length-1){setMockIndex(x=>x+1);setMockAnswer("");} else {setEmployerLessonTab("practice");setFeedback("Mock interview completed. Review your answers and practise again.");} };
 const sendChat = () => {
  const q=chatInput.trim(); if(!q) return;
  const lower=q.toLowerCase();
  let response="Good try! ลองใช้ประโยคสั้น ๆ ก่อนนะครับ: Subject + Verb + Object. พิมพ์ประโยคอีกครั้งได้เลย";
  if(lower.includes("why") || lower.includes("because")) response="คำถาม Why ถามเหตุผล ลองตอบด้วยโครงสร้าง: I want to ___ because ___. เช่น I want to improve my English because I want to communicate with people from different cultures.";
  else if(lower.includes("introduce") || lower.includes("name")) response="เริ่มแนะนำตัวแบบง่าย ๆ: Hello, my name is ___. I am a student at ___. My major is ___. เติมข้อมูลจริงของคุณลงในช่องว่างได้เลย";
  else if(lower.includes("grammar") || lower.includes("tense")) response="จำง่าย ๆ: Present = I work. Past = I worked. Future = I will work. ลองยกตัวอย่างของตัวเองหนึ่งประโยคครับ";
  else if(lower.includes("visa") || lower.includes("j-1")) response="สำหรับ J-1 ให้ตอบตามข้อมูลจริงและเอกสารของคุณเสมอ ผมช่วยฝึกภาษาและความเข้าใจได้ แต่ไม่สามารถรับรองผลวีซ่าแทนเจ้าหน้าที่ได้";
  else if(lower.includes("correct") || lower.includes("check")) response="ส่งประโยคที่ต้องการตรวจมาได้เลยครับ ผมจะช่วยดูไวยากรณ์และเสนอเวอร์ชันที่เป็นธรรมชาติมากขึ้น";
  setMessages(m=>[...m,{role:"user",text:q},{role:"assistant",text:response}]); setChatInput("");
 };
 const startSpeech = () => {
  const w=window as SpeechRecognitionWindow; const Recognition=w.SpeechRecognition||w.webkitSpeechRecognition;
  if(!Recognition){setSpeechStatus("เบราว์เซอร์นี้ยังไม่รองรับ Speech Recognition ลองใช้ Chrome เวอร์ชันล่าสุดหรือพิมพ์คำตอบแทน");return;}
  const rec=new Recognition(); rec.lang="en-US"; rec.interimResults=false; rec.maxAlternatives=1;
  rec.onstart=()=>setSpeechStatus("กำลังฟัง... พูดภาษาอังกฤษได้เลย");
  rec.onresult=(e:SpeechRecognitionEventLike)=>{setSpeechText(e.results[0][0].transcript);setSpeechStatus("รับเสียงแล้ว ลองฟังและตรวจข้อความด้านล่าง");};
  rec.onerror=()=>setSpeechStatus("ไม่สามารถรับเสียงได้ ลองอนุญาตไมโครโฟนและพูดอีกครั้ง");
  rec.onend=()=>{}; rec.start();
 };
 if(!ready) return <main className="loading-screen">Preparing your learning journey…</main>;
 return <main className="app-shell">
  <aside className="sidebar">
   <button className="brand" onClick={()=>{setView("home");setActiveChapter(null);}} aria-label="WAT English Quest home">
    <span className="brand-mark">WQ</span>
    <span className="brand-copy"><b>WAT English Quest</b><small>Learn · Practice · Grow</small></span>
    <span className="brand-status" aria-hidden="true"></span>
   </button>
   <div className="sidebar-section-heading"><span className="eyebrow sidebar-label">YOUR LEARNING</span><span className="sidebar-section-line"></span></div>
   <nav className="side-nav" aria-label="Main navigation">
    <button onClick={()=>{setView("home");setActiveChapter(null);}} className={view==="home"?"nav-link active":"nav-link"} aria-current={view==="home"?"page":undefined}>
     <span className="nav-icon">⌂</span><span className="nav-copy">Overview</span><span className="nav-indicator" aria-hidden="true"></span>
    </button>
    <button onClick={()=>{setView("courses");setActiveChapter(null);}} className={view==="courses"?"nav-link active":"nav-link"} aria-current={view==="courses"?"page":undefined}>
     <span className="nav-icon">▤</span><span className="nav-copy">Course</span><span className="nav-indicator" aria-hidden="true"></span>
    </button>
    <button onClick={()=>{setView("skills");setActiveChapter(null);}} className={view==="skills"?"nav-link active":"nav-link"} aria-current={view==="skills"?"page":undefined}>
     <span className="nav-icon">◎</span><span className="nav-copy">Skill assessments</span><span className="nav-indicator" aria-hidden="true"></span>
    </button>
    <button onClick={()=>{setView("research");setActiveChapter(null);}} className={view==="research"?"nav-link active":"nav-link"} aria-current={view==="research"?"page":undefined}>
     <span className="nav-icon">⌕</span><span className="nav-copy">Research & question bank</span><span className="nav-indicator" aria-hidden="true"></span>
    </button>
   </nav>
   <div className="sidebar-bottom-note"><span className="sidebar-bottom-mark">WQ</span><span><b>YOUR WAT JOURNEY</b><small>Build confidence. Go further.</small></span></div>
  </aside>
  <section className="main-content">
   <header className="topbar"><div className="mobile-brand"><span className="brand-mark">WQ</span><b>WAT English Quest</b></div><div className="page-heading"><p className="eyebrow">YOUR ENGLISH JOURNEY</p><h1>{view==="home"?"Your learning journey":view==="courses"?"All courses":view==="visa"?"J-1 Visa Journey":view==="employer"?"Employer Interview Bootcamp":view==="skills"?"English Skill Assessments":view==="tutor"?"Practice with your English Coach":view==="research"?"Interview Research Center":view==="settings"?"App settings":"Your learning profile"}</h1></div><div className="topbar-account-actions"><div className="topbar-account-identity"><span className="topbar-account-title">{equippedTitle?.title ?? "New Learner"}</span><span className="topbar-account-role">{accountRole}</span><strong className="topbar-account-name">{accountName || "Learner"}</strong></div><details className="account-menu"><summary className="account-menu-trigger" aria-label="Open account menu" title="Account menu"><Image src="/icons/person.svg" alt="" aria-hidden="true" width={22} height={22} priority/><span className="account-menu-chevron">⌄</span></summary><div className="account-menu-panel"><button type="button" onClick={e=>{setView("profile");(e.currentTarget.closest("details") as HTMLDetailsElement|null)?.removeAttribute("open");}}><span>◉</span> My profile</button><button type="button" onClick={e=>{setView("settings");(e.currentTarget.closest("details") as HTMLDetailsElement|null)?.removeAttribute("open");}}><span>⚙</span> App settings</button>{accountRole==="developer"&&<a href="/manage/roles"><span>♙</span> Role management</a>}<div className="account-menu-divider"/><LogoutButton/></div></details></div></header>
   {view==="courses" && <section className="course-catalog">
    <div className="course-catalog-intro"><p className="eyebrow">YOUR LEARNING LIBRARY</p><h2>Choose your next learning path</h2><p>Explore every course in one place and continue building confidence for your Work & Travel journey.</p></div>
    <div className="course-catalog-grid">
     <button className="course-catalog-card course-catalog-j1" onClick={()=>{setView("visa");setActiveChapter(null);}}>
      <div className="course-catalog-top"><span className="course-catalog-symbol">✦</span><span className="course-catalog-tag">12-WEEK COURSE</span></div>
      <div className="course-catalog-content"><span className="course-catalog-kicker">FOUNDATION TO INTERVIEW READY</span><h3>J-1 Visa Interview English</h3><p>Build everyday English, introduce your story, understand the J-1 program and practise confident visa interview answers.</p>
       <div className="course-catalog-meta"><span>20 chapters</span><span>·</span><span>3 months</span><span className="course-catalog-progress">{completed.length}/20 completed</span></div>
       <div className="course-catalog-track"><span style={{width:totalProgress+"%"}}/></div><span className="course-catalog-action">Explore course <b>→</b></span>
      </div>
     </button>
     <button className="course-catalog-card course-catalog-employer" onClick={()=>{setView("employer");setActiveChapter(null);}}>
      <div className="course-catalog-top"><span className="course-catalog-symbol">⌁</span><span className="course-catalog-tag">7-CHAPTER BOOTCAMP</span></div>
      <div className="course-catalog-content"><span className="course-catalog-kicker">WORKPLACE COMMUNICATION</span><h3>Employer Interview & Workplace English</h3><p>Practise common employer questions, useful workplace phrases, job scenarios and realistic interview conversations.</p>
       <div className="course-catalog-meta"><span>7 chapters</span><span>·</span><span>180 minutes</span><span className="course-catalog-progress">{progress.employerCompleted.length}/7 completed</span></div>
       <div className="course-catalog-track"><span style={{width:(Math.round(progress.employerCompleted.length/7*100))+"%"}}/></div><span className="course-catalog-action">Explore course <b>→</b></span>
      </div>
     </button>
    </div>
   </section>}
   {view==="home" && <>
    <section className="overview-welcome">
     <div className="overview-welcome-copy"><p className="eyebrow">YOUR PERSONAL LEARNING SPACE</p><h2>Small steps.<br/><span>Real confidence.</span></h2><p>Build the English you need for your Work & Travel journey — one chapter at a time.</p>
      <div className="overview-welcome-actions"><button className="primary-button" onClick={()=>startChapter(completed.length<chapters.length?completed.length:0)}> {completed.length===0?"Start your first chapter":"Continue learning"} <span aria-hidden="true">↗</span></button><span className="overview-time-chip">◷ {Math.floor((progress.learningSeconds??progress.minutes*60)/3600)}h {Math.floor(((progress.learningSeconds??progress.minutes*60)%3600)/60)}m learned</span></div>
     </div>
     <div className="overview-illustration" aria-hidden="true"><div className="overview-orbit orbit-one"/><div className="overview-orbit orbit-two"/><div className="overview-sun">✦</div><div className="overview-book"><span>EN</span><b>YOUR<br/>NEXT<br/>CHAPTER</b><i/></div><span className="overview-floating-note note-one">hello!</span><span className="overview-floating-note note-two">Let’s grow</span></div>
    </section>
    <section className="overview-journey-strip" aria-label="Course progress summary">
     <div className="overview-journey-heading"><div><span className="overview-section-kicker">YOUR JOURNEY</span><h3>Look how far you’ve come</h3></div><button className="overview-text-link" onClick={()=>setView("profile")}>View progress <span>→</span></button></div>
     <div className="overview-progress-row"><div className="overview-progress-label"><span>J-1 Interview English</span><b>{totalProgress}%</b></div><div className="overview-progress-track" role="progressbar" aria-label="J-1 course progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={totalProgress}><span style={{width:totalProgress+"%"}}/></div><p>{completed.length} of 20 chapters completed <span>·</span> Pre-A1 → interview-ready</p></div>
     <div className="overview-mini-milestones"><div className={completed.length>0?"reached":""}><span>01</span><b>Build foundations</b><small>Chapters 1–5</small></div><i/><div className={completed.length>=5?"reached":""}><span>02</span><b>Find your voice</b><small>Chapters 6–10</small></div><i/><div className={completed.length>=10?"reached":""}><span>03</span><b>Know your program</b><small>Chapters 11–15</small></div><i/><div className={completed.length>=15?"reached":""}><span>04</span><b>Interview ready</b><small>Chapters 16–20</small></div></div>
    </section>
    <section className="overview-next-section">
     <div className="overview-section-heading"><div><span className="overview-section-kicker">PICK UP WHERE YOU LEFT OFF</span><h3>Your learning paths</h3><p>Two focused courses, one goal: communicate with confidence.</p></div></div>
     <div className="overview-path-grid">
      <button className="overview-path-card overview-path-j1" onClick={()=>setView("visa")}><div className="overview-path-top"><span className="overview-path-symbol">✦</span><span className="overview-path-tag">12-WEEK COURSE</span></div><div className="overview-path-content"><h4>J-1 Visa Interview</h4><p>Everyday English, your story, program knowledge and interview practice.</p><div className="overview-path-bottom"><span>{completed.length}/20 chapters <b>·</b> {totalProgress}%</span><span className="overview-path-arrow">→</span></div><div className="overview-path-bar"><span style={{width:totalProgress+"%"}}/></div></div></button>
      <button className="overview-path-card overview-path-employer" onClick={()=>setView("employer")}><div className="overview-path-top"><span className="overview-path-symbol">⌁</span><span className="overview-path-tag">180-MINUTE BOOTCAMP</span></div><div className="overview-path-content"><h4>Employer Interview</h4><p>Workplace phrases, job scenarios and practical interview answers.</p><div className="overview-path-bottom"><span>{progress.employerCompleted.length}/7 chapters <b>·</b> {Math.round(progress.employerCompleted.length/7*100)}%</span><span className="overview-path-arrow">→</span></div><div className="overview-path-bar"><span style={{width:(progress.employerCompleted.length/7*100)+"%"}}/></div></div></button>
     </div>
    </section>
    <section className="overview-lower-grid">
     <div className="overview-quick-card"><div className="overview-card-heading"><div><span className="overview-section-kicker">A LITTLE PRACTICE GOES A LONG WAY</span><h3>Quick ways to grow</h3></div><span className="overview-sparkle">✧</span></div><button onClick={()=>setView("skills")}><span className="overview-quick-icon">◎</span><span><b>Check your English skills</b><small>Reading · Listening · Speaking</small></span><span className="overview-quick-arrow">↗</span></button><button onClick={()=>setView("tutor")}><span className="overview-quick-icon">✎</span><span><b>Practice a conversation</b><small>Try answers at your own pace</small></span><span className="overview-quick-arrow">↗</span></button><button onClick={()=>setView("research")}><span className="overview-quick-icon">⌕</span><span><b>Explore interview questions</b><small>Learn from reliable references</small></span><span className="overview-quick-arrow">↗</span></button></div>
     <div className="overview-reward-card"><span className="overview-section-kicker">YOUR LITTLE WINS</span><div className="overview-reward-medal">✦</div><h3>{earnedAchievements.length?earnedAchievements[earnedAchievements.length-1].name:"Your first achievement is waiting"}</h3><p>{earnedAchievements.length?earnedAchievements[earnedAchievements.length-1].description:"Finish a chapter, practise consistently or reach a learning milestone to earn your first badge and title."}</p><div className="overview-reward-footer"><span>{earnedAchievements.length} achievements unlocked</span><button onClick={()=>setView("profile")}>See rewards →</button></div></div>
    </section>
    <p className="overview-footer-note"><span>✦</span> Progress at your pace. Every completed chapter is a step toward feeling ready.</p>
   </>}
   {view==="visa" && <>
    {chapter ? <section className="lesson-view">
      <button className="back-link" onClick={()=>setActiveChapter(null)}>← All chapters</button>
      <div className="lesson-heading"><div><p className="eyebrow">CHAPTER {String(chapter.id).padStart(2,"0")} / 20 · 12-WEEK COURSE</p></div><span className="lesson-xp">+40 XP</span></div>
      <ChapterLearningFlow key={chapter.id} chapter={chapter} onTestSubmit={(correct,total)=>setProgress(p=>({...p,correctAnswers:p.correctAnswers+correct,wrongAnswers:p.wrongAnswers+(total-correct)}))} onComplete={(score)=>setProgress(p=>({...p,completed:p.completed.includes(chapter.id-1)?p.completed:[...p.completed,chapter.id-1],chapterScores:{...p.chapterScores,[chapter.id]:Math.max(p.chapterScores[chapter.id]??0,score)},xp:p.xp+30}))} />
     </section> : <><div className="course-intro"><div><p className="eyebrow">12-WEEK BEGINNER PATH</p><h2>J-1 Visa Interview English</h2><p>20 Chapters · 3 Months · From Pre-A1 foundations toward practical interview communication.</p></div><div className="course-progress-badge"><b>{completed.length}/20</b><small>Chapters complete</small></div></div><div className="phase-roadmap">{phases.map((phase,phaseIndex)=>{const done=phaseComplete(phaseIndex);const open=phaseUnlocked(phaseIndex);const phaseChapters=chapters.slice(phase.start,phase.end);const finished=phaseChapters.filter((_,offset)=>completed.includes(phase.start+offset)).length;return <section className={"phase-card "+(!open?"phase-locked":"")} key={phase.id}><div className="phase-card-head"><div><small>{phase.weeks.toUpperCase()} · {phase.range.toUpperCase()}</small><h3>{phase.title}</h3><p>{phase.goal}</p></div><div className="phase-score"><b>{phaseScore(phaseIndex)}%</b><small>{finished}/{phaseChapters.length} chapters</small></div></div><div className="progress-track"><div style={{width:(finished/phaseChapters.length*100)+"%"}}/></div><div className="phase-status">{done?"✓ Phase passed · Next Phase unlocked":open?"In progress · 90 นาทีต่อบท · ต้องเรียนครบทุกบทและคะแนนรวมมากกว่า 80%":"🔒 Locked · ต้องผ่าน Phase ก่อนหน้า"}</div><div className="course-grid chapter-list">{phaseChapters.map((c,offset)=>{const i=phase.start+offset;const available=unlockedChapter(i);const score=progress.chapterScores[c.id]??0;return <button className={"course-card chapter-preview "+(available?"":"locked")} key={c.id} onClick={()=>startChapter(i)} disabled={!available}><span className={"chapter-number "+(completed.includes(i)?"complete":"")}>{completed.includes(i)?"✓":String(c.id).padStart(2,"0")}</span><span className="course-copy"><b>{c.title}</b><small>{c.goal}</small><em>{completed.includes(i)?"Passed · "+score+"%":available?"Start chapter →":"🔒 Complete previous chapter / Phase"}</em></span></button>})}</div></section>})}</div></>}
   </>}
   {view==="employer" && <section className="course-section employer-course"><section className="employer-course-hero"><div className="employer-course-hero-top"><div className="employer-course-heading"><p className="eyebrow">EMPLOYER INTERVIEW BOOTCAMP · 7 CHAPTERS</p><h2>Work & Travel Employer Interview</h2><p>เตรียมความพร้อมตั้งแต่การแนะนำตัว การตอบคำถามเชิงพฤติกรรม ไปจนถึงการสื่อสารในที่ทำงานและการซ้อมสัมภาษณ์จริง</p><div className="employer-course-meta"><span>7 CHAPTERS</span><span>84 LESSONS</span><span>180 MINUTES</span><span>ENGLISH + THAI</span></div></div><div className="employer-course-progress"><div><span>YOUR PROGRESS</span><b>{progress.employerCompleted.filter(id=>id>=101&&id<=107).length}<small> / 7</small></b><em>Chapters completed</em></div><div className="employer-course-progress-track"><span style={{width:(progress.employerCompleted.filter(id=>id>=101&&id<=107).length/7*100)+"%"}}/></div></div></div><div className="employer-course-content"><div className="employer-course-content-heading"><div><p>COURSE CONTENT</p><h3>Your learning path</h3></div><span>COMPLETE IN ORDER · 7 CHAPTERS</span></div><div className="employer-chapter-grid employer-chapter-grid-inline">{employerSections.map((chapter,index)=>{const done=progress.employerCompleted.includes(100+chapter.id);const available=index===0||progress.employerCompleted.includes(100+index);return <button type="button" key={chapter.id} disabled={!available} onClick={()=>{setEmployerSection(chapter.id);setEmployerChapterSelected(true);setEmployerMode("learn");setEmployerLessonIndex(0);setEmployerLessonTab("lesson");}} className={"employer-chapter-card "+(done?"is-complete":available?"is-unlocked":"is-locked")+(employerChapterSelected&&employerSection===chapter.id?" is-current":"")}><span className="employer-chapter-card-top"><span className="employer-chapter-card-number">{done?"✓":String(chapter.id).padStart(2,"0")}</span><span className="employer-chapter-card-status">{done?"COMPLETED":available?"AVAILABLE":"LOCKED"}</span></span><b>{chapter.title}</b><p>{chapter.goal}</p><span className="employer-chapter-card-footer"><small>{chapter.minutes} min · 12 lessons</small><strong>{done?"Review chapter →":available?"Open chapter →":"🔒 Locked"}</strong></span></button>;})}</div></div></section>{employerMode==="learn" && employerChapterSelected && <div className="employer-chapter-workspace"><div className="module-detail">{(()=>{const s=employerSections[employerSection-1];return <><p className="eyebrow">CHAPTER {s.id} · {s.minutes} MINUTES</p><h3>{s.title}</h3><p>{s.goal}</p><div className="employer-lesson-intro"><span>CHAPTER {String(s.id).padStart(2,"0")} · {s.minutes} MINUTES</span><h4>{employerLessonDetails[s.id-1].subtitle}</h4><div className="employer-outcome-grid">{employerLessonDetails[s.id-1].outcomes.map((outcome,i)=><div key={outcome}><b>0{i+1}</b><span>{outcome}</span></div>)}</div></div><div className="employer-lesson-tabs" role="tablist" aria-label="Chapter learning sections"><button type="button" role="tab" aria-selected={employerLessonTab==="lesson"} className={employerLessonTab==="lesson"?"selected":""} onClick={()=>setEmployerLessonTab("lesson")}>01 · Lesson</button><button type="button" role="tab" aria-selected={employerLessonTab==="answers"} className={employerLessonTab==="answers"?"selected":""} onClick={()=>setEmployerLessonTab("answers")}>02 · Answer & vocabulary</button><button type="button" role="tab" aria-selected={employerLessonTab==="practice"} className={employerLessonTab==="practice"?"selected":""} onClick={()=>setEmployerLessonTab("practice")}>03 · Practice</button><button type="button" role="tab" aria-selected={employerLessonTab==="questions"} className={employerLessonTab==="questions"?"selected":""} onClick={()=>setEmployerLessonTab("questions")}>04 · Question Bank</button><button type="button" role="tab" aria-selected={employerLessonTab==="mock"} className={employerLessonTab==="mock"?"selected":""} onClick={beginMock}>05 · Mock Interview</button></div>{employerLessonTab==="lesson" && <><h4>What you will learn</h4><ul>{s.topics.map(t=><li key={t}>{t}</li>)}</ul><div className="employer-deep-content"><div className="employer-content-heading"><span>DEEP-DIVE LESSON</span><h4>Understand it. Say it. Use it.</h4><p>อ่านคำอธิบาย ทำความเข้าใจตัวอย่าง และลองนำไปปรับเป็นคำตอบจากประสบการณ์จริงของคุณ</p></div>{(()=>{const lessons=employerLessonDetails[s.id-1].sections;const lesson=lessons[Math.min(employerLessonIndex,lessons.length-1)];return <><div className="employer-lesson-stepper"><div><span>LESSON {String(Math.min(employerLessonIndex+1,lessons.length)).padStart(2,"0")} / {String(lessons.length).padStart(2,"0")}</span><b>{Math.round((Math.min(employerLessonIndex+1,lessons.length))/lessons.length*100)}% complete</b></div><div className="employer-lesson-step-track"><span style={{width:((Math.min(employerLessonIndex+1,lessons.length))/lessons.length*100)+"%"}}/></div><div className="employer-lesson-step-dots">{lessons.map((item,index)=><button type="button" key={item.title} className={index===employerLessonIndex?"active":index<employerLessonIndex?"done":""} aria-label={"Go to lesson "+(index+1)} aria-current={index===employerLessonIndex?"step":undefined} onClick={()=>setEmployerLessonIndex(index)}>{String(index+1).padStart(2,"0")}</button>)}</div></div><article className="employer-lesson-card" key={lesson.title}><div className="employer-lesson-card-heading"><span>{String(employerLessonIndex+1).padStart(2,"0")}</span><h5>{lesson.title}</h5></div><p>{lesson.explanation}</p><div className="employer-example"><small>ENGLISH EXAMPLE</small><b>{lesson.example}</b><span>{lesson.thai}</span><button className="audio-button" onClick={()=>speak(lesson.example)}>▶ Listen</button></div><div className="employer-lesson-step-actions"><button type="button" className="secondary-button" disabled={employerLessonIndex===0} onClick={()=>setEmployerLessonIndex(index=>Math.max(0,index-1))}>← Previous</button><button type="button" className="primary-button" onClick={()=>setEmployerLessonIndex(index=>index>=lessons.length-1?0:index+1)}>{employerLessonIndex>=lessons.length-1?"Review first lesson":"Next lesson →"}</button></div></article></>})()}</div></>}{employerLessonTab==="answers" && <><div className="employer-framework-card"><span>ANSWER FRAMEWORK</span><h4>{employerLessonDetails[s.id-1].framework.name}</h4><ol>{employerLessonDetails[s.id-1].framework.steps.map(step=><li key={step}>{step}</li>)}</ol><div className="employer-framework-sample"><small>PUT IT TOGETHER</small><p>{employerLessonDetails[s.id-1].framework.sample}</p><button className="audio-button" onClick={()=>speak(employerLessonDetails[s.id-1].framework.sample)}>▶ Listen to model</button></div></div><h4>Essential vocabulary</h4><div className="employer-vocabulary-grid">{employerLessonDetails[s.id-1].vocabulary.map(item=><article key={item.term}><b>{item.term}</b><span>{item.meaning}</span><small>{item.example}</small><button className="audio-button" onClick={()=>speak(item.example)}>▶ Listen</button></article>)}</div></>}{employerLessonTab==="practice" && <><div className="employer-pitfalls"><b>COMMON MISTAKES TO AVOID</b><ul>{employerLessonDetails[s.id-1].pitfalls.map(item=><li key={item}>{item}</li>)}</ul></div><div className="employer-independent-task"><span>YOUR LEARNING TASK</span><p>{employerLessonDetails[s.id-1].task}</p></div><h4>Practice prompts</h4>{s.prompts.map((q,i)=><div className="prompt-row" key={q}><span>{i+1}</span><b>{q}</b><button onClick={()=>speak(q)}>🔊</button></div>)}{s.id===5&&<><h4>Role-specific practice · 22 job families</h4><div className="role-practice-grid">{rolePractice.map(role=><article className="role-practice-card" key={role.role}><b>{role.role}</b><small>{role.thai}</small><ul>{role.tasks.map(task=><li key={task}>{task}</li>)}</ul><p><b>Scenario:</b> {role.question}</p><p className="role-answer">{role.answer}</p><button className="audio-button" onClick={()=>speak(role.answer)}>▶ Listen to sample</button></article>)}</div></>}{s.id===6&&<><h4>Workplace scenario lab · 8 situations</h4><div className="scenario-list">{workplaceScenarios.map((sc,i)=><article key={sc[0]}><b>{i+1}. {sc[0]}</b><p>{sc[1]}</p><small>{sc[2]}</small><button className="audio-button" onClick={()=>speak(sc[2])}>▶ Listen</button></article>)}</div></>}<div className="employer-research-sources"><h4>Research & official references</h4><p>เนื้อหาในบทเรียนสังเคราะห์จากแนวทางการสัมภาษณ์ของศูนย์อาชีพมหาวิทยาลัย แหล่งข้อมูลโครงการ BridgeUSA และคำแนะนำด้านความปลอดภัยในการทำงาน</p>{employerLessonDetails[s.id-1].sources.map(source=><a key={source.url} href={source.url} target="_blank" rel="noreferrer"><b>{source.title}</b><span>{source.note}</span></a>)}</div><div className="answer-practice"><label>Practise your answer</label><textarea value={employerResponse} onChange={e=>setEmployerResponse(e.target.value)} placeholder="Type a short, honest answer in English…"/><small>Tip: Answer directly, give one example, then stop. Edit the details to match your real experience.</small></div><button className="primary-button" onClick={()=>{if(!progress.employerCompleted.includes(100+s.id)){setProgress(p=>({...p,employerCompleted:[...p.employerCompleted,100+s.id],xp:p.xp+25}));setFeedback("Chapter marked complete. +25 XP");}else setFeedback("This chapter is already completed.");}}>Mark chapter complete · +25 XP</button>{feedback&&<div className="feedback good">{feedback}</div>}</>}</>})()}</div></div>}
    {employerLessonTab==="questions" && employerChapterSelected && <div className="question-bank"><div className="question-bank-head"><div><h3>Chapter interview question bank</h3><p>คำถามที่เกี่ยวข้องกับบทนี้ พร้อมคำแปล คำอ่าน ตัวอย่างคำตอบ และคำถามต่อยอด</p></div><span>{employerQuestionBank.filter(q=>employerQuestionCategories[employerSection-1].includes(q.category)).length} questions</span></div>{employerQuestionBank.filter(q=>employerQuestionCategories[employerSection-1].includes(q.category)).map((q,i)=><article className="research-question" key={q.id}><button className="research-question-toggle" onClick={()=>setExpandedQuestion(expandedQuestion===q.id?null:q.id)}><span>{String(i+1).padStart(2,"0")}</span><div><b>{q.question}</b><small>{q.category} · {q.level}</small></div><span>{expandedQuestion===q.id?"−":"+"}</span></button>{expandedQuestion===q.id&&<div className="research-answer"><p><b>คำแปล:</b> {q.thai}</p><p><b>คำอ่าน:</b> {q.pronunciation}</p><div className="sample-answer"><small>SAMPLE ANSWER</small><p>{q.answer}</p><button className="audio-button" onClick={()=>speak(q.answer)}>▶ Listen</button></div><p><b>คำแปลคำตอบ:</b> {q.answerThai}</p><p><b>คำอ่านคำตอบ:</b> {q.answerPronunciation}</p><p><b>Follow-up:</b> {q.followUps.join(" · ")}</p><p><b>เทคนิค:</b> {q.tips}</p></div>}</article>)}</div>}
    {employerLessonTab==="mock" && employerChapterSelected && <div className="exercise-panel mock-panel"><span className="exercise-type">CHAPTER {String(employerSection).padStart(2,"0")} MOCK INTERVIEW · {mockIndex+1}/{mockSet.length||5}</span><h3>{mockSet[mockIndex]||"Start a mock interview"}</h3><p>ตอบเป็นภาษาอังกฤษตามความจริง ใช้ประโยคง่าย ๆ ได้ ไม่ต้องท่องจำ</p><div className="employer-mock-rubric"><b>SELF-REVIEW RUBRIC · 5 DIMENSIONS</b><div><span>01 · Relevant answer</span><small>ตอบตรงคำถาม ไม่ออกนอกเรื่อง</small></div><div><span>02 · Truthful details</span><small>ใช้ข้อมูลและประสบการณ์จริง</small></div><div><span>03 · Clear English</span><small>ประโยคเข้าใจง่ายและเรียงลำดับดี</small></div><div><span>04 · Supporting example</span><small>ยกตัวอย่างหรือเหตุผลประกอบ</small></div><div><span>05 · Professional attitude</span><small>สุภาพ รับผิดชอบ และพร้อมเรียนรู้</small></div></div><button className="audio-button" onClick={()=>speak(mockSet[mockIndex]||"Start mock interview")}>▶ Listen to question</button><textarea value={mockAnswer} onChange={e=>setMockAnswer(e.target.value)} placeholder="Type your answer here…"/><button className="primary-button" disabled={!mockAnswer.trim()} onClick={submitMock}>{mockIndex===mockSet.length-1?"Finish mock interview":"Submit & next question →"}</button><small>คำถามจะอ้างอิงจากบทที่กำลังเรียน พร้อมประเมินตนเองว่าตอบตรงประเด็น ใช้ข้อมูลจริง และสื่อสารเข้าใจง่ายหรือไม่</small></div>}
   </section>}
   {view==="research" && <section className="course-section"><div className="course-intro"><div><p className="eyebrow">RESEARCH DATABASE · SNAPSHOT 07 DEC 2026</p><h2>Interview Research Center</h2><p>ฐานข้อมูลแหล่งอ้างอิง 40 รายการ แยกแหล่งข้อมูลนายจ้างและข้อมูลทางการ J-1</p></div><div className="course-progress-badge"><b>40</b><small>Source records</small></div></div><div className="employer-mode-tabs"><button className={researchTrack==="employer"?"selected":""} onClick={()=>setResearchTrack("employer")}>Employer ({researchSources.employerSources.length})</button><button className={researchTrack==="visa"?"selected":""} onClick={()=>setResearchTrack("visa")}>J-1 Visa ({researchSources.visaSources.length})</button></div><div className="source-list">{(researchTrack==="employer"?researchSources.employerSources:researchSources.visaSources).map(source=><article className="source-card" key={source.id}><div><span>{source.id}</span><b>{source.title}</b><small>{source.organization} · {source.type}</small><p>{source.use}</p><small>Accessed: {source.accessed} · Reliability: {source.reliability}</small></div><a href={source.url} target="_blank" rel="noreferrer">Open source ↗</a></article>)}</div><div className="question-bank"><div className="question-bank-head"><div><h3>J-1 Visa sample question bank</h3><p>คำถามฝึกที่สร้างจากประเด็นทางการ ไม่ใช่ชุดคำถามมาตรฐานของสถานทูต</p></div><span>{visaQuestionBank.length} questions</span></div>{visaQuestionBank.map((q,i)=><article className="research-question" key={q.id}><button className="research-question-toggle" onClick={()=>setExpandedQuestion(expandedQuestion===q.id?null:q.id)}><span>{String(i+1).padStart(2,"0")}</span><div><b>{q.question}</b><small>{q.category} · {q.level}</small></div><span>{expandedQuestion===q.id?"−":"+"}</span></button>{expandedQuestion===q.id&&<div className="research-answer"><p><b>คำแปล:</b> {q.thai}</p><p><b>คำอ่าน:</b> {q.pronunciation}</p><div className="sample-answer"><small>SAMPLE ANSWER</small><p>{q.answer}</p><button className="audio-button" onClick={()=>speak(q.answer)}>▶ Listen</button></div><p><b>คำแปลคำตอบ:</b> {q.answerThai}</p><p><b>คำอ่านคำตอบ:</b> {q.answerPronunciation}</p><p><b>Follow-up:</b> {q.followUps.join(" · ")}</p><p><b>เทคนิค:</b> {q.tips}</p><small className="source-label">Evidence: {q.sourceType}; not an official or guaranteed consular question.</small></div>}</article>)}</div></section>}{view==="skills" && <section className="course-section"><div className="course-intro"><div><p className="eyebrow">CEFR-ALIGNED · NOT AN OFFICIAL CERTIFICATE</p><h2>Test your English skills</h2><p>แต่ละทักษะมีเงื่อนไขปลดล็อกต่างกัน เพื่อให้มีพื้นฐานก่อนวัดระดับจริง</p></div></div><div className="skill-test-grid">{(["reading","listening","speaking"] as Skill[]).map(s=><article className="skill-test-card" key={s}><div className="skill-icon">{s==="reading"?"Aa":s==="listening"?"♫":"◖"}</div><p className="eyebrow">SKILL ASSESSMENT</p><h3>{s[0].toUpperCase()+s.slice(1)}</h3><p>{s==="reading"?"อ่านประกาศ ตารางงาน และคำแนะนำ":s==="listening"?"ฟังเวลา คำสั่ง และข้อมูลในที่ทำงาน":"พูดตอบสถานการณ์และคำถามสัมภาษณ์"}</p><div className="gate-info"><span>Unlock requirement</span><b>{skillGates[s]} chapters completed</b></div>{progress.assessments[s]!==undefined&&<div className="assessment-result">Latest score <b>{progress.assessments[s]}%</b></div>}<button className="primary-button full" disabled={progress.completed.length<skillGates[s]} onClick={()=>{setSkill(s);beginAssessment();}}> {progress.completed.length<skillGates[s]?"🔒 Locked":"Start assessment →"}</button></article>)}</div>
    {assessmentDone && <div className="assessment-result-panel"><h3>{skill} assessment complete</h3><b>{progress.assessments[skill]}%</b><p>ผลนี้เป็นคะแนนจากชุดฝึกในเว็บ ไม่ใช่ใบรับรอง CEFR อย่างเป็นทางการ</p><button className="secondary-button" onClick={()=>setAssessmentDone(false)}>Close results</button></div>}
    {!assessmentDone && gateMet && <div className="exercise-panel assessment-panel"><span className="exercise-type">{skill.toUpperCase()} · QUESTION {assessmentIndex+1}/{questions.length}</span><h3>{questions[assessmentIndex].q}</h3>{skill==="listening"&&<button className="audio-button" onClick={()=>speak(questions[assessmentIndex].audio ?? "")}>▶ Play audio</button>}{skill==="speaking"?<><button className="primary-button" onClick={startSpeech}>🎙 Record answer</button><p>{speechText}</p>{speechStatus&&<p className="hint-copy">{speechStatus}</p>}<textarea value={speechText} onChange={e=>setSpeechText(e.target.value)} placeholder="Speech recognition text appears here…"/><label className="self-rating">Self-review: how clearly did you communicate? <b>{speakingRating}/10</b><input type="range" min="1" max="10" value={speakingRating} onChange={e=>setSpeakingRating(Number(e.target.value))}/></label></>:<div className="choice-list">{(questions[assessmentIndex].a ?? []).map((a:string,i:number)=><button className={assessmentAnswers[assessmentIndex]===i?"choice selected-choice":"choice"} key={a} onClick={()=>setAssessmentAnswers(v=>{const n=[...v];n[assessmentIndex]=i;return n;})}>{a}</button>)}</div>}<button className="primary-button" disabled={assessmentAnswers[assessmentIndex]===undefined && !speechText} onClick={()=>{if(assessmentIndex<questions.length-1){setAssessmentIndex(i=>i+1);setAssessmentAnswers(a=>[...a,skill==="speaking"?0:-1]);if(skill==="speaking")setSpeechText("");}else assessmentSubmit();}}>{assessmentIndex===questions.length-1?"Submit assessment":"Next question →"}</button></div>}
    {!assessmentDone && !gateMet && <p className="hint-copy">Complete at least {skillGates[skill]} chapters to unlock this assessment. Assessment results are stored locally on this device.</p>}
   </section>}
   {view==="tutor" && <section className="tutor-layout"><div className="tutor-intro"><p className="eyebrow">YOUR PRACTICE PARTNER</p><h2>Learn by asking questions</h2><p>ฝึกสร้างประโยค แก้แกรมมาร์ และซ้อมตอบคำถาม Work & Travel</p><span className="prototype-tag">Practice coach preview · API not connected</span></div><div className="chat-panel"><div className="chat-messages">{messages.map((m,i)=><div key={i} className={"chat-bubble "+m.role}>{m.text}</div>)}</div><div className="chat-input-row"><input value={chatInput} onChange={e=>setChatInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&sendChat()} placeholder="Ask in Thai or English…"/><button className="primary-button" onClick={sendChat}>Send</button></div></div><p className="hint-copy">หมายเหตุ: ตอนนี้เป็น Coach แบบตัวอย่างที่ใช้กฎตอบกลับ ยังไม่ได้เชื่อม GPT API และไม่มีการส่งข้อความออกนอกเครื่อง</p></section>}
   {view==="settings" && <section className="app-settings-page">
    <div className="settings-intro"><span className="settings-icon">⚙</span><div><p className="eyebrow">PREFERENCES</p><h2>Make your learning space yours.</h2><p>ตั้งค่าการใช้งานพื้นฐานของ WAT English Quest การตั้งค่าจะถูกบันทึกไว้ในเบราว์เซอร์นี้</p></div></div>
    <section className="settings-card"><div className="settings-card-heading"><div><span className="settings-kicker">01 · AUDIO</span><h3>Speech playback</h3><p>ปรับความเร็วเสียงอ่านภาษาอังกฤษในบทเรียนและตัวอย่างคำตอบ</p></div><span className="settings-card-symbol">♫</span></div><div className="settings-control-row"><label htmlFor="speech-rate">Speaking speed</label><strong>{speechRate.toFixed(2)}×</strong></div><input id="speech-rate" className="settings-range" type="range" min="0.65" max="1.2" step="0.05" value={speechRate} onChange={e=>setSpeechRate(Number(e.target.value))}/><div className="settings-range-labels"><span>Slower</span><span>Natural</span><span>Faster</span></div><button className="settings-test-button" onClick={()=>speak("Hello! Welcome to WAT English Quest. Let's practise English together.")}>▶ Test voice</button></section>
    <section className="settings-card"><div className="settings-card-heading"><div><span className="settings-kicker">02 · ACCESSIBILITY</span><h3>Display & motion</h3><p>ลดเอฟเฟกต์การเคลื่อนไหวเพื่อให้อ่านเนื้อหาได้สบายขึ้น</p></div><span className="settings-card-symbol">◐</span></div><label className="settings-toggle-row"><span><b>Reduce animations</b><small>ปิด animation และ transition ที่ไม่จำเป็น</small></span><input type="checkbox" checked={reducedMotion} onChange={e=>setReducedMotion(e.target.checked)}/></label></section>
    <section className="settings-card settings-info-card"><span className="settings-kicker">03 · APP INFORMATION</span><h3>WAT English Quest</h3><p>Learning tools for your Work & Travel USA journey.</p><div><span>Account role</span><b>{accountRole}</b></div><div><span>Settings storage</span><b>This browser only</b></div><div><span>Version</span><b>Learning Preview</b></div></section>
    <button className="settings-back-button" onClick={()=>setView("home")}>← Back to learning overview</button>
   </section>}
   {view==="profile" && <section className="profile-page">
    <button className="settings-back-button" onClick={()=>{setView("home");setActiveChapter(null);}}>← Back to learning overview</button>
    <div className="profile-welcome"><div className="profile-identity"><span className="profile-title-prefix">{equippedTitle?equippedTitle.title:"NEW LEARNER"}</span><h2>{accountName || "Learner"}</h2><p>Track your English-learning journey, achievements and next milestones.</p></div></div>
    <div className="profile-overview-grid">
     <section className="profile-rank-card">
      <div className="profile-rank-card-top"><span className="profile-rank-icon">✦</span><span className="profile-rank-kicker">YOUR CURRENT RANK</span><span className="profile-rank-index">RANK {rankBands.findIndex(r=>r.name===currentRank.name)+1} / {rankBands.length}</span></div>
      <div className="profile-rank-main"><div><h3>{currentRank.name}</h3><span className="profile-level-chip">{currentRank.level}</span></div><p>{currentRank.desc}</p></div>
      <div className="profile-rank-progress-head"><span>Skill assessment progress</span><b>{Math.round(assessmentLevelScore)} / 100</b></div>
      <div className="profile-rank-progress"><span style={{width:Math.min(100,Math.max(0,assessmentLevelScore))+"%"}}/></div>
      <div className="profile-rank-foot"><span>Based on your completed skill assessments</span><strong>⚡ {progress.xp.toLocaleString()} XP earned</strong></div>
      <div className="profile-rank-ladder">
       <div className="profile-rank-ladder-heading"><span>CEFR-INSPIRED RANK PATH</span><small>{rankBands.length} learning stages</small></div>
       <div className="profile-rank-ladder-track">{rankBands.map((r,index)=>{const active=r.name===currentRank.name;const passed=index<rankBands.findIndex(x=>x.name===currentRank.name);return <div className={"profile-rank-ladder-step "+(active?"active ": "")+(passed?"passed":"")} key={r.name} title={r.desc}><span className="profile-rank-ladder-marker">{passed?"✓":String(index+1).padStart(2,"0")}</span><b>{r.name}</b><small>{r.level}</small></div>})}</div>
      </div>
     </section>
     <section className="profile-stats-panel"><div className="profile-section-title"><div><p className="eyebrow">YOUR ACTIVITY</p><h3>Learning at a glance</h3></div><span className="profile-stat-count">4 KEY METRICS</span></div>
      <div className="profile-stats profile-stats-four">
       <div className="profile-stat-tile"><span className="profile-stat-icon">◷</span><div><small>Learning time</small><b>{Math.floor(progress.minutes/60)}h {progress.minutes%60}m</b></div></div>
       <div className="profile-stat-tile"><span className="profile-stat-icon">◈</span><div><small>Chapters completed</small><b>{completedCourseChapters}<i> / {totalCourseChapters}</i></b><em>J-1 + Employer courses</em></div></div>
       <div className="profile-stat-tile profile-accuracy-tile"><span className="profile-stat-icon">◎</span><div><small>Answer accuracy · Chapter Tests</small><b>{gradedAnswers?correctPercent+"%":"—"}</b><em>{correctPercent}% correct · {wrongPercent}% incorrect</em></div></div>
       <div className="profile-stat-tile"><span className="profile-stat-icon">✧</span><div><small>Achievements</small><b>{earnedAchievements.length}<i> / {achievementDefinitions.length}</i></b></div></div>
      </div>
     </section>
    </div>
    <section className="profile-achievements"><div className="profile-section-title"><div><p className="eyebrow">MILESTONES & REWARDS</p><h3>Achievements</h3><p>Complete learning challenges to unlock badges and collectible account titles.</p></div><span className="profile-rank-summary">{earnedAchievements.length} / {achievementDefinitions.length} unlocked</span></div><div className="profile-achievement-grid">{achievementDefinitions.map(a=>{const unlocked=progress.achievements.includes(a.id);const equipped=progress.equippedTitleId===a.id;return <article className={"profile-achievement-card "+(unlocked?"unlocked":"locked")} key={a.id}><div className="profile-achievement-top"><span className="profile-achievement-icon">{unlocked?"✦":"◇"}</span><span className="profile-achievement-state">{unlocked?"UNLOCKED":"LOCKED"}</span></div><h4>{a.name}</h4><p>{a.description}</p><div className="profile-achievement-title"><small>REWARD TITLE</small><b>{a.title}</b></div>{unlocked&&<button className={"profile-title-button "+(equipped?"equipped":"")} onClick={()=>setProgress(p=>({...p,equippedTitleId:equipped?null:a.id}))}>{equipped?"✓ Equipped":"Equip title"}</button>}</article>})}</div></section>

    <div className="profile-bottom-row"><p className="readiness-note">Interview Readiness is a learning rubric based on course progress (40%), Employer chapters (25%) and skill assessments (35%). It is not a hiring or visa probability.</p><button className="profile-reset-button" onClick={()=>{if(confirm("Reset all local learning progress? This cannot be undone.")){setProgress(initial);setActiveChapter(null);setView("home");}}}>Reset local progress</button></div>
   </section>}
   <details className="research-details">
    <summary>
     <span className="research-summary-mark">RQ<span>·</span></span>
     <span className="research-summary-copy"><small>REFERENCE LIBRARY · 08 SOURCES</small><b>Research sources & learning standards</b><em>Explore the references behind this learning programme</em></span>
     <span className="research-summary-action">VIEW SOURCES <span aria-hidden="true">↗</span></span>
    </summary>
    <div className="research-content">
     <aside className="research-editorial">
      <p className="research-overline">THE FOUNDATION</p>
      <h3>Built on reliable information. Designed for real communication.</h3>
      <p>เราใช้แหล่งข้อมูลที่เผยแพร่ต่อสาธารณะ เพื่อออกแบบบทเรียนภาษาอังกฤษและสถานการณ์ฝึกสำหรับผู้เข้าร่วม Work & Travel โดยเน้นการนำไปใช้สื่อสารได้จริง</p>
      <div className="research-foundation-list">
       <div><span>01</span><p><b>Official guidance</b><small>ข้อมูลโครงการ J-1 จากหน่วยงานที่เกี่ยวข้อง</small></p></div>
       <div><span>02</span><p><b>Language framework</b><small>กรอบระดับภาษาและแนวทางประเมินทักษะ</small></p></div>
       <div><span>03</span><p><b>Practical preparation</b><small>ข้อมูลเตรียมตัวและตัวอย่างบริบทการทำงาน</small></p></div>
      </div>
      <p className="research-editorial-note">Educational use only · Not an official test or visa assessment</p>
     </aside>
     <div className="research-directory">
      <section className="research-source-group">
       <header><span className="research-group-number">01</span><div><h4>Official J-1 information</h4><p>Programme rules, participant guidance and visa information</p></div><span className="research-group-total">03 SOURCES</span></header>
       <a className="research-source-row" href="https://j1visa.state.gov/programs/summer-work-travel/" target="_blank" rel="noreferrer"><span className="research-source-type">GOV</span><span className="research-source-copy"><b>BridgeUSA · Summer Work Travel</b><small>Programme purpose, eligibility and participant requirements</small></span><span className="research-source-arrow">↗</span></a>
       <a className="research-source-row" href="https://j1visa.state.gov/participants/how-to-apply/interviews-documents/" target="_blank" rel="noreferrer"><span className="research-source-type">GOV</span><span className="research-source-copy"><b>BridgeUSA · Interviews & documents</b><small>Interview preparation and required participant documents</small></span><span className="research-source-arrow">↗</span></a>
       <a className="research-source-row" href="https://travel.state.gov/content/travel/en/us-visas/study/exchange.html" target="_blank" rel="noreferrer"><span className="research-source-type">GOV</span><span className="research-source-copy"><b>U.S. Department of State · Exchange Visitor Visa</b><small>Official overview of the Exchange Visitor visa category</small></span><span className="research-source-arrow">↗</span></a>
      </section>
      <section className="research-source-group">
       <header><span className="research-group-number">02</span><div><h4>English learning standards</h4><p>Language proficiency descriptors and assessment guidance</p></div><span className="research-group-total">02 SOURCES</span></header>
       <a className="research-source-row" href="https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors" target="_blank" rel="noreferrer"><span className="research-source-type">STD</span><span className="research-source-copy"><b>Council of Europe · CEFR descriptors</b><small>Reference descriptors for language ability across CEFR levels</small></span><span className="research-source-arrow">↗</span></a>
       <a className="research-source-row" href="https://workandtravel.oeg.co.th/global-document/doc-7-593.pdf" target="_blank" rel="noreferrer"><span className="research-source-type">PDF</span><span className="research-source-copy"><b>OEG · English proficiency guidance</b><small>Public English proficiency assessment guidance</small></span><span className="research-source-arrow">↗</span></a>
      </section>
      <section className="research-source-group">
       <header><span className="research-group-number">03</span><div><h4>Work & Travel preparation</h4><p>Practical preparation resources and employer context</p></div><span className="research-group-total">03 SOURCES</span></header>
       <a className="research-source-row" href="https://www.acadexthailand.com/blog/get-ready-for-work-and-travel/" target="_blank" rel="noreferrer"><span className="research-source-type">GUIDE</span><span className="research-source-copy"><b>Acadex · Work & Travel preparation</b><small>Preparation topics and practical programme advice</small></span><span className="research-source-arrow">↗</span></a>
       <a className="research-source-row" href="https://newstepthailand.com/blog/work-and-travel-agency-thailand" target="_blank" rel="noreferrer"><span className="research-source-type">GUIDE</span><span className="research-source-copy"><b>New Step · Work & Travel programme</b><small>Programme information and participant preparation</small></span><span className="research-source-arrow">↗</span></a>
       <a className="research-source-row" href="https://oeg.co.th/work-and-travel-usa" target="_blank" rel="noreferrer"><span className="research-source-type">INFO</span><span className="research-source-copy"><b>OEG · Work & Travel USA</b><small>Public programme and employer placement information</small></span><span className="research-source-arrow">↗</span></a>
      </section>
      <p className="research-disclaimer"><b>Important:</b> These references support educational content only. Programme requirements and visa procedures may change. Always confirm current details with your designated sponsor or the relevant official authority. This course is not an official government resource and does not predict hiring or visa outcomes.</p>
     </div>
    </div>
   </details><footer className="page-footer">WAT English Quest · Learn honestly, communicate clearly, grow every day.</footer>
  </section>
  <nav className="mobile-nav" aria-label="Mobile navigation">
   <button className={view==="home"?"active":""} onClick={()=>{setView("home");setActiveChapter(null);}}><span>⌂</span><small>Home</small></button>
   <button className={view==="courses"?"active":""} onClick={()=>{setView("courses");setActiveChapter(null);}}><span>▤</span><small>Course</small></button>
   <button className={view==="skills"?"active":""} onClick={()=>{setView("skills");setActiveChapter(null);}}><span>◎</span><small>Skills</small></button>
   <button className={view==="research"?"active":""} onClick={()=>{setView("research");setActiveChapter(null);}}><span>⌕</span><small>Research</small></button>
   <button className={view==="profile"?"active":""} onClick={()=>{setView("profile");setActiveChapter(null);}}><span>◉</span><small>Profile</small></button>
  </nav>
 </main>;
}
