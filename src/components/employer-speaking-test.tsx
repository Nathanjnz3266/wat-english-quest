"use client";

import { useEffect, useRef, useState } from "react";
import { employerSpeakingQuestions } from "../data/employer-speaking-questions";

type Evaluation = { score:number; relevance:number; completeness:number; grammar:number; vocabulary:number; strengths:string[]; improvements:string[]; improvedAnswer:string; summary:string };
type SavedAnswer = { transcript:string; submitted:boolean; evaluation?:Evaluation; savedAt:string };
type RecorderStatus = "idle"|"recording"|"ready";
type Props = { chapterId:number; chapterTitle:string; onComplete:()=>void };

export default function EmployerSpeakingTest({chapterId,chapterTitle,onComplete}:Props) {
  const questions=employerSpeakingQuestions[chapterId-1]??[];
  const storageKey=`wat-employer-speaking-v1-chapter-${chapterId}`;
  const [index,setIndex]=useState(0);
  const [answers,setAnswers]=useState<SavedAnswer[]>([]);
  const [loaded,setLoaded]=useState(false);
  const [transcript,setTranscript]=useState("");
  const [recording,setRecording]=useState<RecorderStatus>("idle");
  const [seconds,setSeconds]=useState(0);
  const [audioUrl,setAudioUrl]=useState("");
  const [audioBlob,setAudioBlob]=useState<Blob|null>(null);
  const [busy,setBusy]=useState(false);
  const [notice,setNotice]=useState("");
  const [error,setError]=useState("");
  const recorder=useRef<MediaRecorder|null>(null);
  const stream=useRef<MediaStream|null>(null);
  const chunks=useRef<BlobPart[]>([]);
  const timer=useRef<ReturnType<typeof setInterval>|null>(null);
  const audioUrlRef=useRef("");
  const current=questions[index];
  const completed=answers.filter(a=>a.submitted).length;
  const saved=answers[index];
  const allDone=questions.length>0&&completed===questions.length;

  useEffect(()=>{
    const restore=async()=>{
      let localAnswers:SavedAnswer[]=[];
      try {
        const raw=localStorage.getItem(storageKey);
        if(raw) {
          const parsed=JSON.parse(raw);
          if(Array.isArray(parsed))localAnswers=parsed;
        }
      } catch {}
      let merged=localAnswers;
      try {
        const response=await fetch("/api/speaking/attempts?chapterId="+chapterId,{cache:"no-store"});
        if(response.ok) {
          const result=await response.json();
          if(Array.isArray(result.answers)) {
            merged=[...localAnswers];
            result.answers.forEach((answer:SavedAnswer|null,i:number)=>{if(answer)merged[i]=answer;});
          }
        }
      } catch {}
      if(merged.length) {
        setAnswers(merged);
        setTranscript(merged[0]?.transcript??"");
      }
      setLoaded(true);
    };
    void restore();
  },[storageKey,chapterId]);
  useEffect(()=>{if(loaded)localStorage.setItem(storageKey,JSON.stringify(answers));},[answers,loaded,storageKey]);
  useEffect(()=>{audioUrlRef.current=audioUrl;},[audioUrl]);
  useEffect(()=>()=>{if(timer.current)clearInterval(timer.current);if(recorder.current?.state==="recording")recorder.current.stop();stream.current?.getTracks().forEach(t=>t.stop());if(audioUrlRef.current)URL.revokeObjectURL(audioUrlRef.current);},[]);


  const stopTracks=()=>{stream.current?.getTracks().forEach(t=>t.stop());stream.current=null;};
  const start=async()=>{
    setError("");setNotice("");
    if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder==="undefined"){setError("เบราว์เซอร์นี้ไม่รองรับการอัดเสียง กรุณาใช้ Chrome หรือ Edge เวอร์ชันล่าสุด");return;}
    try{
      const live=await navigator.mediaDevices.getUserMedia({audio:true});stream.current=live;chunks.current=[];setTranscript("");
      const type=["audio/webm;codecs=opus","audio/webm","audio/mp4"].find(t=>MediaRecorder.isTypeSupported(t));
      const rec=type?new MediaRecorder(live,{mimeType:type}):new MediaRecorder(live);recorder.current=rec;
      rec.ondataavailable=e=>{if(e.data.size)chunks.current.push(e.data);};
      rec.onstop=()=>{const blob=new Blob(chunks.current,{type:rec.mimeType||"audio/webm"});setAudioBlob(blob);const url=URL.createObjectURL(blob);setAudioUrl(url);setRecording("ready");stopTracks();};
      rec.onerror=()=>{setError("บันทึกเสียงไม่สำเร็จ กรุณาลองใหม่");stopTracks();setRecording("idle");};
      rec.start();setRecording("recording");setSeconds(0);timer.current=setInterval(()=>setSeconds(v=>v+1),1000);
    }catch(e){stopTracks();setError(e instanceof DOMException&&e.name==="NotAllowedError"?"กรุณาอนุญาตให้เว็บไซต์ใช้ไมโครโฟนก่อนเริ่มบันทึก":"ไม่สามารถเปิดไมโครโฟนได้ ตรวจสอบอุปกรณ์และสิทธิ์การใช้งาน");}
  };
  const stop=()=>{if(timer.current)clearInterval(timer.current);timer.current=null;if(recorder.current?.state==="recording")recorder.current.stop();};
  const persistAttempt=async(value:string,evaluation?:Evaluation)=>{
    const response=await fetch("/api/speaking/attempts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({chapterId,questionIndex:index+1,question:current.question,transcript:value,evaluation})});
    if(!response.ok)throw new Error("บันทึกประวัติขึ้นบัญชีไม่สำเร็จ คำตอบยังอยู่ในอุปกรณ์นี้");
  };
  const saveAnswer=(value:string,evaluation?:Evaluation)=>{
    setAnswers(prev=>{const next=[...prev];next[index]={transcript:value,submitted:true,evaluation,savedAt:new Date().toISOString()};return next;});
  };
  const submit=async()=>{
    if(!audioBlob&&!transcript.trim()){setError("กรุณาบันทึกเสียงหรือพิมพ์ Transcript ก่อนส่งคำตอบ");return;}
    setBusy(true);setError("");setNotice("กำลังแปลงเสียงและวิเคราะห์คำตอบด้วย AI…");
    try{
      const form=new FormData();form.append("chapterId",String(chapterId));form.append("question",current.question);form.append("transcript",transcript.trim());
      if(audioBlob)form.append("audio",audioBlob,`chapter-${chapterId}-question-${index+1}.${audioBlob.type.includes("mp4")?"m4a":"webm"}`);
      const response=await fetch("/api/speaking/evaluate",{method:"POST",body:form});
      const result=await response.json();
      if(!response.ok){
        if(response.status===503&&transcript.trim()){
          saveAnswer(transcript.trim());
          try{await persistAttempt(transcript.trim());setNotice("บันทึกคำตอบแล้ว แต่ยังไม่มี OPENAI_API_KEY จึงยังไม่สามารถประเมินด้วย AI ได้ เพิ่ม API key ใน Environment Variables เพื่อเปิดการประเมิน");}catch(e){setNotice(e instanceof Error?e.message:"บันทึกไว้ในอุปกรณ์นี้แล้ว");}
          return;
        }
        throw new Error(result.error||"ไม่สามารถประเมินคำตอบได้ กรุณาลองอีกครั้ง");
      }
      const text=String(result.transcript||transcript).trim();
      setTranscript(text);saveAnswer(text,result.evaluation);
      try{await persistAttempt(text,result.evaluation);setNotice("ส่งคำตอบ ประเมิน และบันทึกประวัติเรียบร้อยแล้ว");}catch(e){setNotice(e instanceof Error?e.message:"AI ประเมินแล้ว แต่บันทึกประวัติออนไลน์ไม่สำเร็จ");}
    }catch(e){setError(e instanceof Error?e.message:"เกิดข้อผิดพลาดในการส่งคำตอบ");}
    finally{setBusy(false);}
  };
  const resetCurrent=()=>{
    if(recording==="recording")stop();
    if(audioUrl)URL.revokeObjectURL(audioUrl);
    setAudioUrl("");setAudioBlob(null);setRecording("idle");setSeconds(0);setTranscript("");setNotice("");setError("");
  };
  const goTo=(next:number)=>{if(next<0||next>=questions.length||recording==="recording")return;if(audioUrl)URL.revokeObjectURL(audioUrl);setAudioUrl("");setAudioBlob(null);setRecording("idle");setSeconds(0);setTranscript(answers[next]?.transcript??"");setNotice("");setError("");setIndex(next);};
  const time=`${String(Math.floor(seconds/60)).padStart(2,"0")}:${String(seconds%60).padStart(2,"0")}`;
  const evaluation=saved?.evaluation;

  if(!loaded)return <section className="speaking-test-card"><p>Loading your speaking test…</p></section>;
  return <section className="speaking-test-card" aria-label={`Chapter ${chapterId} speaking test`}>
    <header className="speaking-test-header"><div><span className="speaking-test-eyebrow">03 · PRACTICE / CHAPTER {String(chapterId).padStart(2,"0")}</span><h3>{chapterTitle} · Speaking Test</h3><p>ตอบคำถามสัมภาษณ์เป็นภาษาอังกฤษด้วยเสียงของคุณ ระบบจะถอดเสียงและให้คำแนะนำเพื่อพัฒนาคำตอบ</p></div><div className="speaking-test-count">{completed}/{questions.length}<small>SUBMITTED</small></div></header>
    <div className="speaking-progress"><span style={{width:`${completed/questions.length*100}%`}}/></div>
    <div className="speaking-question-nav">{questions.map((q,i)=><button type="button" key={i} onClick={()=>goTo(i)} className={i===index?"active":answers[i]?.submitted?"done":""} disabled={recording==="recording"} aria-label={`Question ${i+1}`}>{answers[i]?.submitted?"✓":String(i+1).padStart(2,"0")}</button>)}</div>
    {allDone?<div className="speaking-finish"><span>CHAPTER PRACTICE COMPLETE</span><h4>You have answered all {questions.length} questions.</h4><p>คะแนนและคำแนะนำถูกบันทึกไว้ในอุปกรณ์นี้แล้ว คุณสามารถกลับมาทบทวนแต่ละคำตอบได้</p><div className="speaking-finish-actions"><button type="button" className="speaking-secondary" onClick={()=>goTo(0)}>Review answers</button><button type="button" className="speaking-primary" onClick={onComplete}>Complete Practice · Continue →</button></div></div>:<>
      <div className="speaking-question"><span>QUESTION {String(index+1).padStart(2,"0")} / {String(questions.length).padStart(2,"0")}</span><h4>{current.question}</h4><p>{current.thai}</p><small>TIP · {current.tip}</small><button type="button" className="speaking-listen" onClick={()=>{if("speechSynthesis"in window){window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(current.question);u.lang="en-US";u.rate=.88;window.speechSynthesis.speak(u);}}}>▶ Listen to question</button></div>
      <div className="speaking-recorder">
        <div className="speaking-recorder-top"><div><span className={recording==="recording"?"live-dot":""}/><b>{recording==="recording"?"RECORDING":recording==="ready"?"RECORDING READY":"MICROPHONE READY"}</b></div><strong>{time}</strong></div>
        <div className="speaking-controls">{recording==="recording"?<button type="button" className="speaking-stop" onClick={stop}>■ Stop recording</button>:<button type="button" className="speaking-primary" onClick={start}>● {recording==="ready"?"Record again":"Start recording"}</button>}{recording==="ready"&&<button type="button" className="speaking-secondary" onClick={resetCurrent}>Discard & retry</button>}</div>
        {audioUrl&&<audio className="speaking-audio" controls src={audioUrl}/>}
        <label className="speaking-transcript-label" htmlFor={`speaking-transcript-${chapterId}`}>Transcript / คำตอบที่พูด (แก้ไขข้อความได้)</label>
        <textarea id={`speaking-transcript-${chapterId}`} value={transcript} onChange={e=>setTranscript(e.target.value)} placeholder="หลังส่งเสียง ระบบ AI จะถอดเสียงให้อัตโนมัติ หรือพิมพ์คำตอบที่คุณพูดไว้ได้…" rows={4}/>
        <p className="speaking-privacy">เสียงจะถูกส่งไปยังระบบประเมินเพื่อถอดเสียง และไม่ถูกบันทึกเป็นไฟล์ถาวรในเว็บไซต์</p>
        {error&&<p className="speaking-error" role="alert">{error}</p>}{notice&&<p className="speaking-notice" role="status">{notice}</p>}
        <button type="button" className="speaking-submit" disabled={busy||recording==="recording"} onClick={submit}>{busy?"Evaluating…":"Submit answer · Transcribe & evaluate with AI"}</button>
      </div>
      {evaluation&&<div className="speaking-feedback"><div className="speaking-score"><strong>{evaluation.score}/100</strong><span>AI SPEAKING SCORE</span></div><p>{evaluation.summary}</p><div className="speaking-rubric">{[["Relevance",evaluation.relevance],["Completeness",evaluation.completeness],["Grammar",evaluation.grammar],["Vocabulary",evaluation.vocabulary]].map(([name,value])=><div key={String(name)}><span>{name}</span><b>{value}/5</b></div>)}</div><div className="speaking-feedback-columns"><div><b>What you did well</b><ul>{evaluation.strengths.map((x,i)=><li key={i}>{x}</li>)}</ul></div><div><b>How to improve</b><ul>{evaluation.improvements.map((x,i)=><li key={i}>{x}</li>)}</ul></div></div><div className="speaking-model-answer"><b>Suggested improved answer</b><p>{evaluation.improvedAnswer}</p></div></div>}
      {saved?.submitted&&!evaluation&&<div className="speaking-notice">คำตอบนี้บันทึกแล้ว แต่ยังไม่มี AI feedback · เพิ่ม API key เพื่อเปิดการประเมิน</div>}
      <div className="speaking-question-footer"><button type="button" className="speaking-secondary" disabled={index===0||recording==="recording"} onClick={()=>goTo(index-1)}>← Previous</button><button type="button" className="speaking-secondary" disabled={index===questions.length-1||recording==="recording"} onClick={()=>goTo(index+1)}>Next question →</button></div>
    </>}
  </section>;
}
