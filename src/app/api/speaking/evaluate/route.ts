import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const maxDuration = 60;

type Evaluation = {
  relevance:number; completeness:number; grammar:number; vocabulary:number;
  strengths:string[]; improvements:string[]; improvedAnswer:string; summary:string;
};
const clampScore=(value:unknown)=>Math.max(1,Math.min(5,Math.round(Number(value)||1)));
const safeList=(value:unknown)=>Array.isArray(value)?value.map(String).slice(0,4):[];

export async function POST(request:NextRequest) {
  const supabase=await createClient();
  const {data:{user},error:authError}=await supabase.auth.getUser();
  if(authError||!user)return NextResponse.json({error:"กรุณาเข้าสู่ระบบก่อนส่งคำตอบ"}, {status:401});
  const apiKey=process.env.OPENAI_API_KEY;
  if(!apiKey)return NextResponse.json({error:"ยังไม่ได้ตั้งค่า OPENAI_API_KEY บนเซิร์ฟเวอร์"}, {status:503});
  try {
    const form=await request.formData();
    const question=String(form.get("question")||"").trim();
    const chapterId=String(form.get("chapterId")||"");
    const typedTranscript=String(form.get("transcript")||"").trim();
    const audio=form.get("audio");
    if(!question)return NextResponse.json({error:"Question is required"}, {status:400});
    let transcript=typedTranscript;
    if(audio instanceof File && audio.size>0) {
      if(audio.size>20*1024*1024)return NextResponse.json({error:"ไฟล์เสียงมีขนาดเกิน 20 MB"}, {status:413});
      if(!audio.type.startsWith("audio/") && audio.type!=="application/octet-stream")return NextResponse.json({error:"ไฟล์ที่ส่งมาไม่ใช่ไฟล์เสียง"}, {status:400});
      const body=new FormData();
      body.append("file",audio,audio.name||("speaking-chapter-"+chapterId+".webm"));
      body.append("model","whisper-1");body.append("language","en");body.append("response_format","json");
      const transcription=await fetch("https://api.openai.com/v1/audio/transcriptions",{method:"POST",headers:{Authorization:"Bearer "+apiKey},body});
      const transcriptionResult=await transcription.json().catch(()=>({}));
      if(!transcription.ok)return NextResponse.json({error:transcriptionResult.error?.message||"Speech-to-text service failed"}, {status:502});
      transcript=typedTranscript||String(transcriptionResult.text||"").trim();
    }
    if(!transcript)return NextResponse.json({error:"ไม่พบคำพูดในเสียง กรุณาลองบันทึกใหม่หรือพิมพ์ Transcript"}, {status:422});
    const systemPrompt="You are a supportive English speaking-test evaluator for beginner Thai learners preparing for a US Work and Travel employer interview. Evaluate only the transcript text, not accent, pronunciation, vocal confidence, pace, or audio fluency. Never claim to have assessed those audio qualities. Be encouraging, specific, and fair to beginner-level English. Do not penalize a truthful short answer solely for being simple. Return valid JSON only with keys: relevance (integer 1-5), completeness (integer 1-5), grammar (integer 1-5), vocabulary (integer 1-5), strengths (array of 1-3 short strings), improvements (array of 1-3 actionable short strings), improvedAnswer (a natural, honest beginner-friendly model answer that does not invent personal facts; use placeholders where needed), summary (2 short sentences). Scores: 1 very limited, 3 understandable/developing, 5 clear and effective.";
    const userPrompt="Chapter "+chapterId+". Interview question: "+question+"\nLearner's spoken transcript: "+transcript+"\nEvaluate relevance to the question, completeness, grammar, and vocabulary. Provide a concise model answer using only facts present in the transcript; if details are missing, use [your detail] placeholders.";
    const completion=await fetch("https://api.openai.com/v1/chat/completions",{
      method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+apiKey},
      body:JSON.stringify({model:"gpt-4o-mini",temperature:0.2,response_format:{type:"json_object"},messages:[{role:"system",content:systemPrompt},{role:"user",content:userPrompt}]})
    });
    const completionResult=await completion.json().catch(()=>({}));
    if(!completion.ok)return NextResponse.json({error:completionResult.error?.message||"AI evaluation service failed"}, {status:502});
    const content=completionResult.choices?.[0]?.message?.content;
    if(typeof content!=="string")return NextResponse.json({error:"AI did not return an evaluation"}, {status:502});
    let parsed:Record<string,unknown>;
    try{parsed=JSON.parse(content);}catch{return NextResponse.json({error:"AI evaluation response was invalid"}, {status:502});}
    const evaluation:Evaluation={
      relevance:clampScore(parsed.relevance),completeness:clampScore(parsed.completeness),
      grammar:clampScore(parsed.grammar),vocabulary:clampScore(parsed.vocabulary),
      strengths:safeList(parsed.strengths),improvements:safeList(parsed.improvements),
      improvedAnswer:String(parsed.improvedAnswer||"").slice(0,1800),summary:String(parsed.summary||"").slice(0,600)
    };
    const score=Math.round((evaluation.relevance+evaluation.completeness+evaluation.grammar+evaluation.vocabulary)/20*100);
    return NextResponse.json({transcript,evaluation:{...evaluation,score}});
  } catch(error) {
    console.error("Speaking evaluation error:",error);
    return NextResponse.json({error:"เกิดข้อผิดพลาดในการประเมินเสียง กรุณาลองใหม่"}, {status:500});
  }
}
