import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const chapterIds:Record<number,string>={
  1:"53399888-6bb2-45ae-8bc3-5c9096308a58",
  2:"b79e6139-bf07-4f1c-a513-29ea27172a34",
  3:"1dd29737-6229-44d5-8e7e-1058035ac06a",
  4:"a7932e5c-bfeb-4fe6-99f5-cef572ef253f",
  5:"73b57b13-5dc5-435a-a47e-ad60d96b92b6",
  6:"5873a997-a4d5-4e5e-a6c3-ac750abd89d4",
  7:"7da627cf-865a-46f9-a56d-34e6bb6f4272"
};

export async function GET(request:NextRequest) {
  try {
    const supabase=await createClient();
    const {data:{user},error:authError}=await supabase.auth.getUser();
    if(authError||!user)return NextResponse.json({error:"Unauthorized"},{status:401});
    const chapterId=Number(request.nextUrl.searchParams.get("chapterId"));
    const dbChapterId=chapterIds[chapterId];
    if(!dbChapterId)return NextResponse.json({error:"Invalid chapter"},{status:400});
    const {data,error}=await supabase.from("speaking_attempts")
      .select("mission_number,transcript,feedback,passed,attempted_at")
      .eq("user_id",user.id).eq("chapter_id",dbChapterId)
      .order("attempted_at",{ascending:false});
    if(error)return NextResponse.json({error:"Unable to load speaking attempts"},{status:500});
    const latest=new Map<number,typeof data[number]>();
    for(const row of data??[])if(!latest.has(row.mission_number))latest.set(row.mission_number,row);
    const answers=Array.from({length:5},(_,i)=>{
      const row=latest.get(i+1);
      const feedback=row?.feedback as Record<string,unknown>|undefined;
      return row?{transcript:row.transcript??"",submitted:true,evaluation:feedback?.evaluation??undefined,savedAt:row.attempted_at}:null;
    });
    return NextResponse.json({answers});
  } catch {
    return NextResponse.json({error:"Unable to load speaking attempts"},{status:500});
  }
}

export async function POST(request:NextRequest) {
  try {
    const supabase=await createClient();
    const {data:{user},error:authError}=await supabase.auth.getUser();
    if(authError||!user)return NextResponse.json({error:"Unauthorized"},{status:401});
    const body=await request.json();
    const chapterId=Number(body.chapterId);
    const questionIndex=Number(body.questionIndex);
    const dbChapterId=chapterIds[chapterId];
    const transcript=String(body.transcript??"").trim();
    const question=String(body.question??"").trim();
    if(!dbChapterId||!Number.isInteger(questionIndex)||questionIndex<1||questionIndex>5||!transcript||transcript.length>5000||!question||question.length>500)return NextResponse.json({error:"Invalid speaking attempt"},{status:400});
    const evaluation=body.evaluation&&typeof body.evaluation==="object"?body.evaluation:null;
    const score=evaluation?Math.max(0,Math.min(100,Number(evaluation.score)||0)):null;
    const feedback={question,evaluation};
    const {error}=await supabase.from("speaking_attempts").insert({
      user_id:user.id,chapter_id:dbChapterId,mission_number:questionIndex,
      transcript,keyword_coverage:evaluation?Math.round((Number(evaluation.relevance)||0)*20):null,
      passed:score===null?null:score>=70,feedback
    });
    if(error)return NextResponse.json({error:"Unable to save speaking attempt"},{status:500});
    return NextResponse.json({saved:true});
  } catch {
    return NextResponse.json({error:"Invalid speaking attempt"},{status:400});
  }
}
