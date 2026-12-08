"use client";

import { useEffect, useMemo, useState } from "react";
import { chapters } from "../data/course";
import { chapterLearningPaths } from "../data/chapter-learning-path";
import { getVocabularyContext, getVocabularyQuestionHint } from "../data/chapter-vocabulary-context";

type Chapter = (typeof chapters)[number];
type Question = { id:string; type:"choice"|"text"|"speak"; prompt:string; answer:string; accepted?:string[]; choices?:string[]; thai?:string; hint?:string };
type SpeechEventLike = { results:ArrayLike<ArrayLike<{transcript:string}>> };
type RecognitionLike = { lang:string; interimResults:boolean; maxAlternatives:number; onstart?:()=>void; onresult?:(event:SpeechEventLike)=>void; onerror?:()=>void; start:()=>void };
type RecognitionWindow = Window & { SpeechRecognition?:new()=>RecognitionLike; webkitSpeechRecognition?:new()=>RecognitionLike };
type FlowState = {
  learnDone:boolean; learnUnitIndex:number; currentMode:"learn"|"choose"|"practice"|"speaking"|"test"; speakingIndex:number; miniGameDone:boolean; miniGamePending:boolean; miniGameAt:number; practiceRounds:number; practiceHistory:string[][];
  speakingDone:boolean; speakingScore:number; speakingAnswers:Record<number,string>; speakingScores:Record<number,number>;
  testAttempts:number; testPassed:boolean; bestScore:number;
  practiceSet:Question[]; practiceAnswers:Record<string,string>; practiceIndex:number; practiceSubmitted:boolean; practiceScore:number|null;
  testSet:Question[]; testAnswers:Record<string,string>; testSubmitted:boolean; testScore:number|null;
};
type LearningTip = { title:string; body:string };
function getLearningTip(chapter:Chapter,index:number):LearningTip|null {
  const schedules=[[1,4,8],[2,5,7],[3,6,8]];
  if(!schedules[(chapter.id-1)%3].includes(index)) return null;
  const unit=chapterLearningPaths[chapter.id-1]?.[index];
  if(!unit) return null;
  const grammar=chapter.grammar;
  const pattern=chapter.pattern;
  const vocab=chapter.vocab.slice(0,3).map(v=>v.en).join(", ");
  if(index===1) return {title:"Grammar tip",body:"บทนี้เน้น "+grammar+" · จำรูปแบบ "+pattern+" แล้วลองแทนข้อมูลของตัวเอง อย่าท่องจำแค่ประโยคตัวอย่าง"};
  if(index===2) return {title:"Vocabulary tip",body:"จำคำศัพท์เป็นกลุ่มตามสถานการณ์ เช่น "+vocab+" · ลองพูดคำศัพท์พร้อมแต่งประโยคสั้น ๆ จะช่วยให้เรียกใช้ได้เร็วขึ้น"};
  if(index===3) return {title:"Sentence structure tip",body:"ก่อนตอบให้หาใจความสำคัญ แล้วเรียงประโยคตาม Pattern ของบทนี้: "+pattern+" ตรวจตำแหน่งประธานและกริยาก่อนส่ง"};
  if(index===4) return {title:"Build your answer",body:"เริ่มจากประโยคสั้นที่ถูกต้องก่อน แล้วค่อยเพิ่มรายละเอียด ใช้ Grammar เรื่อง "+grammar+" เป็นตัวช่วย"};
  if(index===5) return {title:"Reading tip",body:"อ่านคำถามก่อนหนึ่งรอบ จากนั้นมองหาคำสำคัญที่สัมพันธ์กับ "+unit.title+" ไม่จำเป็นต้องแปลทุกคำ"};
  if(index===6) return {title:"Listening tip",body:"ฟังเพื่อจับคำหลักและความหมายโดยรวม รอบแรกไม่ต้องพยายามจำทุกคำ แล้วฟังซ้ำเพื่อเช็กข้อมูลที่ขาด"};
  if(index===7) return {title:"Practice tip",body:"ลองตอบด้วยตัวเองก่อนดู Hint ถ้าผิดให้ย้อนกลับไปดูตัวอย่างที่ใช้ "+pattern+" แล้วลองใหม่"};
  if(index===8) return {title:"Speaking tip",body:"พูดเป็นวลี ไม่ต้องรีบ เน้นเสียงคำสำคัญและใช้ประโยคตามรูปแบบ "+pattern+" ให้ชัดเจน"};
  return {title:"Review tip",body:"ทบทวน 3 อย่างก่อนจบบท: "+grammar+", รูปแบบ "+pattern+" และคำศัพท์ที่ยังจำไม่ได้"};
}
const emptyFlow:FlowState = {learnDone:false,learnUnitIndex:0,currentMode:"learn",speakingIndex:0,miniGameDone:false,miniGamePending:false,miniGameAt:3,practiceRounds:0,practiceHistory:[],speakingDone:false,speakingScore:0,speakingAnswers:{},speakingScores:{},testAttempts:0,testPassed:false,bestScore:0,practiceSet:[],practiceAnswers:{},practiceIndex:0,practiceSubmitted:false,practiceScore:null,testSet:[],testAnswers:{},testSubmitted:false,testScore:null};
const norm=(s:string)=>s.toLowerCase().trim().replace(/[.,!?']/g,"").replace(/\s+/g," ");
const shuffle=<T,>(items:T[])=>{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function makePool(chapter:Chapter):Question[]{
  const vocab=chapter.vocab;
  const pool:Question[]=[];
  chapter.exercises.forEach((e)=>pool.push({id:"exercise-"+e.id,type:e.type==="choice"?"choice":"text",prompt:e.prompt,answer:e.answer,choices:e.type==="choice"?e.choices:undefined,thai:e.thai,hint:e.explanation}));
  vocab.forEach((v,i)=>{
    const choices=shuffle([v.th,...vocab.filter((_,j)=>j!==i).map(x=>x.th)]).slice(0,4);
    pool.push({id:"vocab-meaning-"+i,type:"choice",prompt:"What does “"+v.en+"” mean in this chapter?",answer:v.th,choices:shuffle(choices),thai:getVocabularyQuestionHint(chapter,v),hint:getVocabularyQuestionHint(chapter,v)});
    pool.push({id:"vocab-spelling-"+i,type:"text",prompt:"Type the English word for: "+v.th,answer:v.en,thai:"พิมพ์คำศัพท์ภาษาอังกฤษให้ถูกต้อง",hint:"Use the vocabulary list and check the spelling carefully."});
    pool.push({id:"vocab-select-"+i,type:"choice",prompt:"Which English word matches this meaning: "+v.th+"?",answer:v.en,choices:shuffle([v.en,...vocab.filter((_,j)=>j!==i).map(x=>x.en)]).slice(0,4),thai:"เลือกคำศัพท์ภาษาอังกฤษ",hint:"Look for the English word paired with this Thai meaning."});
    pool.push({id:"vocab-clue-"+i,type:"text",prompt:"Complete the vocabulary word: "+v.en.slice(0,1)+"_____ · "+v.th,answer:v.en,thai:"ใช้คำใบ้ตัวอักษรแรกเพื่อสะกดคำให้ครบ",hint:"The first letter is provided; complete the word from the chapter vocabulary."});
  });
  chapter.examples.forEach((e,i)=>{
    pool.push({id:"sentence-"+i,type:"text",prompt:"Write the English sentence that expresses: "+e.th,answer:e.en,thai:"เขียนเป็นประโยคภาษาอังกฤษให้ครบถ้วน",hint:"Use the sentence pattern and example sentences from Learn."});
    const scrambled=shuffle(e.en.split(" ")).join(" ");
    const alternatives=chapter.examples.filter((_,j)=>j!==i).map(x=>x.en).slice(0,2);
    pool.push({id:"sentence-order-"+i,type:"choice",prompt:"Choose the correctly ordered sentence for this meaning: "+e.th,answer:e.en,choices:shuffle(Array.from(new Set([e.en,scrambled,...alternatives]))),thai:"เลือกประโยคที่เรียงคำถูกต้อง"});
    const words=e.en.split(" ").filter(w=>w.replace(/[^a-z]/gi,"").length>3);
    if(words.length){const target=words[Math.min(i,words.length-1)];pool.push({id:"fill-"+i,type:"text",prompt:"Complete the sentence: "+e.en.replace(target,"_____"),answer:target.replace(/[.,!?]/g,""),thai:"เติมคำที่หายไป",hint:"Read the complete sentence and identify the missing grammar or vocabulary word."});}
  });
  const questionForms:Question[]=[
    {id:"question-form-0",type:"text",prompt:"Write a polite English question to ask the interviewer to repeat a question.",answer:"Could you please repeat the question?",accepted:["Could you repeat the question, please?","Would you mind repeating the question?"],thai:"เขียนเป็นประโยคคำถามภาษาอังกฤษอย่างสุภาพ",hint:"Start with Could you please…? and finish with a question mark."},
    {id:"question-form-1",type:"text",prompt:"Ask the interviewer politely to speak more slowly.",answer:"Could you please speak more slowly?",accepted:["Could you speak more slowly, please?"],thai:"เขียนเป็นประโยคคำถามภาษาอังกฤษอย่างสุภาพ",hint:"Use Could you…? + base verb."},
    {id:"question-form-2",type:"text",prompt:"Ask the interviewer to explain the last part again.",answer:"Could you explain the last part again, please?",accepted:["Could you explain the last part again?"],thai:"เขียนเป็นประโยคคำถามภาษาอังกฤษอย่างสุภาพ",hint:"Use Could you explain…?"},
    {id:"question-form-3",type:"text",prompt:"Ask for clarification about one of your job duties.",answer:"Could you explain this job duty, please?",accepted:["Could you explain this job duty?","Could you tell me more about this job duty?"],thai:"เขียนเป็นประโยคคำถามภาษาอังกฤษอย่างสุภาพ",hint:"Use a polite question structure such as Could you…?"},
    {id:"question-form-4",type:"text",prompt:"Ask the interviewer to confirm the work schedule.",answer:"Could you confirm the work schedule, please?",accepted:["Could you confirm the work schedule?","Could you tell me what my work schedule will be?"],thai:"เขียนเป็นประโยคคำถามภาษาอังกฤษอย่างสุภาพ",hint:"Use Could you confirm…?"}
  ];
  pool.push(...questionForms);
  return pool;
}
function makeTestSet(chapter:Chapter, pool:Question[], previous:string[][]):Question[]{
  const recent=new Set(previous.slice(-2).flat());
  const fresh=pool.filter(q=>!recent.has(q.id)&&!recent.has("answer:"+norm(q.answer)));
  const candidates=fresh.length>=9?fresh:pool;
  const selected:Question[]=[];
  const add=(items:Question[],count:number)=>{const before=selected.length;for(const q of shuffle(items)){if(selected.length-before>=count)break;if(!selected.some(x=>x.id===q.id||norm(x.answer)===norm(q.answer)))selected.push(q);}};
  add(candidates.filter(q=>q.id.startsWith("fill-")),2);
  add(candidates.filter(q=>q.id.startsWith("vocab-spelling-")||q.id.startsWith("vocab-clue-")),2);
  add(candidates.filter(q=>q.id.startsWith("sentence-")&&!q.id.startsWith("sentence-order-")),1);
  add(candidates.filter(q=>q.type==="choice"),2);
  add(candidates.filter(q=>q.id.startsWith("question-form-")),1);
  add(candidates.filter(q=>!selected.some(x=>x.id===q.id)),9-selected.length);
  const speakingExample=chapter.examples.find(e=>!selected.some(q=>norm(q.answer)===norm(e.en))) ?? chapter.examples[0];
  selected.push({id:"test-speaking-"+chapter.id+"-"+Date.now(),type:"speak",prompt:"Speaking check: Say this sentence clearly and naturally: “"+speakingExample.en+"”",answer:speakingExample.en,thai:"พูดประโยคตามหลักที่เรียนในบทนี้"});
  return shuffle(selected);
}
function readFlow(chapterId:number):FlowState{
  try{const raw=localStorage.getItem("wat-quest-chapter-flow-v1");if(raw){const all=JSON.parse(raw);return {...emptyFlow,miniGameAt:3+Math.floor(Math.random()*7),...all[chapterId]};}}catch{}
  return {...emptyFlow,miniGameAt:3+Math.floor(Math.random()*7)};
}
export default function ChapterLearningFlow({chapter,onComplete,onTestSubmit}:{chapter:Chapter;onComplete:(score:number)=>void;onTestSubmit:(correct:number,total:number)=>void}){
  const units=chapterLearningPaths[chapter.id-1]??[];
  const pool=useMemo(()=>makePool(chapter),[chapter]);
  const [flow,setFlow]=useState<FlowState>(emptyFlow);
  const [hydrated,setHydrated]=useState(false);
  const [unitIndex,setUnitIndex]=useState(0);
  const [mode,setMode]=useState<"learn"|"choose"|"practice"|"speaking"|"test">("learn");
  const [learningChoice,setLearningChoice]=useState("");
  const [showWatDocuments,setShowWatDocuments]=useState(false);
  const [learningText,setLearningText]=useState("");
  const [learningFeedback,setLearningFeedback]=useState("");
  const [miniGameOpen,setMiniGameOpen]=useState(false);
  const [miniGameFeedback,setMiniGameFeedback]=useState("");
  const [tip,setTip]=useState<LearningTip|null>(null);
  const [tipPhase,setTipPhase]=useState<"enter"|"exit">("enter");
  const [speakingIndex,setSpeakingIndex]=useState(0);
  const [speechStatus,setSpeechStatus]=useState("");
  const [speechTranscript,setSpeechTranscript]=useState("");
  const [testFeedback,setTestFeedback]=useState("");
  const current=units[unitIndex];
  const practiceCurrent=flow.practiceSet[flow.practiceIndex];
  const testAnswered=flow.testSet.filter(q=>(flow.testAnswers[q.id]??"").trim().length>0).length;
  const practiceAnswered=flow.practiceSet.filter(q=>(flow.practiceAnswers[q.id]??"").trim().length>0).length;
  const practiceCurrentAnswered=Boolean(practiceCurrent&&(flow.practiceAnswers[practiceCurrent.id]??"").trim());
  const miniGameTarget=chapter.vocab[(chapter.id+unitIndex)%chapter.vocab.length];
  const miniGameOptions=[miniGameTarget,chapter.vocab[(chapter.id+unitIndex+1)%chapter.vocab.length],chapter.vocab[(chapter.id+unitIndex+2)%chapter.vocab.length]];
  const gatesReady=flow.practiceRounds>=5&&flow.speakingDone;
  const speakingPrompts=(()=>{
    const used=new Set<string>();
    return units.map((u,i)=>{
      const options=u.examples.filter(ex=>/[A-Za-z]/.test(ex.en)&&!used.has(ex.en));
      const chosen=options[0]??chapter.examples.find(ex=>!used.has(ex.en))??chapter.examples[i%chapter.examples.length];
      used.add(chosen.en);
      return {prompt:chosen.en,thai:chosen.th||u.subtitle};
    });
  })();
  const update=(patch:Partial<FlowState>)=>setFlow(prev=>({...prev,...patch}));
  useEffect(()=>{Promise.resolve().then(()=>{const saved=readFlow(chapter.id);setFlow(saved);setMode(saved.testPassed?"choose":(saved.currentMode??(saved.learnDone?"choose":"learn")));setUnitIndex(saved.learnUnitIndex??0);setTip(getLearningTip(chapter,saved.learnUnitIndex??0));setTipPhase("enter");setSpeakingIndex(saved.speakingIndex??0);setMiniGameOpen(saved.miniGamePending&&!saved.miniGameDone);setHydrated(true);});},[chapter]);
  useEffect(()=>{if(!hydrated)return;try{const raw=localStorage.getItem("wat-quest-chapter-flow-v1");const all=raw?JSON.parse(raw):{};localStorage.setItem("wat-quest-chapter-flow-v1",JSON.stringify({...all,[chapter.id]:flow}));}catch{}},[flow,chapter.id,hydrated]);
  const beginPractice=()=>{const used=new Set(flow.practiceHistory.slice(-2).flat());const fresh=pool.filter(q=>!used.has(q.id)&&!used.has("answer:"+norm(q.answer)));const selected:Question[]=[];const addUnique=(items:Question[])=>{for(const q of shuffle(items)){if(selected.length>=10)break;if(!selected.some(x=>norm(x.answer)===norm(q.answer)))selected.push(q);}};addUnique(fresh);if(selected.length<10)addUnique(pool.filter(q=>!selected.some(x=>norm(x.answer)===norm(q.answer))));update({practiceSet:selected.slice(0,10),practiceAnswers:{},practiceIndex:0,practiceSubmitted:false,practiceScore:null,currentMode:"practice"});setMode("practice");};
  const submitPractice=()=>{if(practiceAnswered!==10)return;const ids=flow.practiceSet.flatMap(q=>[q.id,"answer:"+norm(q.answer)]);const score=flow.practiceSet.filter(q=>norm(flow.practiceAnswers[q.id]??"")===norm(q.answer)||Boolean(q.accepted?.some(a=>norm(a)===norm(flow.practiceAnswers[q.id]??"")))).length;update({practiceRounds:flow.practiceRounds+1,practiceHistory:[...flow.practiceHistory,ids],practiceSubmitted:true,practiceScore:score});};
  const beginTest=()=>{const set=makeTestSet(chapter,pool,flow.practiceHistory.concat([flow.testSet.flatMap(q=>[q.id,"answer:"+norm(q.answer)])]));update({testSet:set,testAnswers:{},testSubmitted:false,testScore:null,currentMode:"test"});setTestFeedback("");setMode("test");};
  const submitTest=()=>{
    if(testAnswered!==10)return;
    const correct=flow.testSet.filter(q=>q.type==="speak"?scoreSpeech(flow.testAnswers[q.id]??"",q.answer)>=60:(norm(flow.testAnswers[q.id]??"")===norm(q.answer)||Boolean(q.accepted?.some(a=>norm(a)===norm(flow.testAnswers[q.id]??""))))).length;
    const score=Math.round(correct/10*100);
    const combined=Math.round(score*.8+flow.speakingScore*.2);
    const passed=combined>=80;
    update({testAttempts:flow.testAttempts+1,testSubmitted:true,testScore:score,bestScore:Math.max(flow.bestScore,combined),testPassed:passed});
    onTestSubmit(correct,flow.testSet.length);
    setTestFeedback(passed?"ผ่าน Chapter Test แล้ว · Chapter score "+combined+"%":"ได้ "+score+"% · ต้องได้ Chapter Test อย่างน้อย 80% และคะแนนรวมอย่างน้อย 80% ลองทบทวน Hint แล้วเริ่มข้อสอบรอบใหม่");
    if(passed)onComplete(combined);
  };
  const startRecognition=()=>{
    setSpeechTranscript("");setSpeechStatus("กำลังขอใช้ไมโครโฟน...");
    const w=window as RecognitionWindow;
    const Recognition=w.SpeechRecognition||w.webkitSpeechRecognition;
    if(!Recognition){setSpeechStatus("เบราว์เซอร์นี้ไม่รองรับ Speech Recognition กรุณาใช้ Chrome หรือ Edge เวอร์ชันล่าสุด");return;}
    const rec=new Recognition();rec.lang="en-US";rec.interimResults=false;rec.maxAlternatives=1;
    rec.onstart=()=>setSpeechStatus("กำลังฟัง... พูดประโยคภาษาอังกฤษได้เลย");
    rec.onresult=(e:SpeechEventLike)=>{setSpeechTranscript(e.results[0][0].transcript);setSpeechStatus("รับเสียงแล้ว ตรวจคำที่ระบบรู้จำได้ด้านล่าง");};
    rec.onerror=()=>setSpeechStatus("รับเสียงไม่สำเร็จ กรุณาอนุญาตไมโครโฟนแล้วลองอีกครั้ง");
    rec.start();
  };
  const scoreSpeech=(transcript:string,target:string)=>{
    const words=norm(target).split(" ").filter(w=>w.length>2);
    if(!words.length)return 0;
    const heard=new Set(norm(transcript).split(" "));
    return Math.round(words.filter(w=>heard.has(w)).length/words.length*100);
  };
  const saveSpeaking=()=>{
    if(!speechTranscript.trim())return;
    const score=scoreSpeech(speechTranscript,speakingPrompts[speakingIndex].prompt);
    const answers={...flow.speakingAnswers,[speakingIndex]:speechTranscript};
    const scores={...flow.speakingScores,[speakingIndex]:score};
    const done=units.every((_,i)=>Boolean(answers[i])&&(scores[i]??0)>=60);
    const avg=Math.round(units.reduce((sum,_,i)=>sum+(scores[i]??0),0)/Math.max(1,units.length));
    update({speakingAnswers:answers,speakingScores:scores,speakingDone:done,speakingScore:avg,currentMode:"speaking"});
    setSpeechStatus(score>=60?"ผ่านหัวข้อนี้ · "+score+"% keyword match":"ยังไม่ผ่าน · "+score+"% ลองพูดใหม่โดยเน้นคำสำคัญ");
  };
  const unitExamples=current?.examples??[];
  const vocabularyDetails=current?.kind==="VOCAB"?chapter.vocab.map(word=>({word,note:getVocabularyContext(chapter,word)})):[];
  const showUnit=(next:number)=>{
    setTipPhase("exit");
    window.setTimeout(()=>{
      setUnitIndex(next);update({learnUnitIndex:next});setLearningChoice("");setLearningText("");setLearningFeedback("");
      const nextTip=getLearningTip(chapter,next);setTip(nextTip);setTipPhase("enter");
      if(next>=3&&!flow.miniGameDone&&next===flow.miniGameAt){update({miniGamePending:true});setMiniGameFeedback("");setMiniGameOpen(true);}
    },220);
  };

  if(!hydrated)return <div className="chapter-flow-loading">Preparing your chapter workspace…</div>;
  return <div className="chapter-flow">
    <div className="chapter-flow-top"><div className="chapter-flow-details"><span>CHAPTER {String(chapter.id).padStart(2,"0")} · LEARNING WORKSPACE</span><h2>{chapter.title}</h2><p>{chapter.thaiTitle} · {chapter.goal}</p></div><div className="chapter-flow-progress"><b>{flow.learnDone?"Learn complete":Math.round((unitIndex/Math.max(1,units.length))*100)+"%"}</b><small>{flow.practiceRounds}/5 Practice rounds · Speaking {flow.speakingDone?"Done":"Pending"}</small></div></div>
    {chapter.id===16&&<section className="wat-docs-optional" aria-label="Optional Work and Travel document guide"><div className="wat-docs-optional-head"><div><span className="wat-docs-eyebrow">OPTIONAL REFERENCE · NOT PART OF THE LANGUAGE TEST</span><h3>WAT Documents Guide</h3><p>ความรู้เสริมเกี่ยวกับเอกสารและระบบที่อาจพบในโครงการ Work & Travel — ไม่ต้องท่องจำเพื่อผ่านบทเรียนภาษาอังกฤษ</p></div><button type="button" className="wat-docs-toggle" onClick={()=>setShowWatDocuments(v=>!v)}>{showWatDocuments?"Hide guide":"Explore documents"} <span>{showWatDocuments?"−":"＋"}</span></button></div>{showWatDocuments&&<div className="wat-docs-content"><article><b>SEVIS</b><span className="wat-docs-tag">สำคัญมากสำหรับผู้เข้าร่วม J-1</span><p><strong>Student and Exchange Visitor Information System</strong> คือระบบของรัฐบาลสหรัฐฯ ที่ใช้จัดเก็บและติดตามข้อมูลของนักเรียนและผู้เข้าร่วมโครงการแลกเปลี่ยน เช่น ผู้เข้าร่วม J-1</p><p><strong>ทำไมจึงสำคัญ?</strong> เพราะข้อมูลสถานะการเข้าร่วมโครงการของคุณถูกดูแลผ่านระบบนี้ โดย U.S. sponsor จะเป็นผู้รับผิดชอบข้อมูลในส่วนที่เกี่ยวข้อง การรายงานตัว การอัปเดตข้อมูล และการรักษาสถานะให้ถูกต้องจึงเป็นเรื่องที่ไม่ควรมองข้าม หากมีการเปลี่ยนแปลงข้อมูลหรือเกิดปัญหา ควรติดต่อ sponsor ตามขั้นตอนที่กำหนด</p><small>จำง่าย ๆ: SEVIS คือ “ระบบข้อมูล” ไม่ใช่เอกสารหรือวีซ่า</small></article><article><b>Form DS-2019</b><p>เอกสาร Certificate of Eligibility for Exchange Visitor (J-1) Status ที่ U.S. sponsor ออกให้ แสดงข้อมูลสำคัญเกี่ยวกับประเภทโครงการ sponsor และช่วงเวลาที่ได้รับอนุญาตให้เข้าร่วม</p><small>จำง่าย ๆ: DS-2019 คือเอกสารรับรองการเข้าร่วมโครงการ J-1 ไม่ใช่วีซ่า</small></article><article><b>Form DS-160</b><p>แบบฟอร์มคำร้องขอวีซ่าชั่วคราวออนไลน์ของสหรัฐฯ ผู้สมัครกรอกข้อมูลส่วนตัวและข้อมูลที่เกี่ยวข้องก่อนขั้นตอนสัมภาษณ์วีซ่า</p><small>จำง่าย ๆ: DS-160 คือแบบฟอร์มคำร้องวีซ่าออนไลน์</small></article><p className="wat-docs-disclaimer">หมายเหตุ: เนื้อหานี้เป็นความรู้ทั่วไป ไม่ใช่รายการเอกสารที่ต้องใช้หรือคำแนะนำด้านกฎหมาย ขั้นตอนและข้อกำหนดอาจเปลี่ยนแปลงได้ ควรตรวจสอบกับ U.S. sponsor และเว็บไซต์ทางการก่อนดำเนินการจริง</p></div>}</section>}
    {mode==="learn"&&<><div className="chapter-learn-layout"><section className="chapter-learn-main"><div className="chapter-reading-top"><span>LEARNING UNIT {unitIndex+1} / {units.length} · {current?.minutes??0} MIN</span><span>{Math.round(((unitIndex+1)/Math.max(1,units.length))*100)}% COMPLETE</span></div><div className="progress-track"><div style={{width:((unitIndex+1)/Math.max(1,units.length)*100)+"%"}}/></div><p className="eyebrow">UNIT {unitIndex+1} · GUIDED LEARNING</p><h2>{current?.title}</h2><p className="chapter-unit-subtitle">{current?.subtitle}</p><div className="chapter-focus"><b>LESSON CONTENT</b><p>{current?.explanation}</p></div>{current?.kind==="VOCAB"?<><h3>Vocabulary in context · อ่านความหมายและสถานการณ์</h3><div className="vocabulary-context-list">{vocabularyDetails.map(({word,note})=><article className="vocabulary-context-card" key={word.en}><div className="vocabulary-context-heading"><b>{word.en}</b><span className="vocabulary-core-meaning"><strong>ความหมายหลักของคำ</strong> {note.coreMeaning}</span><span><strong>ความหมายในบริบทนี้</strong> {note.meaning}</span></div><p><strong>บริบทของบทนี้</strong> {note.context}</p><p><strong>ทำไมจึงใช้ความหมายนี้</strong> {note.why}</p><div className="vocabulary-context-example"><b>{note.example}</b><small>{note.exampleTh}</small><button className="audio-button" onClick={()=>{const u=new SpeechSynthesisUtterance(note.example);u.lang="en-US";speechSynthesis.cancel();speechSynthesis.speak(u);}}>▶ Listen</button></div>{note.distinction&&<p className="vocabulary-context-distinction"><strong>ข้อควรแยกความหมาย</strong> {note.distinction}</p>}</article>)}</div></>:unitExamples.length>0&&<><h3>Examples · Read, understand and listen</h3><div className="chapter-page-examples">{unitExamples.map((ex,i)=><div className="chapter-page-example" key={i}><div><b>{ex.en}</b><small>{ex.th}</small></div><button className="audio-button" onClick={()=>{const u=new SpeechSynthesisUtterance(ex.en);u.lang="en-US";speechSynthesis.cancel();speechSynthesis.speak(u);}}>▶ Listen</button></div>)}</div></>}<div className="chapter-unit-activity"><p className="eyebrow">ACTIVE LEARNING TASK</p><h3>{current?.activity}</h3>{(current?.choices.length??0)>0&&<div className="choice-list">{current!.choices.map(choice=><button type="button" key={choice} className={learningFeedback?(choice===current?.answer?"choice answer-correct":learningChoice===choice?"choice selected-choice answer-wrong":"choice"):(learningChoice===choice?"choice selected-choice":"choice")} disabled={Boolean(learningFeedback)} onClick={()=>{if(learningFeedback)return;setLearningChoice(choice);setLearningFeedback(choice===current?.answer?"Correct! "+(current?.feedback??"That is the correct answer."):"Wrong. The correct answer is: "+current!.answer+". "+(current?.feedback??"Review this answer before continuing."));}}>{choice}</button>)}</div>}{current?.kind==="BUILD"&&<textarea className="answer-input chapter-writing-input" value={learningText} disabled={Boolean(learningFeedback)} onChange={e=>setLearningText(e.target.value)} placeholder="Write your own English sentence here…"/>}{current?.kind==="SPEAK"&&<div className="chapter-speaking-task"><button className="secondary-button" onClick={startRecognition}>🎙 Speak the mission</button>{speechStatus&&<p className="hint-copy">{speechStatus}</p>}{speechTranscript&&<p>{speechTranscript}</p>}</div>}{current?.choices.length>0&&learningFeedback&&<p className={`feedback ${learningFeedback.startsWith("Correct!")?"good":"wrong"}`} role="status">{learningFeedback}</p>}{current?.kind==="BUILD"&&<><button className="primary-button" onClick={()=>setLearningFeedback("Draft saved. Compare your sentence with the pattern: "+chapter.pattern)} disabled={learningText.trim().length<5||Boolean(learningFeedback)}>Review my sentence</button>{learningFeedback&&<p className={`feedback ${learningFeedback.startsWith("Correct!")||learningFeedback.startsWith("Draft saved.")?"good":"wrong"}`} role="status">{learningFeedback}</p>}</>}<p className="hint-copy">Complete the learning activity, then continue to the next unit.</p></div><div className="chapter-remember"><b>STUDY NOTE</b><p>{current?.feedback}</p></div><div className="chapter-page-actions"><button className="secondary-button" disabled={unitIndex===0} onClick={()=>showUnit(Math.max(0,unitIndex-1))}>← Previous</button><span>Unit {unitIndex+1} of {units.length}</span>{unitIndex<units.length-1?<button className="primary-button" disabled={!learningFeedback} onClick={()=>showUnit(unitIndex+1)}>Next →</button>:<button className="primary-button" disabled={!learningFeedback} onClick={()=>{update({learnDone:true,learnUnitIndex:units.length-1,currentMode:"choose"});setMode("choose");}}>Finish Learn →</button>}</div></section></div>
      {tip&&mode==="learn"&&<aside key={chapter.id+"-"+unitIndex} className={"learning-tip-toast tip-"+tipPhase} role="status" aria-live="polite"><span className="learning-tip-label">LEARNING TIP</span><b>{tip.title}</b><p>{tip.body}</p></aside>}
      {miniGameOpen&&<div className="mini-game-overlay"><section className="mini-game-card"><span>QUICK BRAIN BREAK · CHAPTER VOCAB</span><h3>Mini word challenge</h3><p>เลือกความหมายของคำศัพท์ที่เกี่ยวข้องกับบทนี้</p><b className="mini-game-word">{chapter.vocab[(chapter.id+unitIndex)%chapter.vocab.length].en}</b><div className="choice-list">{miniGameOptions.map(v=><button className="choice" key={v.en} onClick={()=>{const target=chapter.vocab[(chapter.id+unitIndex)%chapter.vocab.length];if(v.en===target.en){update({miniGameDone:true,miniGamePending:false});setMiniGameFeedback("");setMiniGameOpen(false);}else setMiniGameFeedback("ยังไม่ถูก ลองดูคำศัพท์อีกครั้งนะ");}}>{v.th}</button>)}</div>{miniGameFeedback&&<p className="feedback">{miniGameFeedback}</p>}<small>เกมสั้น ๆ เพื่อพักสมอง ก่อนกลับไปเรียนต่อ</small></section></div>}</>}
    {mode==="choose"&&<section className="chapter-mode-screen"><p className="eyebrow">LEARN COMPLETE · CHAPTER {chapter.id}</p><h2>Choose your training mode</h2><p>เลือกทำทั้งสองโหมดให้ครบก่อนปลดล็อก Chapter Test</p><div className="chapter-mode-grid"><button className="chapter-mode-card" onClick={beginPractice}><span>01 · PRACTICE</span><b>Practice</b><strong>{flow.practiceRounds}/5 rounds completed</strong><small>10 randomized questions per round · Unlimited retries</small><em>{flow.practiceRounds>=5?"Minimum requirement met":"Required · Complete at least 5 rounds"}</em></button><button className="chapter-mode-card" onClick={()=>{update({currentMode:"speaking"});setMode("speaking");}}><span>02 · SPEAKING</span><b>Speaking</b><strong>{flow.speakingDone?"Completed · "+flow.speakingScore+"%":units.filter((_,i)=>(flow.speakingScores[i]??0)>=60).length+"/"+units.length+" topics passed"}</strong><small>Speak through every learning topic · 20% of chapter score</small><em>{flow.speakingDone?"Speaking completed":"Required · 10 speaking missions"}</em></button></div><button className="text-button chapter-review-link" onClick={()=>{setTip(getLearningTip(chapter,unitIndex));setTipPhase("enter");update({currentMode:"learn"});setMode("learn");}}>← Review Learn content</button><div className="chapter-test-unlock">{flow.testPassed?<><b>Chapter passed · {flow.bestScore}% weighted score</b><p>คุณผ่าน Chapter นี้แล้ว สามารถกลับไปทบทวน Learn หรือกลับไปยังรายการ Chapter เพื่อเรียนบทถัดไป</p></>:gatesReady?<><b>Chapter Test unlocked</b><p>Practice and Speaking requirements completed. Chapter Test contributes 80% of the final score.</p><button className="primary-button" onClick={beginTest}>Start Chapter Test →</button></>:<><b>Chapter Test is locked</b><p>Complete at least 5 Practice rounds and all Speaking missions to unlock the final test.</p><small>Practice: {flow.practiceRounds}/5 · Speaking: {flow.speakingDone?"Complete":"Incomplete"}</small></>}</div></section>}
    {mode==="practice"&&<section className="chapter-assessment-panel"><div className="assessment-heading"><div><span>01 · PRACTICE ROUND {flow.practiceRounds+1}</span><h2>Practice · 10 questions</h2><p>เลือกหรือพิมพ์คำตอบได้ เปลี่ยนคำตอบและย้อนกลับได้จนกว่าจะกด Submit</p></div><b>{practiceAnswered}/10 answered</b></div>{!flow.practiceSubmitted?<><div className="assessment-question"><small>QUESTION {flow.practiceIndex+1} / 10 · {practiceCurrent?.type.toUpperCase()}</small><h3>{practiceCurrent?.prompt}</h3>{practiceCurrent?.thai&&<p>{practiceCurrent.thai}</p>}{practiceCurrent?.choices?<div className="choice-list">{practiceCurrent.choices.map(c=><button className={flow.practiceAnswers[practiceCurrent.id]===c?"choice selected-choice":"choice"} key={c} onClick={()=>update({practiceAnswers:{...flow.practiceAnswers,[practiceCurrent.id]:c}})}>{c}</button>)}</div>:<input className="answer-input" value={flow.practiceAnswers[practiceCurrent?.id??""]??""} onChange={e=>update({practiceAnswers:{...flow.practiceAnswers,[practiceCurrent?.id??""]:e.target.value}})} placeholder="Type your English answer…"/>}</div><div className="assessment-navigation"><button className="secondary-button" disabled={flow.practiceIndex===0} onClick={()=>update({practiceIndex:Math.max(0,flow.practiceIndex-1)})}>← Previous</button><span>{flow.practiceIndex+1} / 10</span><button className="secondary-button" disabled={flow.practiceIndex===9||!practiceCurrentAnswered} onClick={()=>update({practiceIndex:Math.min(9,flow.practiceIndex+1)})}>Next →</button></div><button className="primary-button" disabled={practiceAnswered!==10} onClick={submitPractice}>Submit this round →</button>{!practiceCurrentAnswered&&<p className="hint-copy" role="status">กรุณาตอบคำถามข้อนี้ก่อนจึงจะไปข้อถัดไปได้</p>}</>:<><div className="feedback good">Practice round submitted · Score: {flow.practiceScore}/10. This round is now locked; start a new randomized round to practise again.</div><p>Rounds completed: <b>{flow.practiceRounds}/5</b>. Practice has no score threshold; the requirement is five submitted rounds.</p><button className="primary-button" onClick={beginPractice}>Start a new randomized round →</button><button className="text-button" onClick={()=>{update({currentMode:"choose"});setMode("choose");}}>Back to chapter modes</button></>}</section>}
    {mode==="speaking"&&<section className="chapter-assessment-panel"><div className="assessment-heading"><div><span>02 · SPEAKING · 20% OF CHAPTER SCORE</span><h2>Speaking missions</h2><p>พูดตามประโยคตัวอย่างของแต่ละ Learning Unit ให้ระบบรู้จำคำสำคัญได้อย่างน้อย 60%</p></div><b>{speakingIndex+1}/{units.length}</b></div><div className="assessment-question"><small>TOPIC {speakingIndex+1} · {units[speakingIndex]?.title}</small><p>{speakingPrompts[speakingIndex]?.thai}</p><div className="speaking-target">{speakingPrompts[speakingIndex]?.prompt}<button className="audio-button" onClick={()=>{const u=new SpeechSynthesisUtterance(speakingPrompts[speakingIndex].prompt);u.lang="en-US";speechSynthesis.cancel();speechSynthesis.speak(u);}}>▶ Listen</button></div><button className="primary-button" onClick={startRecognition}>🎙 Start speaking</button>{speechStatus&&<p className="hint-copy">{speechStatus}</p>}{speechTranscript&&<div className="speech-result"><b>Speech recognition</b><p>{speechTranscript}</p><button className="secondary-button" onClick={saveSpeaking}>Submit speaking attempt</button></div>}{flow.speakingScores[speakingIndex]!==undefined&&<p className="feedback good">Latest keyword match: {flow.speakingScores[speakingIndex]}%</p>}</div><div className="assessment-navigation"><button className="secondary-button" disabled={speakingIndex===0} onClick={()=>{setSpeakingIndex(Math.max(0,speakingIndex-1));update({speakingIndex:Math.max(0,speakingIndex-1)});setSpeechTranscript("");setSpeechStatus("");}}>← Previous topic</button><span>{speakingIndex+1} / {units.length}</span><button className="secondary-button" disabled={speakingIndex===units.length-1} onClick={()=>{setSpeakingIndex(Math.min(units.length-1,speakingIndex+1));update({speakingIndex:Math.min(units.length-1,speakingIndex+1)});setSpeechTranscript("");setSpeechStatus("");}}>Next topic →</button></div><div className="speaking-summary"><b>Speaking score: {flow.speakingScore}% · {flow.speakingDone?"Passed":"In progress"}</b><p>แต่ละหัวข้อต้องได้ keyword match อย่างน้อย 60% คะแนนนี้วัดจากข้อความที่ Speech Recognition ถอดเสียงได้ ไม่ใช่การประเมินสำเนียงหรือการออกเสียงโดยตรง คุณสามารถบันทึกเสียงใหม่เพื่อปรับคะแนนได้</p></div><button className="secondary-button" onClick={()=>{update({currentMode:"choose"});setMode("choose");}}>Back to chapter modes</button></section>}
    {mode==="test"&&<section className="chapter-assessment-panel"><div className="assessment-heading"><div><span>03 · CHAPTER TEST · 80% OF CHAPTER SCORE</span><h2>Chapter {chapter.id} · Final assessment</h2><p>10 questions across vocabulary, grammar, sentence writing and speaking. Pass mark: 80%.</p></div><b>{testAnswered}/10 answered</b></div>{flow.testAttempts>0&&<div className="test-hint-panel"><b>Hint mode · Review round {flow.testAttempts+1}</b><p>อ่านคำใบ้ก่อนตอบ แล้วลองนึกถึง Grammar focus, sentence pattern และ vocabulary ที่เรียนในบทนี้</p></div>}{!flow.testSubmitted?<><div className="chapter-quiz-list">{flow.testSet.map((q,i)=><article className="chapter-quiz-item" key={q.id}><div className="quiz-question-head"><span>Q{i+1}</span><b>{q.prompt}</b></div>{q.thai&&<small>{q.thai}</small>}{q.hint&&flow.testAttempts>0&&<p className="test-question-hint">Hint: {q.hint}</p>}{q.type==="choice"?<div className="choice-list">{q.choices?.map(c=><button className={flow.testAnswers[q.id]===c?"choice selected-choice":"choice"} key={c} onClick={()=>update({testAnswers:{...flow.testAnswers,[q.id]:c}})}>{c}</button>)}</div>:q.type==="speak"?<div className="test-speaking-control"><button className="primary-button" onClick={startRecognition}>🎙 Speak answer</button>{flow.testAnswers[q.id]&&<p>Recognized: {flow.testAnswers[q.id]}</p>}{speechStatus&&<p className="hint-copy">{speechStatus}</p>}{speechTranscript&&<button className="secondary-button" onClick={()=>update({testAnswers:{...flow.testAnswers,[q.id]:speechTranscript}})}>Use latest speech transcript</button>}</div>:<input className="answer-input" value={flow.testAnswers[q.id]??""} onChange={e=>update({testAnswers:{...flow.testAnswers,[q.id]:e.target.value}})} placeholder="Type your answer in English…"/>}</article>)}</div><button className="primary-button" disabled={testAnswered!==10} onClick={submitTest}>Submit Chapter Test →</button></>:<><div className={flow.testPassed?"feedback good":"test-result-panel"}><b>{flow.testPassed?"Chapter passed!":"Not passed yet"}</b><p>Test score: {flow.testScore}% · Speaking: {flow.speakingScore}% · Weighted Chapter score: {Math.round((flow.testScore??0)*.8+flow.speakingScore*.2)}%</p><p>{testFeedback}</p></div>{!flow.testPassed&&<button className="primary-button" onClick={beginTest}>Start a new test attempt →</button>}<button className="secondary-button" onClick={()=>{update({currentMode:"choose"});setMode("choose");}}>Back to chapter modes</button></>}</section>}
  </div>;
}
