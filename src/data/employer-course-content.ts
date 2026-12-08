import { employerSections } from "./course";

export type EmployerLessonDetail = {
  subtitle: string;
  outcomes: string[];
  sections: { title: string; explanation: string; example: string; thai: string }[];
  vocabulary: { term: string; meaning: string; example: string }[];
  framework: { name: string; steps: string[]; sample: string };
  pitfalls: string[];
  task: string;
  sources: { title: string; url: string; note: string }[];
};

const employerMasterLessonDetails: EmployerLessonDetail[] = [
  {
    subtitle: "A structured 360-minute bootcamp: understand what employers are listening for, build truthful answers, prove your strengths with evidence, and communicate safely and professionally.",
    outcomes: [
      "วิเคราะห์สิ่งที่นายจ้างต้องการประเมินจากคำถามสัมภาษณ์",
      "ตอบคำถามหลักด้วยภาษาอังกฤษที่ชัดเจน เป็นธรรมชาติ และตรงประเด็น",
      "ยกตัวอย่างจริงด้วย STAR และเชื่อมทักษะกับตำแหน่งงาน",
      "ถามกลับเรื่องหน้าที่ การฝึกอบรม ตารางงาน และความปลอดภัยได้อย่างมั่นใจ"
    ],
    sections: [
      {
        title: "01 · Get interview-ready before you speak (3 min)",
        explanation: "ก่อนเริ่มฝึกตอบคำถาม ให้เตรียมข้อมูล 3 ส่วนให้พร้อมก่อน\n\n1) KNOW THE JOB — เปิด Job Offer แล้วไฮไลต์ 5 อย่าง: job title (ชื่อตำแหน่ง), duties (หน้าที่), work location (สถานที่ทำงาน), wage and expected hours (ค่าจ้างและชั่วโมงที่ระบุ), และ housing or other conditions (ที่พักหรือเงื่อนไขอื่น) คุณควรอธิบายได้ว่างานนี้ต้องทำอะไร โดยใช้คำง่าย ๆ ของตัวเอง\n\n2) KNOW THE EMPLOYER — เข้าเว็บไซต์หรือหน้าแนะนำของนายจ้าง ดูว่าธุรกิจทำอะไร ให้บริการใคร และตำแหน่งของคุณช่วยทีมอย่างไร จดข้อมูลจริง 2 ข้อที่เชื่อมกับเหตุผลที่คุณสมัคร ไม่ต้องจำประวัติบริษัททั้งหมด\n\n3) BE READY TO SPEAK — เตรียมสถานที่เงียบ อินเทอร์เน็ต กล้อง ไมโครโฟน แสง และเอกสารที่จำเป็น เข้าห้องออนไลน์ก่อนเวลา 5–10 นาที วาง Job Offer ไว้ใกล้มือ แล้วเตรียมตัวอย่างจริง 2 เรื่องจากการเรียน กิจกรรม หรืองานที่ผ่านมา เช่น การทำงานเป็นทีมและการแก้ปัญหา\n\nQUICK CHECK ก่อนสัมภาษณ์: ฉันบอกชื่อตำแหน่งและหน้าที่ได้ / ฉันรู้ว่านายจ้างทำธุรกิจอะไร / ฉันมีตัวอย่างจริงที่จะเล่า / ฉันรู้ว่าข้อมูลใดต้องกลับไปตรวจเอกสาร\n\nสำคัญ: อย่าเดาค่าจ้าง ชั่วโมง ที่พัก หรือหน้าที่ หากจำไม่ได้ให้บอกตามตรงและขอตรวจ Job Offer แทนการให้ข้อมูลผิด",
        example: "I reviewed my job offer, so I understand the main duties. I also prepared two examples about teamwork and responsibility.",
        thai: "ผมอ่าน Job Offer แล้ว จึงเข้าใจหน้าที่หลักของงาน และเตรียมตัวอย่าง 2 เรื่องเกี่ยวกับการทำงานเป็นทีมและความรับผิดชอบไว้แล้วครับ"
      },
      {
        title: "02 · Understand the employer’s point of view (5 min)",
        explanation: "นายจ้างไม่ได้มองหาเจ้าของภาษาอังกฤษที่พูดสมบูรณ์แบบเสมอไป แต่ต้องการเห็นว่าคุณสื่อสารข้อมูลสำคัญได้ เข้าใจงานที่สมัคร มีทัศนคติพร้อมเรียนรู้ รับผิดชอบ ทำงานกับผู้อื่นได้ และรู้จักถามเมื่อไม่เข้าใจ คำถามหนึ่งข้ออาจประเมินหลายทักษะพร้อมกัน เช่น “What would you do if a guest complained?” ทดสอบทั้งการฟัง ความสุภาพ การแก้ปัญหา และการรู้ขอบเขตอำนาจของพนักงาน\n\nแยกคำถามเป็น 4 ประเภท: (1) Background — คุณเป็นใคร เรียนอะไร (2) Motivation — ทำไมเลือกงานนี้ (3) Behavioural — เคยรับมือเหตุการณ์อย่างไร (4) Situational — ถ้าเกิดเหตุการณ์หนึ่งจะทำอย่างไร ก่อนตอบให้จับคำกริยาสำคัญ เช่น describe, explain, handle, improve และถามตัวเองว่าเขาต้องการข้อมูลอดีต ความเห็น หรือแผนการกระทำในอนาคต\n\nสูตรฟังคำถาม: ฟังจนจบ → จับ keyword → หยุดคิด 1–2 วินาที → ตอบประเด็นแรกให้ตรงคำถาม หากฟังไม่ทัน อย่าเดา",
        example: "If I understand correctly, you would like to know how I handle a busy shift. I stay organized, communicate with my team and ask my supervisor when priorities are unclear.",
        thai: "ถ้าผมเข้าใจถูกต้อง คุณต้องการทราบว่าผมรับมือกับกะที่ยุ่งอย่างไร ผมจะจัดลำดับงาน สื่อสารกับทีม และถามหัวหน้างานเมื่อไม่แน่ใจว่าสิ่งใดสำคัญก่อน"
      },
      {
        title: "03 · Build a strong self-introduction (6 min)",
        explanation: "คำถาม “Tell me about yourself” ไม่ได้ต้องการประวัติชีวิตทั้งหมด ให้ตอบประมาณ 30–60 วินาที โดยเรียง 4 ส่วน: Present — ตอนนี้คุณเป็นใครและเรียนอะไร; Relevant experience — โปรเจกต์ กิจกรรม งานพิเศษ หรือหน้าที่ที่เคยทำ; Strength — จุดแข็งที่เกี่ยวข้องกับงาน; Connection — เหตุผลที่สนใจตำแหน่งนี้\n\nถ้ายังไม่มีประสบการณ์ทำงานประจำ ไม่จำเป็นต้องแต่งเรื่อง ใช้ประสบการณ์จากมหาวิทยาลัย งานกลุ่ม กีฬา ชมรม การช่วยงานครอบครัว หรือกิจกรรมอาสาได้ แต่ต้องบอกตามจริงว่าคุณรับผิดชอบอะไรและลงมือทำอะไร หลีกเลี่ยงการใช้คำคุณศัพท์ลอย ๆ เช่น hardworking, friendly, perfect โดยไม่มีตัวอย่าง\n\nฝึกออกเสียงเป็นกลุ่มความคิด ไม่ต้องจำทุกคำ: “I am a … student” / “Through …, I learned …” / “I believe I can contribute by …” ใช้ประโยคสั้นก่อน แล้วค่อยเพิ่มรายละเอียดเมื่อผู้สัมภาษณ์ถามต่อ",
        example: "Hello, my name is [Name]. I am a [Year] student studying [Major] at [University]. Through university projects, I have practised teamwork and time management. I am interested in this position because I enjoy helping people and learning new skills.",
        thai: "สวัสดีครับ ผมชื่อ... เป็นนักศึกษาชั้นปีที่... สาขา... ที่... จากโปรเจกต์มหาวิทยาลัย ผมได้ฝึกการทำงานเป็นทีมและการจัดการเวลา ผมสนใจตำแหน่งนี้เพราะชอบช่วยเหลือผู้คนและเรียนรู้ทักษะใหม่ ๆ"
      },
      {
        title: "04 · Motivation and employer fit — make your reason convincing (5 min)",
        explanation: "คำถาม “Why do you want to work here?” ควรตอบให้เห็น 3 อย่าง: คุณเข้าใจงานนี้, ทักษะหรือความสนใจของคุณสอดคล้องกับงาน, และคุณตั้งใจเรียนรู้อะไร อย่าตอบเพียงว่าอยากไปอเมริกา อยากเที่ยว หรืออยากได้เงิน เพราะผู้สัมภาษณ์กำลังประเมินความตั้งใจต่อหน้าที่ด้วย\n\nค้นข้อมูลนายจ้างอย่างน้อย 2 ข้อ เช่น ประเภทธุรกิจ ประสบการณ์ที่มอบให้ลูกค้า สถานที่ตั้ง หรือคุณลักษณะของตำแหน่ง แล้วเชื่อมกับตัวเองอย่างเป็นธรรมชาติ เช่น งานบริการต้องสื่อสารกับแขก — คุณเคยทำกิจกรรมที่ต้องประสานงาน; งานที่ต้องละเอียด — คุณเคยตรวจงานในโปรเจกต์; งานที่ต้องยืนหรือเดิน — คุณเข้าใจลักษณะงานและพร้อมทำตามข้อกำหนดที่ระบุ\n\nพูดถึง Work & Travel ในมุมของการแลกเปลี่ยนวัฒนธรรม การพัฒนาภาษา และประสบการณ์ทำงานชั่วคราวอย่างสมดุล ไม่รับปากสิ่งที่ขัดกับตารางเรียน สุขภาพ หรือเงื่อนไขในเอกสาร",
        example: "I am interested in this role because it involves helping guests and working as part of a team. I would like to improve my communication skills while contributing a responsible and positive attitude.",
        thai: "ผมสนใจงานนี้เพราะได้ช่วยเหลือแขกและทำงานเป็นทีม ผมอยากพัฒนาทักษะการสื่อสารพร้อมกับช่วยทีมด้วยทัศนคติที่ดีและความรับผิดชอบ"
      },
      {
        title: "05 · Behavioural answers with the STAR method (8 min)",
        explanation: "คำถามเชิงพฤติกรรมมักเริ่มด้วย “Tell me about a time…” หรือ “Can you give me an example…?” นายจ้างต้องการฟังเหตุการณ์จริงเพื่อเข้าใจว่าคุณลงมือทำอย่างไร ใช้ STAR เพื่อเล่าเรื่องให้เป็นระบบ: Situation — เกิดอะไรขึ้นและที่ไหน; Task — คุณรับผิดชอบอะไร; Action — คุณทำอะไรทีละขั้น (ส่วนนี้ควรมีรายละเอียดมากที่สุด); Result — ผลเป็นอย่างไรและคุณเรียนรู้อะไร\n\nตัวอย่างจากโปรเจกต์กลุ่ม: Situation: ทีมใกล้ถึงกำหนดส่ง; Task: คุณรับผิดชอบรวบรวมงาน; Action: แบ่งรายการที่ต้องทำ ตรวจความคืบหน้า และแจ้งทีมเมื่อพบปัญหา; Result: ส่งงานทันเวลาและเรียนรู้ว่าการสื่อสารเร็วช่วยลดความผิดพลาด\n\nใช้คำว่า “I” เมื่อต้องอธิบายสิ่งที่คุณทำเอง และใช้ “we” เฉพาะผลลัพธ์ของทีม อย่าสร้างตัวเลขหรือผลลัพธ์เกินจริง หากผลไม่สำเร็จให้บอกสิ่งที่เรียนรู้และสิ่งที่ปรับปรุงในครั้งต่อไป เตรียมเรื่องจริง 3 เรื่องที่ปรับใช้ได้กับ teamwork, problem-solving, responsibility และ learning quickly",
        example: "During a university project, our team was falling behind schedule. I was responsible for organizing my part of the work. I broke the task into smaller steps, updated my teammates and asked for feedback early. We submitted the project on time, and I learned to communicate before a problem becomes bigger.",
        thai: "ระหว่างโปรเจกต์มหาวิทยาลัย ทีมของเราทำงานล่าช้ากว่ากำหนด ผมรับผิดชอบจัดการส่วนงานของตัวเอง ผมแบ่งงานเป็นขั้นตอนย่อย อัปเดตเพื่อนร่วมทีม และขอความคิดเห็นตั้งแต่เนิ่น ๆ เราส่งโปรเจกต์ทันเวลา และผมเรียนรู้ว่าควรสื่อสารก่อนที่ปัญหาจะใหญ่ขึ้น"
      },
      {
        title: "06 · Connect your strengths to the actual job (6 min)",
        explanation: "อย่าตอบว่าคุณเหมาะกับงานเพียงเพราะ “I am hardworking.” ให้จับคู่หน้าที่กับทักษะและหลักฐานจริง ใช้ลำดับ Duty → Skill → Evidence → Contribution: หน้าที่นี้ต้องทำอะไร; ทักษะใดช่วยได้; คุณเคยใช้ทักษะนั้นที่ไหน; คุณจะนำไปใช้กับทีมอย่างไร\n\nตัวอย่าง Housekeeping: ต้องใส่ใจรายละเอียดและทำตาม checklist — ยกตัวอย่างการตรวจงานหรือจัดพื้นที่ให้เรียบร้อย; Attractions/Guest Operations: ต้องสื่อสารกฎและให้ความสำคัญกับความปลอดภัย — ยกตัวอย่างการอธิบายขั้นตอนหรือทำตามกติกา; Food Service/Retail: ต้องฟังความต้องการและยืนยันข้อมูล — ยกตัวอย่างการตรวจความถูกต้องก่อนส่งงาน; งานที่ใช้แรงหรือยืนเป็นเวลานาน: แสดงว่าคุณอ่านเงื่อนไขและเข้าใจลักษณะงาน ไม่จำเป็นต้องอวดว่าทำได้ทุกอย่าง\n\nหากไม่เคยทำงานแบบเดียวกัน ให้พูดตรง ๆ ว่ายังไม่มีประสบการณ์ตรง แต่พร้อมเรียนรู้และยกทักษะที่ถ่ายโอนได้ อย่ารับรองว่าทำเครื่องจักร ใช้สารเคมี หรือปฏิบัติงานเสี่ยงได้หากยังไม่ผ่านการฝึก",
        example: "I do not have direct hotel experience yet, but I am detail-oriented. In my university projects, I check my work carefully and follow instructions. I am willing to learn your housekeeping procedures and safety standards.",
        thai: "ผมยังไม่มีประสบการณ์โรงแรมโดยตรง แต่เป็นคนใส่ใจรายละเอียด ในโปรเจกต์มหาวิทยาลัยผมตรวจงานอย่างรอบคอบและทำตามคำแนะนำ ผมพร้อมเรียนรู้ขั้นตอนงานแม่บ้านและมาตรฐานความปลอดภัยของที่นี่"
      },
      {
        title: "07 · Professional communication and workplace safety (5 min)",
        explanation: "การสื่อสารที่ดีรวมถึงการยอมรับเมื่อไม่เข้าใจ โดยเฉพาะคำสั่งที่เกี่ยวกับความปลอดภัย ตารางงาน หรืออุปกรณ์ อย่าพยักหน้าแล้วเดา ใช้ประโยคขอคำชี้แจง เช่น “Could you show me how to do that safely?” หรือทวนคำสั่งด้วยภาษาของตัวเอง: “So, I should clean this area first and then report back, correct?”\n\nหากเกิดข้อร้องเรียน ให้ฟังโดยไม่โต้เถียง แสดงความเข้าใจ ถามข้อมูลที่จำเป็น และส่งต่อหัวหน้างานเมื่อเกินอำนาจ หากพบพื้นเปียก อุปกรณ์ชำรุด หรือเหตุเสี่ยง ให้ทำตามการฝึก แจ้งหัวหน้า และอย่าใช้อุปกรณ์ที่ยังไม่ได้รับอนุญาตหรือฝึกอบรม\n\nจำไว้ว่าในโครงการ Summer Work Travel งานและเงื่อนไขต้องผ่านการตรวจสอบโดย Sponsor ก่อนเริ่มทำงาน และผู้เข้าร่วมควรรู้ช่องทางติดต่อ Sponsor เมื่อมีการเปลี่ยนแปลงงานหรือปัญหาที่กระทบความปลอดภัย",
        example: "I want to make sure I do this correctly. Could you demonstrate the procedure and explain what safety equipment I should use?",
        thai: "ผมอยากแน่ใจว่าทำสิ่งนี้ถูกต้อง รบกวนสาธิตขั้นตอนและอธิบายได้ไหมครับว่าควรใช้อุปกรณ์ป้องกันอะไรบ้าง"
      },
      {
        title: "08 · Ask smart questions and close confidently (4 min)",
        explanation: "การถามกลับแสดงว่าคุณสนใจและต้องการเข้าใจงานจริง เตรียม 2–3 คำถามที่ยังไม่มีคำตอบใน Job Offer เช่น “What does a typical shift look like?” “Will training be provided before I perform this task?” “Who should I contact if I have a question during my shift?” และ “What are the next steps after this interview?”\n\nถามให้ชัดเจนและสุภาพ หลีกเลี่ยงการถามซ้ำเรื่องที่นายจ้างเพิ่งอธิบาย อย่าตกลงเงื่อนไขที่ไม่เข้าใจ หากข้อมูลเรื่องชั่วโมง ค่าจ้าง หน้าที่ หรือที่พักไม่ตรงกับเอกสาร ให้ขอคำอธิบายและตรวจสอบกับ Sponsor ก่อนตัดสินใจ\n\nปิดการสัมภาษณ์ด้วยการขอบคุณ ย้ำความสนใจอย่างจริงใจ และฟังขั้นตอนถัดไปให้ครบ หลังจบให้จดข้อมูลที่ได้รับและสิ่งที่ต้องติดตาม",
        example: "Thank you for explaining the position. What does a typical shift look like, and will training be provided before my first day? I appreciate your time and look forward to hearing about the next steps.",
        thai: "ขอบคุณที่อธิบายตำแหน่งงานครับ หนึ่งกะโดยทั่วไปมีลักษณะอย่างไร และจะมีการฝึกก่อนวันแรกไหมครับ ขอบคุณสำหรับเวลาของคุณและหวังว่าจะได้รับทราบขั้นตอนถัดไปครับ"
      },
      {
        title: "09 · Final rehearsal — put it all together (3 min)",
        explanation: "ใช้เวลา 3 นาทีซ้อมตอบ 3 คำถามโดยไม่อ่านสคริปต์: (1) Tell me about yourself — 30–45 วินาที (2) Why are you interested in this position? — 20–30 วินาที (3) Tell me about a time you worked with a team — 45–60 วินาที ตรวจตัวเอง 4 ด้าน: ตอบตรงคำถามหรือไม่; มีตัวอย่างจริงหรือไม่; ประโยคสั้นและเข้าใจง่ายหรือไม่; น้ำเสียงสุภาพและมั่นใจหรือไม่\n\nถ้าติดคำศัพท์ ให้เปลี่ยนเป็นคำง่ายที่สื่อความหมายได้ อย่าหยุดนานเพื่อหาคำสวย ๆ ความชัดเจนและความจริงสำคัญกว่าการใช้ศัพท์ยาก",
        example: "I may not know every task yet, but I listen carefully, ask questions when needed and follow training. I am ready to learn and contribute to the team.",
        thai: "ผมอาจยังไม่รู้ทุกหน้าที่ แต่ผมตั้งใจฟัง ถามเมื่อจำเป็น และทำตามการฝึก ผมพร้อมเรียนรู้และช่วยเหลือทีมครับ"
      }
    ],
    vocabulary: [
      { term: "reliable", meaning: "เชื่อถือได้ / ไว้ใจได้", example: "My teammates can rely on me to finish my tasks." },
      { term: "adaptable", meaning: "ปรับตัวได้", example: "I can adapt to new tasks and routines." },
      { term: "detail-oriented", meaning: "ใส่ใจรายละเอียด", example: "I check my work carefully before finishing." },
      { term: "responsible for", meaning: "รับผิดชอบต่อ", example: "I was responsible for organizing the supplies." },
      { term: "workload", meaning: "ปริมาณงาน", example: "I can organize my workload by priority." },
      { term: "shift", meaning: "กะการทำงาน", example: "My shift starts at 9 a.m." },
      { term: "supervisor", meaning: "หัวหน้างาน", example: "I will ask my supervisor if I am unsure." },
      { term: "procedure", meaning: "ขั้นตอนปฏิบัติงาน", example: "I will follow the correct procedure." },
      { term: "safety hazard", meaning: "สิ่งที่อาจก่อให้เกิดอันตราย", example: "I will report a safety hazard immediately." },
      { term: "clarify", meaning: "ขอคำชี้แจงให้ชัดเจน", example: "Could you clarify the work schedule?" },
      { term: "guest request", meaning: "คำขอของลูกค้า/แขก", example: "I will handle the guest request politely." },
      { term: "training", meaning: "การฝึกอบรม", example: "Will training be provided before my first shift?" }
    ],
    framework: {
      name: "STAR + Job Fit Response Framework",
      steps: [
        "Situation — บอกบริบทสั้น ๆ ว่าเกิดอะไรขึ้น",
        "Task — อธิบายหน้าที่หรือเป้าหมายที่คุณรับผิดชอบ",
        "Action — เล่าว่าคุณลงมือทำอะไร โดยเน้นการกระทำของตัวเอง",
        "Result — สรุปผลลัพธ์และสิ่งที่ได้เรียนรู้",
        "Job Fit — เชื่อมทักษะนั้นกลับมายังตำแหน่งที่สมัคร"
      ],
      sample: "During a university project, our team was behind schedule. I was responsible for organizing my part. I divided the work into smaller steps, updated my teammates and asked for feedback early. We submitted the project on time. I learned that clear communication prevents small problems from becoming bigger, and I can use that skill when working with your team."
    },
    pitfalls: [
      "อย่าท่องคำตอบจนฟังเหมือนอ่านสคริปต์ และอย่าพูดเร็วเกินไป",
      "อย่าแต่งประสบการณ์ ตัวเลข หรือทักษะที่ไม่มีจริง",
      "อย่าตอบว่าเลือกงานเพราะเงินหรือการท่องเที่ยวเพียงอย่างเดียว",
      "อย่าพยักหน้าหรือพูด Yes เมื่อยังไม่เข้าใจคำสั่ง",
      "อย่ารับปากทำงานเสี่ยงหรือใช้อุปกรณ์ที่ยังไม่ได้รับการฝึก",
      "อย่าเดาค่าจ้าง ชั่วโมง หน้าที่ หรือเงื่อนไขที่ไม่ตรงกับ Job Offer"
    ],
    task: "ทำ Interview rehearsal 3 คำถามตามเวลาที่กำหนด อัดเสียงตัวเอง แล้วประเมิน 5 ด้าน: (1) ตอบตรงคำถาม (2) ใช้ข้อมูลจริง (3) มีตัวอย่างสนับสนุน (4) พูดชัดและเข้าใจง่าย (5) แสดงความเป็นมืออาชีพ จากนั้นเลือก 1 จุดที่ต้องปรับและอัดเสียงใหม่",
    sources: [
      { title: "BridgeUSA — Summer Work Travel", url: "https://j1visa.state.gov/programs/summer-work-travel/", note: "ตรวจสอบภาพรวมโครงการ เงื่อนไขตำแหน่งงาน และความรับผิดชอบของ Sponsor/นายจ้าง" },
      { title: "CIEE — How to Prepare for a Great Interview", url: "https://www.ciee.org/in-the-usa/work/work-travel-usa/lets-get-started/finding-job", note: "แนวทางค้นคว้านายจ้าง เชื่อมประสบการณ์กับทักษะ และเตรียมคำถามถามกลับ" },
      { title: "University of Pennsylvania — First Job Interview Preparation", url: "https://careerservices.upenn.edu/blog/2025/03/04/first-job-interview-heres-how-to-get-ready-and-stand-out/", note: "การเตรียมเรื่องเล่าจากประสบการณ์จริงและการฝึกใช้ STAR" },
      { title: "University of Southern California — Interview Preparation", url: "https://careers.usc.edu/channels/prepare-for-an-interview/", note: "แนวทางเตรียมตัวอย่างจริง 3–5 เรื่อง และใช้ STAR ตอบคำถามเชิงพฤติกรรม" },
      { title: "OSHA — Safe Work for Young Workers", url: "https://www.osha.gov/young-workers/safe-work-for-young-workers", note: "หลักความปลอดภัย การถามเมื่อไม่เข้าใจ และการรายงานสภาพการทำงานที่ไม่ปลอดภัย" },
      { title: "22 CFR § 62.32 — Summer Work Travel", url: "https://www.govinfo.gov/content/pkg/CFR-2025-title22-vol1/xhtml/CFR-2025-title22-vol1-sec62-32.html", note: "ข้อกำหนดทางการของโครงการ Summer Work Travel" },
      { title: "BridgeUSA — Participant Contacts & Emergency Support", url: "https://j1visa.state.gov/contacts/", note: "ช่องทางติดต่อ Sponsor และสายด่วน J-1 ตลอด 24 ชั่วโมง รวมถึงสิทธิในการแจ้งปัญหา" },
      { title: "OSHA — Young Worker Safety in Restaurants", url: "https://www.osha.gov/etools/young-workers-restaurant-safety", note: "ตัวอย่างการระบุอันตราย สิทธิในการรับการฝึก และแนวทางทำงานปลอดภัย" },
      { title: "OSHA — Housekeeping Slips, Trips and Falls", url: "https://www.osha.gov/etools/hospitals/housekeeping/slips-trips-falls", note: "การป้องกันพื้นเปียก การกีดขวางทางเดิน และการจัดการพื้นที่ทำงาน" },
      { title: "U.S. Department of Labor — Minimum Wage FAQ", url: "https://www.dol.gov/agencies/whd/minimum-wage/faq", note: "หลักค่าจ้างขั้นต่ำและการใช้กฎหมายระดับรัฐหรือรัฐบาลกลางที่ให้ความคุ้มครองสูงกว่า" },
      { title: "Indeed — Behavioral Interview Questions & STAR", url: "https://www.indeed.com/career-advice/interviewing/how-to-answer-behavioral-interview-questions", note: "แนวทางตอบคำถามเชิงพฤติกรรมด้วย Situation, Task, Action และ Result" },
      { title: "Indeed — How to Prepare for an Interview", url: "https://www.indeed.com/career-advice/interviewing/how-to-prepare-for-an-interview", note: "การค้นคว้าข้อมูลบริษัท วิเคราะห์ตำแหน่ง และเตรียมคำถามก่อนสัมภาษณ์" }
    ]
  }
];

