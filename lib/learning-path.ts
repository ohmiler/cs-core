export type LessonStatus = "ready" | "draft";

export type LessonOutlineItem = {
  id: string;
  title: string;
};

type BaseLesson = {
  slug: string;
  stageId: string;
  title: string;
  englishTitle: string;
  summary: string;
  order: number;
  terms: string[];
  prerequisites: string[];
  outline: LessonOutlineItem[];
};

export type ReadyLesson = BaseLesson & {
  status: "ready";
  contentPath: string;
};

export type DraftLesson = BaseLesson & {
  status: "draft";
};

export type Lesson = ReadyLesson | DraftLesson;

export type Stage = {
  id: string;
  title: string;
  englishTitle: string;
  summary: string;
  order: number;
  lessons: Lesson[];
};

const defaultReadyOutline: LessonOutlineItem[] = [
  { id: "concept", title: "Concept" },
  { id: "example", title: "Example" },
  { id: "ai-check", title: "AI Check" },
  { id: "exercise", title: "Exercise" },
];

const draftOutline: LessonOutlineItem[] = [{ id: "draft", title: "Draft" }];

export const learningPath: Stage[] = [
  {
    id: "computing-mindset",
    title: "Computing Mindset",
    englishTitle: "Computing Mindset",
    summary:
      "เข้าใจคอมพิวเตอร์ ข้อมูล โปรแกรม และการคิดอย่างเป็นระบบก่อนเริ่มเขียนโค้ดจริง",
    order: 1,
    lessons: [
      {
        slug: "computing-mindset/what-is-a-computer",
        stageId: "computing-mindset",
        title: "คอมพิวเตอร์คืออะไร",
        englishTitle: "What Is a Computer?",
        summary: "เข้าใจคอมพิวเตอร์ผ่าน input, process, output และ memory",
        order: 1,
        status: "ready",
        terms: ["Computer", "Input", "Process", "Output", "Memory"],
        prerequisites: [],
        outline: defaultReadyOutline,
        contentPath: "content/lessons/computing-mindset/what-is-a-computer.mdx",
      },
      {
        slug: "computing-mindset/data-and-bits",
        stageId: "computing-mindset",
        title: "ข้อมูลคืออะไร",
        englishTitle: "What Is Data?",
        summary:
          "รู้จักข้อมูล บิต การเข้ารหัส และเหตุผลที่คอมพิวเตอร์แทนทุกอย่างด้วยสัญญาณ",
        order: 2,
        status: "ready",
        terms: ["Data", "Bit", "Byte", "Encoding"],
        prerequisites: ["computing-mindset/what-is-a-computer"],
        outline: defaultReadyOutline,
        contentPath: "content/lessons/computing-mindset/data-and-bits.mdx",
      },
      {
        slug: "computing-mindset/what-is-a-program",
        stageId: "computing-mindset",
        title: "โปรแกรมคืออะไร",
        englishTitle: "What Is a Program?",
        summary: "มองโปรแกรมเป็นชุดคำสั่งที่คอมพิวเตอร์ทำตามทีละขั้น",
        order: 3,
        status: "ready",
        terms: ["Program", "Instruction", "Execution", "State"],
        prerequisites: ["computing-mindset/data-and-bits"],
        outline: defaultReadyOutline,
        contentPath: "content/lessons/computing-mindset/what-is-a-program.mdx",
      },
      {
        slug: "computing-mindset/algorithmic-thinking",
        stageId: "computing-mindset",
        title: "คิดแบบอัลกอริทึม",
        englishTitle: "Algorithmic Thinking",
        summary:
          "ฝึกแตกปัญหาเป็นขั้นตอนที่ชัดพอให้คนหรือคอมพิวเตอร์ทำตามได้",
        order: 4,
        status: "ready",
        terms: ["Algorithm", "Step", "Input", "Output"],
        prerequisites: ["computing-mindset/what-is-a-program"],
        outline: defaultReadyOutline,
        contentPath: "content/lessons/computing-mindset/algorithmic-thinking.mdx",
      },
      {
        slug: "computing-mindset/errors-and-debugging",
        stageId: "computing-mindset",
        title: "ข้อผิดพลาดและการ debug",
        englishTitle: "Errors and Debugging",
        summary:
          "เข้าใจ error เป็นข้อมูลย้อนกลับ และเรียนรู้วิธีไล่หาสาเหตุอย่างเป็นระบบ",
        order: 5,
        status: "ready",
        terms: ["Error", "Bug", "Debugging", "Root Cause"],
        prerequisites: ["computing-mindset/algorithmic-thinking"],
        outline: defaultReadyOutline,
        contentPath: "content/lessons/computing-mindset/errors-and-debugging.mdx",
      },
      {
        slug: "computing-mindset/ai-as-tutor",
        stageId: "computing-mindset",
        title: "ใช้ AI เป็นติวเตอร์โดยไม่หลงทาง",
        englishTitle: "AI as Tutor",
        summary:
          "ใช้ AI เพื่อเรียนและตรวจความเข้าใจ โดยยังคิดและยืนยันเหตุผลด้วยตัวเอง",
        order: 6,
        status: "ready",
        terms: ["AI Tutor", "Prompt", "Verification", "Explanation"],
        prerequisites: ["computing-mindset/errors-and-debugging"],
        outline: defaultReadyOutline,
        contentPath: "content/lessons/computing-mindset/ai-as-tutor.mdx",
      },
    ],
  },
  {
    id: "programming-foundations",
    title: "Programming Foundations",
    englishTitle: "Programming Foundations",
    summary: "เริ่มเขียน JavaScript และค่อยต่อยอดสู่ TypeScript",
    order: 2,
    lessons: [
      draft(
        "programming-foundations/values-and-variables",
        "programming-foundations",
        "ค่าและตัวแปร",
        "Values and Variables",
        1,
        ["Value", "Variable"],
      ),
      draft(
        "programming-foundations/control-flow",
        "programming-foundations",
        "ทางเลือกและการวนซ้ำ",
        "Control Flow",
        2,
        ["Condition", "Loop"],
      ),
      draft(
        "programming-foundations/functions",
        "programming-foundations",
        "ฟังก์ชัน",
        "Functions",
        3,
        ["Function", "Parameter", "Return"],
      ),
      draft(
        "programming-foundations/typescript-intro",
        "programming-foundations",
        "รู้จัก TypeScript",
        "TypeScript Introduction",
        4,
        ["Type", "Contract"],
      ),
    ],
  },
  {
    id: "data-and-algorithms",
    title: "Data & Algorithms",
    englishTitle: "Data and Algorithms",
    summary: "เข้าใจโครงสร้างข้อมูล ความซับซ้อน และอัลกอริทึมพื้นฐาน",
    order: 3,
    lessons: [
      draft(
        "data-and-algorithms/arrays-and-objects",
        "data-and-algorithms",
        "อาร์เรย์และอ็อบเจกต์",
        "Arrays and Objects",
        1,
        ["Array", "Object"],
      ),
      draft(
        "data-and-algorithms/search-and-sort",
        "data-and-algorithms",
        "ค้นหาและจัดเรียง",
        "Search and Sort",
        2,
        ["Search", "Sort"],
      ),
      draft(
        "data-and-algorithms/complexity",
        "data-and-algorithms",
        "ความซับซ้อน",
        "Complexity",
        3,
        ["Big O", "Time", "Space"],
      ),
      draft(
        "data-and-algorithms/recursion",
        "data-and-algorithms",
        "รีเคอร์ชัน",
        "Recursion",
        4,
        ["Recursion", "Base Case"],
      ),
    ],
  },
  {
    id: "computer-systems",
    title: "Computer Systems",
    englishTitle: "Computer Systems",
    summary: "เข้าใจ CPU, memory, files, processes และ concurrency",
    order: 4,
    lessons: [
      draft("computer-systems/cpu-and-memory", "computer-systems", "CPU และ memory", "CPU and Memory", 1, [
        "CPU",
        "Memory",
      ]),
      draft(
        "computer-systems/files-and-processes",
        "computer-systems",
        "ไฟล์และ process",
        "Files and Processes",
        2,
        ["File", "Process"],
      ),
      draft("computer-systems/concurrency", "computer-systems", "งานพร้อมกัน", "Concurrency", 3, [
        "Concurrency",
        "Thread",
      ]),
    ],
  },
  {
    id: "web-and-networks",
    title: "Web & Networks",
    englishTitle: "Web and Networks",
    summary: "เข้าใจ internet, HTTP, browser, server, API และ security basics",
    order: 5,
    lessons: [
      draft(
        "web-and-networks/internet-basics",
        "web-and-networks",
        "อินเทอร์เน็ตทำงานอย่างไร",
        "Internet Basics",
        1,
        ["Internet", "Packet"],
      ),
      draft("web-and-networks/http-and-apis", "web-and-networks", "HTTP และ API", "HTTP and APIs", 2, [
        "HTTP",
        "API",
      ]),
      draft(
        "web-and-networks/browser-and-server",
        "web-and-networks",
        "Browser และ server",
        "Browser and Server",
        3,
        ["Browser", "Server"],
      ),
      draft(
        "web-and-networks/security-basics",
        "web-and-networks",
        "พื้นฐาน security",
        "Security Basics",
        4,
        ["Security", "Authentication"],
      ),
    ],
  },
  {
    id: "databases-and-design",
    title: "Databases & Software Design",
    englishTitle: "Databases and Software Design",
    summary: "จัดการข้อมูล ออกแบบซอฟต์แวร์ ทดสอบ และดูแลคุณภาพโค้ด",
    order: 6,
    lessons: [
      draft(
        "databases-and-design/data-modeling",
        "databases-and-design",
        "การออกแบบข้อมูล",
        "Data Modeling",
        1,
        ["Entity", "Relationship"],
      ),
      draft(
        "databases-and-design/sql-basics",
        "databases-and-design",
        "SQL พื้นฐาน",
        "SQL Basics",
        2,
        ["SQL", "Query"],
      ),
      draft("databases-and-design/testing", "databases-and-design", "การทดสอบ", "Testing", 3, [
        "Test",
        "Assertion",
      ]),
      draft(
        "databases-and-design/software-architecture",
        "databases-and-design",
        "สถาปัตยกรรมซอฟต์แวร์",
        "Software Architecture",
        4,
        ["Architecture", "Boundary"],
      ),
    ],
  },
  {
    id: "ai-era-engineering",
    title: "AI-Era Engineering",
    englishTitle: "AI-Era Engineering",
    summary:
      "ใช้ AI coding tools อย่างมีวิจารณญาณ ออกแบบระบบ AI และตรวจงานที่ AI สร้าง",
    order: 7,
    lessons: [
      draft(
        "ai-era-engineering/ai-coding-tools",
        "ai-era-engineering",
        "ใช้ AI coding tools",
        "AI Coding Tools",
        1,
        ["AI Tool", "Context"],
      ),
      draft(
        "ai-era-engineering/evaluating-ai-code",
        "ai-era-engineering",
        "ตรวจโค้ดที่ AI สร้าง",
        "Evaluating AI Code",
        2,
        ["Review", "Verification"],
      ),
      draft(
        "ai-era-engineering/ai-app-systems",
        "ai-era-engineering",
        "ระบบสำหรับแอป AI",
        "Systems for AI Apps",
        3,
        ["Model", "Retrieval", "Evaluation"],
      ),
    ],
  },
];

