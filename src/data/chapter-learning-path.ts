import { chapters } from "./course";
import { chapterDeepLessons } from "./chapter-deep-lessons";
import { chapterLessonPages } from "./chapter-lesson-pages";

export type LearningUnit = {
  title:string; subtitle:string; minutes:number; kind:string; explanation:string;
  examples:{en:string;th:string}[]; activity:string; choices:string[]; answer:string; feedback:string;
};
const times=[5,9,9,11,9,9,9,7,5,7];
export const chapterLearningPaths = chapters.map((chapter,index)=>{
  const deep=chapterDeepLessons[index];
  const pages=chapterLessonPages[index] ?? [];
  const page1=pages[0], page2=pages[1], page3=pages[2];
  const vocab=chapter.vocab;
  const examples=chapter.examples;
  const exercises=chapter.exercises;
  const make=(title:string,subtitle:string,kind:string,explanation:string,examples:{en:string;th:string}[],activity:string,choices:string[],answer:string,feedback:string,minutes:number):LearningUnit=>({title,subtitle,kind,explanation,examples,activity,choices,answer,feedback,minutes});
  return [
    make("Learning map & warm-up","ตั้งเป้าหมายก่อนเรียน · 5 นาที","START",
      "บทนี้จะพาคุณเรียนจากพื้นฐานไปสู่การใช้งานจริง อ่านเป้าหมายให้เข้าใจ แล้วลองตอบคำถามนำเข้าสั้น ๆ ก่อนเรียน ไม่ต้องกังวลหากยังตอบไม่ได้ เพราะคุณจะได้เรียนเนื้อหาที่จำเป็นในบทนี้ทั้งหมด",
      [{en:examples[0]?.en ?? "I am ready to learn.",th:examples[0]?.th ?? "ตัวอย่างประโยคของบทนี้"}],
      "ก่อนเริ่ม คุณคิดว่าทักษะใดสำคัญที่สุดสำหรับหัวข้อนี้?",
      ["จำคำศัพท์ให้ได้อย่างเดียว","เข้าใจหลักและนำไปใช้ตอบ/สื่อสารได้","ท่องคำตอบโดยไม่เข้าใจ"],"เข้าใจหลักและนำไปใช้ตอบ/สื่อสารได้",
      "เป้าหมายของบทเรียนคือเข้าใจและประยุกต์ใช้ ไม่ใช่แค่จำคำศัพท์หรือท่องสคริปต์",times[0]),
    make(page1?.title ?? "Understand the core concept","ปูพื้นฐานแนวคิดหลัก · 10 นาที","CONCEPT",
      (page1?.explanation ?? deep.explanation)+"\n\n"+deep.explanation+"\n\n"+deep.model,
      [...(page1?.examples ?? []),...examples].slice(0,6),
      "ข้อใดอธิบายหลักสำคัญของบทนี้ได้ตรงที่สุด?",
      [deep.objective,deep.commonMistake, "จำประโยคตัวอย่างโดยไม่ต้องเข้าใจโครงสร้าง"],deep.objective,
      "ให้ยึดเป้าหมายการเรียนรู้และเหตุผลของโครงสร้าง ไม่ใช่การท่องจำเพียงอย่างเดียว",times[1]),
    make("Vocabulary workshop","คลังคำศัพท์และการใช้ในบริบท · 10 นาที","VOCAB",
      "เรียนคำศัพท์ทีละคำโดยดูทั้งความหมายและตัวอย่างการใช้ อ่านออกเสียงและลองแต่งประโยคของตัวเอง อย่าจำเฉพาะคำแปล เพราะคำหนึ่งคำอาจใช้ต่างกันตามบริบท",
      vocab.map(v=>({en:v.en,th:v.th})),
      `คำว่า “${vocab[0]?.en ?? "practice"}” ในบทนี้มีความหมายว่าอะไร?`,
      [vocab[0]?.th ?? "ฝึกฝน",vocab[1]?.th ?? "ทำงาน",vocab[2]?.th ?? "เรียนรู้"],vocab[0]?.th ?? "ฝึกฝน",
      `“${vocab[0]?.en ?? "practice"}” หมายถึง “${vocab[0]?.th ?? "ฝึกฝน"}” ในบริบทของบทนี้ ทบทวนคำศัพท์แต่ละคำพร้อมตัวอย่างประโยค`,times[2]),
    make("Grammar deep dive","ไวยากรณ์ โครงสร้าง และข้อยกเว้น · 12 นาที","GRAMMAR",
      "หัวข้อไวยากรณ์: "+chapter.grammar+"\n\nหลักที่ต้องเข้าใจ: "+chapter.pattern+"\n\n"+deep.grammarFocus+"\n\n"+deep.model+"\n\nจุดที่ผู้เริ่มต้นมักผิด: "+deep.commonMistake+"\n\nลองสังเกตตัวอย่าง แล้วเปรียบเทียบว่าคำใดเป็นประธาน กริยา ส่วนเติมเต็ม หรือคำบอกเวลา",
      [...examples,...(page2?.examples ?? [])].slice(0,6),
      "ข้อใดเป็นการใช้โครงสร้างที่ถูกต้องตามบทเรียน?",
      [examples[0]?.en ?? deep.sentenceFrames,chapter.pattern,deep.commonMistake],examples[0]?.en ?? deep.sentenceFrames,
      "เปรียบเทียบประโยคกับหลักไวยากรณ์และเหตุผลที่อธิบายไว้ด้านบน",times[3]),
    make("Guided sentence builder","ฝึกสร้างประโยคทีละส่วน · 10 นาที","BUILD",
      "อย่าเริ่มจากการแปลภาษาไทยทั้งประโยคตรง ๆ ให้เริ่มจากโครงสร้างภาษาอังกฤษก่อน: 1) ใคร/อะไรเป็นประธาน 2) ทำอะไร/เป็นอย่างไร 3) เติมข้อมูลที่จำเป็น 4) ตรวจ tense และลำดับคำ จากนั้นเปลี่ยนข้อมูลในตัวอย่างให้เป็นเรื่องจริงของคุณ",
      [...examples,...(page3?.examples ?? [])].slice(0,6),
      "พิมพ์ประโยคภาษาอังกฤษของคุณเองโดยใช้รูปแบบ: "+chapter.pattern,
      [],"", "ตรวจว่ามีประธาน กริยา และข้อมูลตรงกับความหมายที่ต้องการหรือไม่ แล้วอ่านออกเสียงอีกครั้ง",times[4]),
    make("Read and understand in context","อ่านบทสนทนาและจับใจความ · 10 นาที","READING",
      "อ่านข้อความตัวอย่างออกเสียงหนึ่งรอบ จากนั้นอ่านในใจอีกครั้งและระบุว่าใครกำลังพูด พูดเรื่องอะไร และต้องการข้อมูลอะไร อย่าแปลทุกคำ ให้ใช้คำสำคัญและบริบทช่วยเดาความหมาย",
      [...examples,...(page1?.examples ?? [])].slice(0,6),
      "เมื่ออ่านตัวอย่างของบทนี้ คุณควรจับข้อมูลใดเป็นอันดับแรก?",
      ["คำสำคัญและเจตนาของผู้พูด","แปลทุกคำตามลำดับ","จำทุกประโยคโดยไม่ดูความหมาย"],"คำสำคัญและเจตนาของผู้พูด",
      "การอ่านเพื่อสื่อสารต้องจับใจความก่อน แล้วจึงดูรายละเอียด",times[5]),
    make("Listening lab","ฝึกฟังด้วยเสียงและจับรายละเอียด · 10 นาที","LISTENING",
      "กด Listen เพื่อฟังประโยคตัวอย่างโดยไม่อ่านข้อความก่อนหนึ่งรอบ รอบที่สองให้เปิดอ่านข้อความและฟังตาม รอบที่สามให้ปิดข้อความแล้วพูดตาม จดคำสำคัญ เช่น ชื่อ สถานที่ เวลา จำนวน และคำกริยา",
      [...examples,...(page2?.examples ?? [])].slice(0,6),
      "ฟังประโยคที่ระบบอ่าน แล้วเลือกสิ่งที่ผู้พูดต้องการสื่อ",
      ["ข้อมูลหลักตามประโยคที่ได้ฟัง","รายละเอียดที่ไม่มีในประโยค","คำตอบที่เดาโดยไม่ฟัง"],"ข้อมูลหลักตามประโยคที่ได้ฟัง",
      "ใช้เสียงอ่านเป็นสื่อฝึกซ้ำได้ แต่การอ่านออกเสียงของเบราว์เซอร์ไม่ใช่เสียงเจ้าของภาษาทุกสำเนียง",times[6]),
    make("Practice studio","ฝึกใช้ความรู้และแก้ข้อผิดพลาด · 8 นาที","PRACTICE",
      "ลองทำแบบฝึกหัดที่ดึงมาจากบทนี้ก่อนดูเฉลย อ่านคำอธิบายหลังตรวจคำตอบทุกครั้ง หากผิดให้ระบุว่าเป็นปัญหาคำศัพท์ ลำดับคำ tense หรือการจับใจความ แล้วลองใหม่จนเข้าใจ",
      examples.slice(0,3),
      exercises[0]?.prompt ?? "เลือกคำตอบที่ถูกต้องตามบทเรียน",
      exercises[0]?.choices ?? [exercises[0]?.answer ?? "Correct answer","Incorrect structure","Unrelated answer"],
      exercises[0]?.answer ?? "","คำอธิบาย: "+(exercises[0]?.explanation ?? deep.guidedPractice),times[7]),
    make("Real-life speaking mission","ภารกิจพูดและสถานการณ์จำลอง · 5 นาที","SPEAK",
      "นำสิ่งที่เรียนไปใช้พูดจริง ลองพูดโดยไม่อ่านสคริปต์ก่อนหนึ่งรอบ แล้วฟังเสียงตัวอย่างและลองพูดใหม่อีกครั้ง ใช้ประโยคสั้น ชัดเจน และตอบตามข้อเท็จจริง หากติดขัดให้ใช้วลีขอเวลาคิดหรือขอให้พูดซ้ำ",
      [{en:chapter.speaking,th:"ภารกิจพูดของบทนี้"},...examples.slice(0,2)],
      "หลังจบบทนี้ คุณจะนำความรู้นี้ไปใช้ในสถานการณ์ใด?",
      ["ใช้ตอบคำถามหรือสื่อสารในสถานการณ์จริง","จำไว้เฉย ๆ โดยไม่ต้องฝึก","หลีกเลี่ยงการพูด"],"ใช้ตอบคำถามหรือสื่อสารในสถานการณ์จริง",
      "ภารกิจหลังเรียน: "+deep.homework,times[8]),
    make("Review & mastery check","สรุปความรู้และเตรียมสอบท้ายบท · 10 นาที","REVIEW",
      "ทบทวน 4 อย่างก่อนจบบท: (1) เป้าหมายของบท (2) โครงสร้าง/กฎสำคัญ (3) คำศัพท์ที่ใช้บ่อย (4) ประโยคที่คุณสร้างเองได้ อ่าน Key Point และ common mistakes อีกครั้ง จากนั้นทำ Chapter Test เพื่อวัดว่าคุณนำความรู้ไปใช้ได้จริงหรือยัง",
      [...examples,...(page3?.examples ?? [])].slice(0,5),
      "ข้อใดคือวิธีเรียนที่ช่วยให้จำและนำไปใช้ได้ดีที่สุด?",
      ["อ่านครั้งเดียวแล้วข้ามไป","ฝึกเรียกคืนความรู้ ทำกิจกรรม และใช้ประโยคของตัวเอง","จำเฉพาะคำแปลไทย"],"ฝึกเรียกคืนความรู้ ทำกิจกรรม และใช้ประโยคของตัวเอง",
      "สรุป: "+deep.objective+"\n\nภารกิจหลังเรียน: "+deep.homework,times[9])
  ];
});
export const chapterLearningMinutes = 90;
