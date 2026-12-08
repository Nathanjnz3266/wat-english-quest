export type EmployerLessonDetail = {
  subtitle: string;
  outcomes: string[];
  sections: { title: string; explanation: string; example: string; thai: string }[];
  vocabulary: { term: string; meaning: string; example: string }[];
  framework: { name: string; steps: string[]; sample: string };
  pitfalls: string[];
  task: string;
};

export const employerLessonDetails: EmployerLessonDetail[] = [
  {
    subtitle: "Build the communication habits that help you stay calm, clear and professional from the first hello to the final question.",
    outcomes: ["เปิดและปิดการสัมภาษณ์ออนไลน์ได้อย่างสุภาพ", "ขอให้ผู้สัมภาษณ์พูดซ้ำหรืออธิบายใหม่ได้", "ฟังคำถามให้ครบก่อนตอบ และยืนยันข้อมูลสำคัญได้"],
    sections: [
      { title: "Before the call: prepare your interview space", explanation: "ทดสอบอินเทอร์เน็ต กล้อง ไมโครโฟน ชื่อที่แสดงบนหน้าจอ และสถานที่ที่เงียบ เตรียม Job Offer หรือรายละเอียดตำแหน่งไว้ใกล้ตัว เข้าห้องก่อนเวลาประมาณ 5–10 นาที และแต่งกายสุภาพเหมือนสัมภาษณ์จริง", example: "Hello, can you hear me clearly? I can hear you well.", thai: "สวัสดีครับ ได้ยินเสียงผมชัดเจนไหมครับ ผมได้ยินคุณชัดเจนครับ" },
      { title: "Opening and first impression", explanation: "เริ่มด้วยการทักทาย แนะนำตัวสั้น ๆ และแสดงความพร้อม ไม่ต้องรีบพูดเร็ว หากผู้สัมภาษณ์แนะนำตัว ให้ตั้งใจฟังชื่อและตำแหน่ง จากนั้นเรียกชื่ออย่างเหมาะสม", example: "Good morning. Thank you for meeting with me. My name is [name]. It is nice to meet you.", thai: "สวัสดีตอนเช้าครับ ขอบคุณที่สละเวลาพบผม ผมชื่อ... ยินดีที่ได้รู้จักครับ" },
      { title: "When you do not understand", explanation: "การขอให้พูดซ้ำเป็นทักษะการสื่อสาร ไม่ใช่ความล้มเหลว ใช้ประโยคสุภาพแทนการเดาคำถาม โดยเฉพาะคำถามเกี่ยวกับหน้าที่ ความปลอดภัย ตารางงาน และเงื่อนไขการจ้าง", example: "Could you please repeat the last part? I want to make sure I understand correctly.", thai: "รบกวนพูดส่วนสุดท้ายอีกครั้งได้ไหมครับ ผมอยากแน่ใจว่าเข้าใจถูกต้อง" },
      { title: "Closing the interview", explanation: "เมื่อจบ ให้ขอบคุณ ย้ำความสนใจในตำแหน่ง และถามขั้นตอนถัดไปอย่างสุภาพ ไม่ถามเรื่องที่ผู้สัมภาษณ์เพิ่งอธิบายไปแล้ว", example: "Thank you for your time. I appreciate the opportunity. Could you tell me about the next steps?", thai: "ขอบคุณสำหรับเวลาครับ ผมซาบซึ้งกับโอกาสนี้ ขอทราบขั้นตอนถัดไปได้ไหมครับ" }
    ],
    vocabulary: [
      { term: "Could you repeat that?", meaning: "ช่วยพูดซ้ำได้ไหม", example: "Could you repeat the question, please?" },
      { term: "clarify", meaning: "ทำให้ชัดเจน / ขอคำอธิบาย", example: "Could you clarify the work schedule?" },
      { term: "I beg your pardon?", meaning: "ขอโทษครับ รบกวนพูดอีกครั้ง", example: "I beg your pardon? The audio cut out." },
      { term: "make sure", meaning: "ทำให้แน่ใจ", example: "I want to make sure I understood the instructions." },
      { term: "next steps", meaning: "ขั้นตอนถัดไป", example: "What are the next steps after this interview?" }
    ],
    framework: { name: "Listen – Pause – Confirm – Answer", steps: ["Listen: ฟังคำถามจนจบ ไม่รีบแทรก", "Pause: หยุดคิดสั้น ๆ 1–2 วินาที", "Confirm: ขอทวนหรือยืนยัน หากข้อมูลไม่ชัด", "Answer: ตอบตรงคำถามด้วย 2–4 ประโยค"], sample: "If I understand correctly, you are asking about my weekend availability. Yes, I am available on weekends according to the schedule in my job offer." },
    pitfalls: ["อย่าแกล้งเข้าใจเมื่อเสียงขาดหาย", "อย่าพูดแทรกหรืออ่านสคริปต์ยาว ๆ", "อย่าใช้คำว่า yes หากยังไม่เข้าใจเงื่อนไข", "อย่าลืมทดสอบไมโครโฟนและชื่อบนหน้าจอ"],
    task: "อัดเสียงเปิดการสัมภาษณ์ 20–30 วินาที จากนั้นฝึกขอให้พูดซ้ำ 3 รูปแบบ และปิดการสัมภาษณ์ด้วยคำขอบคุณ"
  },
  {
    subtitle: "Create a natural introduction and prove your strengths with real examples instead of memorized claims.",
    outcomes: ["แนะนำตัวได้ทั้งเวอร์ชัน 30 และ 60 วินาที", "เชื่อมสาขาที่เรียนกับทักษะที่ใช้ทำงานได้", "ยกตัวอย่างจุดแข็งและอธิบายจุดที่กำลังพัฒนาได้"],
    sections: [
      { title: "Build a 30-second introduction", explanation: "ใช้ข้อมูลหลัก 4 ส่วน: ชื่อและมหาวิทยาลัย สาขา/ชั้นปี งานอดิเรกหรือความสนใจ และคุณสมบัติที่เกี่ยวข้องกับงาน เลือกเพียงข้อมูลที่ช่วยให้นายจ้างรู้จักคุณ ไม่จำเป็นต้องเล่าประวัติทั้งหมด", example: "Hello, my name is [name]. I am a fourth-year Computer Science student at [university]. I enjoy learning new skills, working with people and solving problems.", thai: "สวัสดีครับ ผมชื่อ... เป็นนักศึกษาวิทยาการคอมพิวเตอร์ชั้นปีที่ 4 ที่... ผมชอบเรียนรู้ทักษะใหม่ ทำงานร่วมกับผู้อื่น และแก้ปัญหา" },
      { title: "Expand to 60 seconds", explanation: "เพิ่มประสบการณ์จากงานพิเศษ กิจกรรม ชมรม โปรเจกต์ หรือการทำงานกลุ่ม อธิบายว่าคุณรับผิดชอบอะไรและได้เรียนรู้อะไร หากยังไม่เคยทำงานประจำ ให้ใช้ประสบการณ์จริงที่ใกล้เคียงแทน", example: "In a university project, I worked with a team, shared tasks and completed my part before the deadline. It taught me to communicate and be responsible.", thai: "ในโปรเจกต์มหาวิทยาลัย ผมทำงานกับทีม แบ่งหน้าที่ และทำส่วนของตัวเองให้เสร็จก่อนกำหนด ทำให้เรียนรู้การสื่อสารและความรับผิดชอบ" },
      { title: "Strengths with evidence", explanation: "เลือกจุดแข็ง 1–2 ข้อที่สัมพันธ์กับตำแหน่ง เช่น reliable, patient, careful, adaptable หรือ willing to learn แล้วตามด้วยเหตุการณ์จริงสั้น ๆ อย่าพูดเพียงว่า I am hardworking โดยไม่มีหลักฐาน", example: "I am reliable. When I have a responsibility, I plan my time and finish the task as agreed.", thai: "ผมเป็นคนที่ไว้ใจได้ เมื่อได้รับหน้าที่ ผมจะวางแผนเวลาและทำงานให้เสร็จตามที่ตกลง" },
      { title: "Talk about a weakness constructively", explanation: "เลือกจุดที่กำลังพัฒนาและบอกวิธีลงมือจริง เช่น ประหม่าเวลาพูดอังกฤษ จึงฝึกพูดทุกวัน หลีกเลี่ยงจุดอ่อนที่ทำให้ดูไม่ปลอดภัยหรือไม่พร้อมทำหน้าที่หลัก", example: "I sometimes feel nervous when speaking English, so I practise answering questions aloud every day.", thai: "บางครั้งผมประหม่าเวลาพูดภาษาอังกฤษ จึงฝึกตอบคำถามออกเสียงทุกวัน" }
    ],
    vocabulary: [
      { term: "reliable", meaning: "เชื่อถือได้", example: "My teammates can rely on me to finish my tasks." },
      { term: "adaptable", meaning: "ปรับตัวได้", example: "I can adapt to new tasks and routines." },
      { term: "detail-oriented", meaning: "ใส่ใจรายละเอียด", example: "I check my work carefully before finishing." },
      { term: "willing to learn", meaning: "พร้อมเรียนรู้", example: "I am willing to learn your procedures." },
      { term: "responsibility", meaning: "ความรับผิดชอบ", example: "I take responsibility for my assigned duties." }
    ],
    framework: { name: "Who I am – What I do – What I bring", steps: ["Who I am: ชื่อ สถานศึกษา สาขา", "What I do: ประสบการณ์หรือกิจกรรมจริง", "What I bring: จุดแข็งที่เกี่ยวกับตำแหน่ง", "Close: เชื่อมว่าทำไมสนใจงานนี้"], sample: "I am a university student who enjoys working with people. Through team projects, I learned to communicate and manage my time. I would bring a positive attitude and a willingness to learn." },
    pitfalls: ["อย่าท่องคำตอบจนฟังเหมือนอ่าน", "อย่าอ้างประสบการณ์หรือทักษะที่ไม่มีจริง", "อย่าเล่ารายละเอียดส่วนตัวที่ไม่เกี่ยวข้องมากเกินไป", "อย่าตอบจุดแข็งเป็นรายการโดยไม่มีตัวอย่าง"],
    task: "เขียนแนะนำตัว 30 วินาทีและ 60 วินาที แล้วอัดเสียงฟังซ้ำ ตรวจว่าข้อมูลจริง ชัดเจน และไม่ยาวเกินไป"
  },
  {
    subtitle: "Explain why you chose the programme and this employer, with realistic expectations and a clear contribution.",
    outcomes: ["อธิบายแรงจูงใจโดยเชื่อมงาน ภาษา และวัฒนธรรม", "บอกเหตุผลที่เลือกนายจ้างหรือตำแหน่งจากข้อมูลจริง", "ตอบเรื่องความคาดหวังและความท้าทายอย่างสมดุล"],
    sections: [
      { title: "Why Work & Travel?", explanation: "คำตอบที่แข็งแรงมีเหตุผลหลายด้าน เช่น พัฒนาภาษาอังกฤษ เรียนรู้วัฒนธรรม ทำงานตามฤดูกาล และฝึกความเป็นอิสระ อย่าตอบว่าอยากไปเที่ยวหรือหาเงินอย่างเดียว และอย่าพูดเหมือนโครงการเป็นการจ้างงานถาวร", example: "I want to improve my English, experience American culture and gain practical work experience during my university break.", thai: "ผมอยากพัฒนาภาษาอังกฤษ เรียนรู้วัฒนธรรมอเมริกัน และได้รับประสบการณ์ทำงานจริงในช่วงปิดภาคเรียน" },
      { title: "Why this employer and position?", explanation: "ศึกษาประเภทธุรกิจ สถานที่ ลูกค้า หน้าที่หลัก และสิ่งที่ตำแหน่งต้องใช้ แล้วเชื่อมกับความสนใจหรือทักษะของตัวเอง อย่าชมบริษัทแบบกว้าง ๆ โดยไม่รู้ว่านายจ้างทำธุรกิจอะไร", example: "I am interested in this position because I enjoy helping people. I understand that the role requires clear communication, teamwork and attention to safety.", thai: "ผมสนใจตำแหน่งนี้เพราะชอบช่วยเหลือผู้คน และเข้าใจว่างานต้องใช้การสื่อสาร การทำงานเป็นทีม และความใส่ใจด้านความปลอดภัย" },
      { title: "Cultural exchange and contribution", explanation: "อธิบายว่าคุณจะเรียนรู้จากเพื่อนร่วมงานและแบ่งปันวัฒนธรรมไทยได้อย่างไร เช่น แนะนำอาหาร เทศกาล หรือประเพณี พร้อมเปิดใจเรียนรู้ความแตกต่างโดยไม่เหมารวม", example: "I would like to share Thai culture with my coworkers and learn about their traditions as well.", thai: "ผมอยากแบ่งปันวัฒนธรรมไทยกับเพื่อนร่วมงาน และเรียนรู้ประเพณีของพวกเขาด้วย" },
      { title: "Realistic expectations", explanation: "แสดงว่าเข้าใจว่างานตามฤดูกาลอาจมีงานซ้ำ ต้องยืน เดิน ทำงานวันหยุด หรือเจอลูกค้าหลากหลาย แต่ไม่รับปากเกินขอบเขตสุขภาพ ความสามารถ หรือเงื่อนไขใน Job Offer", example: "I understand that the job can be busy and physically active. I am ready to learn the procedures and communicate with my supervisor if I need help.", thai: "ผมเข้าใจว่างานอาจยุ่งและต้องใช้แรง ผมพร้อมเรียนรู้ขั้นตอนและสื่อสารกับหัวหน้างานหากต้องการความช่วยเหลือ" }
    ],
    vocabulary: [
      { term: "cultural exchange", meaning: "การแลกเปลี่ยนวัฒนธรรม", example: "I value cultural exchange and learning from others." },
      { term: "seasonal position", meaning: "ตำแหน่งงานตามฤดูกาล", example: "I applied for a seasonal position during my university break." },
      { term: "contribute", meaning: "มีส่วนช่วย / สนับสนุน", example: "I hope to contribute to your team." },
      { term: "expectations", meaning: "ความคาดหวัง", example: "I have realistic expectations about the job." },
      { term: "challenging", meaning: "ท้าทาย", example: "I know the first few weeks may be challenging." }
    ],
    framework: { name: "Reason – Employer fit – Contribution – Learning", steps: ["Reason: เหตุผลที่เข้าร่วมโครงการ", "Employer fit: เหตุผลที่เลือกงาน/นายจ้างนี้", "Contribution: สิ่งที่ช่วยทีมได้", "Learning: สิ่งที่ตั้งใจเรียนรู้"], sample: "I want to improve my English through real communication. I chose this position because I enjoy helping guests. I can bring a responsible attitude, and I hope to learn from my coworkers." },
    pitfalls: ["อย่าตอบว่าเลือกเพราะเงินหรือเที่ยวเท่านั้น", "อย่าพูดชื่อบริษัทผิดหรือไม่รู้ว่าทำธุรกิจอะไร", "อย่ารับปากทำงานทุกอย่างโดยไม่ดู Job Offer", "อย่าคาดเดารายได้หรือชั่วโมงทำงาน"],
    task: "ค้นข้อมูลนายจ้างจาก Job Offer และเว็บไซต์จริง แล้วเตรียมคำตอบ Why this employer? โดยใช้ข้อมูลที่ตรวจสอบได้ 2 จุด"
  },
  {
    subtitle: "Turn study, projects, part-time work and everyday responsibilities into clear examples of teamwork and reliability.",
    outcomes: ["เล่าประสบการณ์ด้วยโครงสร้าง STAR", "ตอบได้แม้ยังไม่มีประสบการณ์ทำงานประจำ", "อธิบายการรับ Feedback การจัดเวลา และการแก้ความขัดแย้ง"],
    sections: [
      { title: "Use STAR for behavioural questions", explanation: "STAR ช่วยเล่าเหตุการณ์ให้เป็นระบบ: Situation คือบริบท, Task คือหน้าที่ของคุณ, Action คือสิ่งที่คุณลงมือทำ, Result คือผลลัพธ์หรือบทเรียน เลือกเหตุการณ์เล็ก ๆ ที่เกิดขึ้นจริง ไม่จำเป็นต้องเป็นเรื่องยิ่งใหญ่", example: "During a group project, we had a short deadline (Situation). I was responsible for testing (Task). I made a checklist and updated my teammates (Action). We submitted the project on time (Result).", thai: "ระหว่างโปรเจกต์กลุ่มที่มีเวลาจำกัด ผมรับผิดชอบทดสอบงาน จึงทำรายการตรวจสอบและอัปเดตทีม ทำให้ส่งงานทันเวลา" },
      { title: "If you have no formal work experience", explanation: "ใช้โปรเจกต์มหาวิทยาลัย งานกลุ่ม กิจกรรม อาสาสมัคร การดูแลบ้าน หรือการช่วยธุรกิจครอบครัว หากเกี่ยวข้อง อธิบายหน้าที่ที่คุณทำจริงและทักษะที่ถ่ายโอนไปสู่งานได้", example: "I do not have formal work experience yet, but I have worked on team projects at university. I learned to follow deadlines and communicate with teammates.", thai: "ผมยังไม่มีประสบการณ์ทำงานประจำ แต่เคยทำโปรเจกต์เป็นทีมที่มหาวิทยาลัย และเรียนรู้การรักษากำหนดเวลาและสื่อสารกับเพื่อนร่วมทีม" },
      { title: "Teamwork and disagreement", explanation: "แสดงว่ารับฟัง พูดคุยเรื่องงาน ไม่โจมตีตัวบุคคล หาทางออกตามเป้าหมายร่วมกัน หากเป็นปัญหาความปลอดภัย การคุกคาม หรือเรื่องเกินอำนาจ ให้แจ้งหัวหน้างานตามขั้นตอน", example: "I would listen to my coworker's point of view, explain my concern politely and focus on finding a solution. If needed, I would ask my supervisor for guidance.", thai: "ผมจะรับฟังมุมมองของเพื่อนร่วมงาน อธิบายข้อกังวลอย่างสุภาพ และมุ่งหาทางแก้ หากจำเป็นจะขอคำแนะนำจากหัวหน้างาน" },
      { title: "Feedback, time and responsibility", explanation: "เมื่อต้องรับคำแนะนำ ให้ฟังจนจบ ถามจุดที่ไม่เข้าใจ ทวนสิ่งที่ต้องปรับ และนำไปใช้ครั้งถัดไป หากทำงานไม่ทัน ให้แจ้งเร็วพร้อมบอกสถานะ ไม่รอจนหมดเวลา", example: "Thank you for the feedback. I will correct it and follow the checklist next time.", thai: "ขอบคุณสำหรับคำแนะนำครับ ผมจะแก้ไขและใช้รายการตรวจสอบในครั้งต่อไป" }
    ],
    vocabulary: [
      { term: "deadline", meaning: "กำหนดส่ง / เวลาสิ้นสุด", example: "I completed my part before the deadline." },
      { term: "cooperate", meaning: "ร่วมมือ", example: "I cooperate with my teammates." },
      { term: "feedback", meaning: "ข้อเสนอแนะ", example: "I use feedback to improve my work." },
      { term: "prioritize", meaning: "จัดลำดับความสำคัญ", example: "I prioritize urgent and safety-related tasks." },
      { term: "take responsibility", meaning: "รับผิดชอบ", example: "I take responsibility when I make a mistake." }
    ],
    framework: { name: "STAR – Situation, Task, Action, Result", steps: ["Situation: เกิดอะไรขึ้น ที่ไหน เมื่อไร", "Task: คุณรับผิดชอบอะไร", "Action: คุณทำอะไรด้วยตัวเอง", "Result: ผลลัพธ์หรือสิ่งที่เรียนรู้"], sample: "In a class project, our team was behind schedule. I organized the remaining tasks, checked in with teammates and finished my part early. We submitted the project on time." },
    pitfalls: ["อย่าพูดว่าเราทำทุกอย่างคนเดียวหากเป็นงานทีม", "อย่าแต่งเรื่องหรือสร้างตัวเลขผลลัพธ์", "อย่าตำหนิเพื่อนร่วมงานหรือหัวหน้าเก่า", "อย่าตอบว่าไม่เคยมีปัญหาเลย"],
    task: "เตรียมเรื่องจริง 2 เรื่อง: หนึ่งเรื่องการทำงานเป็นทีม และหนึ่งเรื่องการแก้ปัญหา เขียนตาม STAR เรื่องละ 4 ประโยค"
  },
  {
    subtitle: "Understand the actual duties behind common seasonal roles and connect your skills to safe, guest-focused work.",
    outcomes: ["อ่าน Job Description และแยกหน้าที่หลักได้", "รู้คำศัพท์และประโยคตามกลุ่มงาน", "อธิบายการทำงานตามมาตรฐานและขอบเขตการฝึกได้"],
    sections: [
      { title: "Read the job description carefully", explanation: "แยกข้อมูลเป็น Job title, daily duties, schedule, wage, housing, transportation, physical requirements, uniform และ supervisor อย่าสรุปหน้าที่จากชื่ออาชีพอย่างเดียว หากรายละเอียดไม่ตรงกับที่เข้าใจ ให้ถาม Sponsor/นายจ้างก่อนยอมรับหรือดำเนินการ", example: "I reviewed the job description. Could you explain which duties I will perform most often during a typical shift?", thai: "ผมอ่านรายละเอียดงานแล้ว รบกวนอธิบายได้ไหมครับว่าหน้าที่ใดที่ผมจะทำบ่อยที่สุดในหนึ่งกะ" },
      { title: "Housekeeping and hotel operations", explanation: "งานอาจเกี่ยวกับการเตรียมห้อง เปลี่ยนผ้า เติมของใช้ ตรวจความเรียบร้อย และรายงานความเสียหาย เน้นความเป็นส่วนตัวของแขก สุขอนามัย การใช้สารทำความสะอาดตามการฝึก และไม่เข้าใช้เครื่องมือที่ยังไม่ผ่านการสอน", example: "I can follow the room checklist, replace supplies and report maintenance issues to my supervisor.", thai: "ผมสามารถทำตามรายการตรวจห้อง เติมของใช้ และรายงานปัญหาการซ่อมบำรุงให้หัวหน้างาน" },
      { title: "Attractions, park and guest operations", explanation: "งานสวนสนุกอาจเกี่ยวกับการจัดคิว อธิบายกฎ ช่วยเหลือแขก และทำตามขั้นตอนความปลอดภัย ห้ามข้ามขั้นตอน ตรวจสอบหรือเริ่มเครื่องเล่นเองหากไม่ได้รับอนุญาต และต้องแจ้งหัวหน้าหากพบเหตุผิดปกติ", example: "I would explain the safety rules clearly and follow the operator checklist before the ride starts.", thai: "ผมจะอธิบายกฎความปลอดภัยให้ชัดเจนและทำตามรายการตรวจของผู้ปฏิบัติงานก่อนเริ่มเครื่องเล่น" },
      { title: "Food service, cashier and retail", explanation: "งานบริการอาหารเน้นความสะอาด การยืนยันออร์เดอร์ และแจ้งสารก่อภูมิแพ้ตามขั้นตอน งานแคชเชียร์เน้นความถูกต้องของยอดและการแจ้งหัวหน้าเมื่อเงินผิด งานร้านค้าเน้นข้อมูลสินค้าและนโยบายคืนสินค้า ไม่เดาคำตอบเมื่อลูกค้าถามเรื่องที่ไม่รู้", example: "Let me confirm your order. I will check with the kitchen about that request.", thai: "ขอผมยืนยันรายการอาหารก่อนนะครับ ผมจะตรวจสอบคำขอนี้กับครัว" },
      { title: "Match your transferable skills", explanation: "เชื่อมทักษะที่มีเข้ากับหน้าที่ เช่น โปรเจกต์กลุ่ม → teamwork, งานที่ต้องตรวจสอบ → attention to detail, กิจกรรมที่พบคน → communication, กีฬา → stamina/teamwork โดยยกตัวอย่างจริง", example: "My university projects helped me practise teamwork, problem-solving and time management.", thai: "โปรเจกต์มหาวิทยาลัยช่วยให้ผมฝึกทำงานเป็นทีม แก้ปัญหา และจัดการเวลา" }
    ],
    vocabulary: [
      { term: "shift", meaning: "กะการทำงาน", example: "My shift starts at 9 a.m." },
      { term: "duties", meaning: "หน้าที่งาน", example: "Could you explain my main duties?" },
      { term: "checklist", meaning: "รายการตรวจสอบ", example: "I follow the safety checklist." },
      { term: "supervisor", meaning: "หัวหน้างาน", example: "I will report the issue to my supervisor." },
      { term: "protective equipment", meaning: "อุปกรณ์ป้องกัน", example: "I use protective equipment as instructed." },
      { term: "guest request", meaning: "คำขอของลูกค้า/แขก", example: "I will handle the guest request politely." },
      { term: "restock", meaning: "เติมสินค้า/ของใช้", example: "I restock towels and supplies." },
      { term: "out of service", meaning: "งดใช้งาน / เสีย", example: "This machine is out of service." }
    ],
    framework: { name: "Duty – Skill – Evidence – Safety", steps: ["Duty: ระบุหน้าที่ที่นายจ้างต้องการ", "Skill: เลือกทักษะที่ตรง", "Evidence: ยกตัวอย่างจริง", "Safety: บอกว่าจะทำตามการฝึกและขั้นตอน"], sample: "This role requires helping guests. I enjoy communicating with people, and I have practised this in university activities. I will follow the workplace procedures and ask when I am unsure." },
    pitfalls: ["อย่าคิดว่างานทุกแห่งมีหน้าที่เหมือนกัน", "อย่ารับปากทำงานเครื่องจักรหรืออุปกรณ์โดยไม่มีการฝึก", "อย่าเดาค่าแรง ชั่วโมง หรือที่พัก", "อย่ามองข้ามข้อกำหนดด้านความปลอดภัยและสุขอนามัย"],
    task: "เลือกตำแหน่งจาก Job Offer จริง ทำตารางหน้าที่ 3 ข้อ ทักษะที่เกี่ยวข้อง และคำถามที่ต้องถามนายจ้างอย่างน้อย 2 ข้อ"
  },
  {
    subtitle: "Practise calm, safe and professional responses to the situations that can happen during a real shift.",
    outcomes: ["ใช้ขั้นตอนรับมือข้อร้องเรียนอย่างสุภาพ", "รู้ว่าเมื่อไรควรหยุดงานและแจ้งหัวหน้า", "ยืนยันตารางงานและรายงานปัญหาได้ชัดเจน"],
    sections: [
      { title: "Guest complaint: listen and respond", explanation: "ฟังโดยไม่โต้เถียง แสดงความเข้าใจ ขอโทษเมื่อเหมาะสม ถามรายละเอียดที่จำเป็น และทำตามนโยบาย หากไม่มีอำนาจแก้ไข ให้ส่งต่อหัวหน้างาน ไม่สัญญาชดเชยหรือคืนเงินเอง", example: "I am sorry about that. Let me check what happened and ask my supervisor to help.", thai: "ขออภัยกับเหตุการณ์นี้ครับ ผมขอตรวจสอบและขอให้หัวหน้างานช่วยดูแล" },
      { title: "Safety first: stop, secure and report", explanation: "เมื่อพบพื้นเปียก อุปกรณ์เสีย แขกบาดเจ็บ หรือสถานการณ์เสี่ยง ให้ทำตามการฝึกและแผนฉุกเฉินของสถานที่ เตือนคนรอบข้างเมื่อทำได้อย่างปลอดภัย กั้นพื้นที่หรือหยุดใช้อุปกรณ์เฉพาะเมื่อได้รับมอบหมาย แล้วแจ้งผู้รับผิดชอบทันที", example: "I noticed a safety problem. I will keep people away if it is safe to do so and contact my supervisor immediately.", thai: "ผมพบปัญหาด้านความปลอดภัย จะกันคนออกหากทำได้อย่างปลอดภัยและติดต่อหัวหน้างานทันที" },
      { title: "Schedule changes and attendance", explanation: "ทวนวัน เวลา จุดรายงานตัว และผู้อนุมัติเมื่อมีการเปลี่ยนกะ หากป่วยหรือมาสาย ให้แจ้งตามช่องทางและเวลาที่นายจ้างกำหนด อย่าหายไปหรือฝากเพื่อนแจ้งแทนโดยไม่เป็นไปตามนโยบาย", example: "Just to confirm, my shift tomorrow starts at 10 a.m. at the main entrance, correct?", thai: "ขอยืนยันนะครับ กะของผมพรุ่งนี้เริ่ม 10 โมงที่ทางเข้าหลัก ถูกต้องไหมครับ" },
      { title: "When you make a mistake", explanation: "แจ้งหัวหน้าโดยเร็ว บอกข้อเท็จจริงว่าทำอะไร เกิดผลอย่างไร และต้องการความช่วยเหลืออะไร อย่าปกปิดหรือแก้ไขข้อมูล/เงิน/อุปกรณ์เองเกินสิทธิ์", example: "I made a mistake with this order. I have not changed anything yet. Could you show me the correct procedure?", thai: "ผมทำรายการนี้ผิดพลาดและยังไม่ได้แก้ไขอะไร รบกวนแสดงขั้นตอนที่ถูกต้องให้ผมได้ไหมครับ" }
    ],
    vocabulary: [
      { term: "incident", meaning: "เหตุการณ์ / อุบัติเหตุ", example: "I need to report an incident." },
      { term: "hazard", meaning: "สิ่งที่อาจก่อให้เกิดอันตราย", example: "There is a hazard near the entrance." },
      { term: "report", meaning: "รายงาน / แจ้ง", example: "Please report damaged equipment." },
      { term: "confirm", meaning: "ยืนยัน", example: "I would like to confirm my schedule." },
      { term: "procedure", meaning: "ขั้นตอนปฏิบัติ", example: "I will follow the emergency procedure." }
    ],
    framework: { name: "CALM – Care, Ask, Limit, Move forward", steps: ["Care: รับฟังและรักษาความสุภาพ", "Ask: ถามเพื่อเข้าใจข้อเท็จจริง", "Limit: รู้ขอบเขตอำนาจและความปลอดภัย", "Move forward: แจ้งผู้รับผิดชอบและติดตามขั้นตอน"], sample: "I understand your concern. Could you tell me what happened? I will check the policy and ask my supervisor to assist you." },
    pitfalls: ["อย่าโต้เถียงกับลูกค้าที่กำลังโกรธ", "อย่าทำงานต่อเมื่อพบอันตรายที่ยังไม่ได้จัดการ", "อย่ารับปากแก้ปัญหานอกอำนาจ", "อย่าปกปิดความผิดพลาดหรือรายงานช้า"],
    task: "ฝึกตอบ 4 เหตุการณ์: ลูกค้าร้องเรียน อุปกรณ์เสีย ตารางเปลี่ยน และทำรายการผิด โดยพูดให้ครบว่าเกิดอะไรขึ้น คุณจะทำอะไร และจะแจ้งใคร"
  },
  {
    subtitle: "Bring everything together in a realistic employer interview, then review your answers with a clear readiness rubric.",
    outcomes: ["ตอบคำถามหลักและคำถามต่อยอดได้โดยไม่ท่องจำ", "ถามนายจ้างกลับเกี่ยวกับหน้าที่และเงื่อนไขได้", "ตรวจความพร้อมด้านเอกสาร การเชื่อมต่อ และข้อมูล Job Offer"],
    sections: [
      { title: "The interview flow", explanation: "การสัมภาษณ์อาจเริ่มจาก small talk และแนะนำตัว ต่อด้วยแรงจูงใจ ประสบการณ์ ความเหมาะสมกับตำแหน่ง ความพร้อมตามตาราง และสถานการณ์จำลอง ลำดับจริงอาจแตกต่างกันตามนายจ้าง", example: "Thank you for the opportunity. I am excited to learn more about the position and your team.", thai: "ขอบคุณสำหรับโอกาสครับ ผมยินดีที่จะเรียนรู้เพิ่มเติมเกี่ยวกับตำแหน่งและทีมของคุณ" },
      { title: "Prepare for follow-up questions", explanation: "นายจ้างอาจถามต่อว่า Can you give an example? What did you learn? What would you do next? อย่าจำเฉพาะประโยคแรก เตรียมเหตุการณ์จริงและรายละเอียดที่อธิบายได้", example: "For example, during a team project, I helped organize tasks and checked our progress every day.", thai: "ตัวอย่างเช่น ระหว่างโปรเจกต์ทีม ผมช่วยจัดงานและตรวจความคืบหน้าทุกวัน" },
      { title: "Questions you can ask the employer", explanation: "ถามเรื่องงานเพื่อแสดงความสนใจและทำความเข้าใจเงื่อนไข เช่น หน้าที่ในแต่ละวัน การฝึกอบรม อุปกรณ์ เครื่องแบบ ตารางกะ และช่องทางติดต่อหัวหน้า ตรวจข้อมูลสำคัญกับ Job Offer และ Sponsor ด้วย", example: "What does a typical shift look like? Will training be provided before I start this task?", thai: "หนึ่งกะโดยทั่วไปมีลักษณะอย่างไรครับ และจะมีการฝึกก่อนเริ่มทำหน้าที่นี้ไหมครับ" },
      { title: "Final preparation and follow-up", explanation: "ก่อนสัมภาษณ์ ตรวจชื่อและข้อมูลส่วนตัวให้ตรงเอกสาร เตรียมคำตอบจากประสบการณ์จริง เปิด Job Offer ไว้ทบทวน และหลังสัมภาษณ์จดสิ่งที่นายจ้างแจ้ง หากไม่แน่ใจเรื่องข้อเสนอ ให้ถาม Sponsor/ผู้ประสานงานก่อนตัดสินใจ", example: "Thank you for answering my questions. I appreciate your time and look forward to hearing about the next steps.", thai: "ขอบคุณที่ตอบคำถามของผมครับ ขอบคุณสำหรับเวลาและหวังว่าจะได้รับทราบขั้นตอนถัดไป" }
    ],
    vocabulary: [
      { term: "typical shift", meaning: "กะทำงานทั่วไป", example: "Could you describe a typical shift?" },
      { term: "training provided", meaning: "มีการฝึกอบรมให้", example: "Is training provided before the first shift?" },
      { term: "uniform", meaning: "เครื่องแบบ", example: "What uniform should I prepare?" },
      { term: "reporting line", meaning: "สายการรายงาน / ผู้บังคับบัญชา", example: "Who should I contact if I have a problem?" },
      { term: "follow-up", meaning: "การติดตามผล", example: "When should I expect a follow-up?" }
    ],
    framework: { name: "Answer – Evidence – Reflection", steps: ["Answer: ตอบคำถามตรง ๆ ในประโยคแรก", "Evidence: เพิ่มตัวอย่างหรือเหตุผลจริง", "Reflection: เชื่อมกับสิ่งที่เรียนรู้หรืองานนี้"], sample: "I enjoy working with people. In university activities, I often coordinate with teammates and help solve small problems. I learned to stay patient and communicate clearly." },
    pitfalls: ["อย่าท่องคำตอบทุกคำจนปรับตามคำถามไม่ได้", "อย่าถามเฉพาะเรื่องวันหยุดหรือรายได้โดยไม่เข้าใจหน้าที่", "อย่าตอบตัวเลขที่ไม่ตรง Job Offer", "อย่าคิดว่าตัวอย่างคำถามคือคำถามตายตัวของนายจ้างทุกราย"],
    task: "ทำ Mock Interview 5–8 คำถาม จับเวลา 10–15 นาที ให้คะแนนตนเองตาม rubric: ความตรงคำถาม ความจริง ความชัดเจน ตัวอย่างสนับสนุน และความเป็นมืออาชีพ"
  }
];