function draft(
  slug: string,
  stageId: string,
  title: string,
  englishTitle: string,
  order: number,
  terms: string[],
): DraftLesson {
  return {
    slug,
    stageId,
    title,
    englishTitle,
    summary: "Draft Lesson ใน Learning Path สำหรับเนื้อหาที่จะเติมหลังจาก v1",
    order,
    status: "draft",
    terms,
    prerequisites: [],
    outline: draftOutline,
  };
}

export function getAllLessons(): Lesson[] {
  return learningPath.flatMap((stage) => stage.lessons);
}

export function getReadyLessons(): ReadyLesson[] {
  return getAllLessons().filter((lesson): lesson is ReadyLesson => lesson.status === "ready");
}

export function getDraftLessons(): DraftLesson[] {
  return getAllLessons().filter((lesson): lesson is DraftLesson => lesson.status === "draft");
}

export function getLessonBySlug(slug: string): Lesson | undefined {
  return getAllLessons().find((lesson) => lesson.slug === slug);
}

export function getStageById(stageId: string): Stage | undefined {
  return learningPath.find((stage) => stage.id === stageId);
}

export function getFirstReadyLesson(): ReadyLesson {
  return getReadyLessons()[0];
}

export function getAdjacentReadyLessons(slug: string): {
  previous: ReadyLesson | null;
  next: ReadyLesson | null;
} {
  const readyLessons = getReadyLessons();
  const index = readyLessons.findIndex((lesson) => lesson.slug === slug);

  return {
    previous: index > 0 ? readyLessons[index - 1] : null,
    next: index >= 0 && index < readyLessons.length - 1 ? readyLessons[index + 1] : null,
  };
}