const chapterSectionGroups = [[0],[1],[2],[3,4],[5],[6,7],[8]];
const chapterSubtitles = [
"Build a clear preparation plan, understand the job offer and know what the employer expects.",
"Introduce yourself clearly, naturally and professionally.",
"Explain your motivation and show why the role fits you.",
"Build truthful behavioural answers with the STAR method.",
"Connect your strengths and transferable skills to real duties.",
"Communicate clearly, ask for clarification and work safely.",
"Ask thoughtful questions and complete your final rehearsal."
];
const chapterOutcomes = [
  [
    "Read your Job Offer and identify the role, duties, location and key conditions.",
    "Research the employer and connect the real job requirements to your own interests.",
    "Prepare your interview setup, useful questions and two truthful examples."
  ],
  [
    "Organise your introduction into four easy-to-follow parts.",
    "Describe your studies, experience and strengths using simple English.",
    "Deliver a natural 30–60 second introduction without memorising a script."
  ],
  [
    "Give a specific and honest reason for choosing the position.",
    "Connect your interests and strengths to the employer and daily duties.",
    "Explain what you hope to learn and contribute during the job."
  ],
  [
    "Recognise behavioural questions and understand what they are asking.",
    "Structure a real example with Situation, Task, Action and Result.",
    "Explain your own actions clearly without exaggerating the outcome."
  ],
  [
    "Identify the skills needed for the actual duties in your job offer.",
    "Use examples from study, activities or previous work as evidence.",
    "Explain how your transferable skills can support the team."
  ],
  [
    "Listen for key details and ask for clarification when needed.",
    "Respond politely to instructions, guest concerns and common work situations.",
    "Show that you will follow training, supervisor guidance and safety rules."
  ],
  [
    "Prepare relevant questions about duties, training and the work schedule.",
    "Review your key answers for clarity, accuracy and consistency.",
    "Finish the interview politely and understand the next steps."
  ]
];
export const employerLessonDetails: EmployerLessonDetail[] = chapterSectionGroups.map((indexes,index) => {
 const master=employerMasterLessonDetails[0];
 return {...master,subtitle:chapterSubtitles[index],outcomes:chapterOutcomes[index],sections:(()=>{const base=indexes.map(i=>master.sections[i]);const paragraphs=base.flatMap(section=>section.explanation.split(/\n{2,}/).filter(Boolean).map((explanation,part)=>({...section,title:part===0?section.title.replace(/\s*\([^)]*min\)/,""):section.title.split(" — ")[0]+" · "+(part+1),explanation})));const vocab=master.vocabulary.slice(0,6).map(item=>({title:"Vocabulary · "+item.term,explanation:"คำศัพท์ในบทนี้: "+item.term+" หมายถึง "+item.meaning+" ฝึกใช้ในบริบทสัมภาษณ์และการทำงานจริง",example:item.example,thai:item.meaning}));const prompts=employerSections[index].prompts.map((prompt,i)=>({title:"Interview prompt · "+(i+1),explanation:"ฝึกจับประเด็นของคำถาม แล้วตอบด้วยข้อมูลจริงของตัวเองอย่างกระชับ",example:prompt,thai:"ลองตอบคำถามนี้ด้วยประโยคของตัวเอง"}));const techniques=master.framework.steps.map((step,i)=>({title:"Response technique · "+(i+1),explanation:step+" นำหลักนี้ไปใช้กับคำถามในบทนี้ โดยตอบให้ตรงประเด็นและยกตัวอย่างที่ตรวจสอบได้",example:master.framework.sample,thai:"ใช้โครงสร้างนี้เป็นแนวทาง ไม่จำเป็นต้องท่องจำ"}));const candidates=[...paragraphs,...vocab,...prompts,...techniques];return candidates.slice(0,10).map((lesson,i)=>({...lesson,title:"PAGE "+String(i+1).padStart(2,"0")+" / 10 · "+lesson.title,explanation:lesson.explanation+"\n\nการนำไปใช้จริง: เชื่อมหลักการนี้กับงานที่คุณสมัคร เลือกเหตุการณ์จริงจากการเรียน กิจกรรม หรือประสบการณ์ทำงาน แล้วอธิบายว่าคุณจะนำทักษะนี้ไปใช้ในกะงานอย่างไร หากเป็นขั้นตอนที่เกี่ยวกับความปลอดภัย ให้ทำตามการฝึกและคำสั่งของหัวหน้างานเท่านั้น."}));})(),framework: { ...([
  {name:"Prepare → Review → Clarify",steps:["Review the job offer and duties","Prepare truthful examples","Write down questions you need to clarify"]},
  {name:"Who → What → Strength → Interest",steps:["Say who you are","Explain what you study or do","Share one relevant strength","Connect it to the role"]},
  {name:"Interest → Reason → Contribution",steps:["State your genuine interest","Give one specific reason","Explain how you can contribute"]},
  master.framework,
  {name:"Duty → Skill → Evidence → Contribution",steps:["Identify an important job duty","Name the skill it requires","Give a real example","Explain how you will use it"]},
  {name:"Listen → Clarify → Confirm → Act safely",steps:["Listen carefully","Ask when an instruction is unclear","Repeat the key steps to confirm","Follow training and safety procedures"]},
  {name:"Ask → Thank → Rehearse → Follow up",steps:["Prepare two useful questions","Thank the interviewer","Rehearse the key answers","Record any next steps"]}
 ][index]),sample:master.framework.sample },task:index===6?master.task:"ฝึกตอบคำถามของบทนี้ด้วยข้อมูลจริงของตัวเอง พูดให้ชัดเจน กระชับ และยกตัวอย่างที่เกี่ยวข้อง"};
});

