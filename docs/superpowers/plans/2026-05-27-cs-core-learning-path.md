# CS Core Learning Path Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the v1 CS Core document website as a VS Code Dark Plus-inspired Learning Path with Stage 1 ready lessons and Stage 2-7 Draft Lessons.

**Architecture:** Use a curated TypeScript content model as the source of truth for Stage and Lesson order. Render ready lessons from local MDX through Next.js App Router routes, with `rehype-pretty-code`/Shiki for static highlighted Code Examples. Keep the interface server-rendered where possible, using responsive CSS and `<details>` for collapsible navigation.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, MDX via `@next/mdx`, Shiki via `rehype-pretty-code`, Tailwind CSS 4, Node test runner with `tsx`.

---

## File Structure

- Modify `package.json`: add MDX/Shiki/test dependencies and `test:content` script.
- Modify `next.config.ts`: configure `@next/mdx`, `pageExtensions`, `remark-gfm`, and `rehype-pretty-code`.
- Create `mdx-components.tsx`: global MDX element/component styling and lesson helpers.
- Modify `app/globals.css`: VS Code Dark Plus CSS variables, document layout styling, and Shiki code block styling.
- Modify `app/layout.tsx`: Thai language metadata and global app shell defaults.
- Replace `app/page.tsx`: home workspace/editor welcome state.
- Create `app/learn/[...slug]/page.tsx`: ready lesson route.
- Create `app/not-found.tsx`: route fallback for unknown or Draft Lessons.
- Create `lib/learning-path.ts`: Stage/Lesson metadata, status helpers, adjacent lesson helpers.
- Create `lib/lesson-content.ts`: static MDX import map for ready lessons.
- Create `components/learning-path/workspace-shell.tsx`: three-pane IDE Reader shell.
- Create `components/learning-path/learning-path-sidebar.tsx`: Stage/Lesson explorer.
- Create `components/learning-path/lesson-outline.tsx`: right-side heading outline.
- Create `components/learning-path/lesson-navigation.tsx`: previous/next lesson controls.
- Create `content/lessons/computing-mindset/*.mdx`: six ready Stage 1 lessons.
- Create `tests/content/learning-path.test.ts`: content model integrity tests.
- Create `tests/content/lesson-files.test.ts`: ready lesson MDX file existence tests.

---

### Task 1: Install Dependencies and Add Content Test Script

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`

- [ ] **Step 1: Install MDX, Shiki, and test runner packages**

Run:

```powershell
cmd.exe /c npm.cmd install @next/mdx @mdx-js/loader @mdx-js/react @types/mdx remark-gfm rehype-slug rehype-pretty-code shiki
cmd.exe /c npm.cmd install -D tsx
```

Expected: `package.json` and `package-lock.json` update with the listed dependencies.

- [ ] **Step 2: Add the content test script**

Edit `package.json` so `scripts` becomes:

```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "eslint",
  "test:content": "tsx --test tests/content/*.test.ts"
}
```

Expected: `npm run test:content` is available, even though tests do not exist yet.

- [ ] **Step 3: Commit**

Run:

```powershell
git add package.json package-lock.json
git commit -m "chore: add mdx content tooling"
```

Expected: commit succeeds.

---

### Task 2: Write Failing Content Model Tests

**Files:**
- Create: `tests/content/learning-path.test.ts`

- [ ] **Step 1: Create the failing test file**

Create `tests/content/learning-path.test.ts`:

```ts
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  getAdjacentReadyLessons,
  getAllLessons,
  getDraftLessons,
  getLessonBySlug,
  getReadyLessons,
  learningPath,
} from "../../lib/learning-path";

describe("learning path content model", () => {
  it("defines seven ordered stages", () => {
    assert.equal(learningPath.length, 7);
    assert.deepEqual(
      learningPath.map((stage) => stage.order),
      [1, 2, 3, 4, 5, 6, 7],
    );
  });

  it("keeps lesson slugs unique", () => {
    const slugs = getAllLessons().map((lesson) => lesson.slug);
    assert.equal(new Set(slugs).size, slugs.length);
  });

  it("marks exactly six Stage 1 lessons as ready", () => {
    const ready = getReadyLessons();
    assert.equal(ready.length, 6);
    assert.ok(ready.every((lesson) => lesson.stageId === "computing-mindset"));
  });

  it("requires ready lessons to have content metadata and outline", () => {
    for (const lesson of getReadyLessons()) {
      assert.equal(lesson.status, "ready");
      assert.ok(lesson.contentPath.endsWith(".mdx"));
      assert.ok(lesson.terms.length > 0);
      assert.ok(lesson.outline.length >= 4);
    }
  });

  it("keeps draft lessons route-free", () => {
    for (const lesson of getDraftLessons()) {
      assert.equal(lesson.status, "draft");
      assert.equal("contentPath" in lesson, false);
    }
  });

  it("finds lessons and adjacent ready lessons by slug", () => {
    const first = getLessonBySlug("computing-mindset/what-is-a-computer");
    assert.equal(first?.title, "คอมพิวเตอร์คืออะไร");

    const adjacent = getAdjacentReadyLessons("computing-mindset/data-and-bits");
    assert.equal(adjacent.previous?.slug, "computing-mindset/what-is-a-computer");
    assert.equal(adjacent.next?.slug, "computing-mindset/what-is-a-program");
  });
});
```

- [ ] **Step 2: Run the test and confirm it fails**

Run:

```powershell
cmd.exe /c npm.cmd run test:content
```

Expected: FAIL because `lib/learning-path` does not exist.

- [ ] **Step 3: Keep the failing test uncommitted**

Expected: the failing test stays in the working tree and is committed with the implementation in Task 3.

---

### Task 3: Implement Learning Path Metadata

**Files:**
- Create: `lib/learning-path.ts`

- [ ] **Step 1: Create the content model implementation**

Create `lib/learning-path.ts`:

```ts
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

const draftOutline: LessonOutlineItem[] = [
  { id: "draft", title: "Draft" },
];

export const learningPath: Stage[] = [
  {
    id: "computing-mindset",
    title: "Computing Mindset",
    englishTitle: "Computing Mindset",
    summary: "เข้าใจคอมพิวเตอร์ ข้อมูล โปรแกรม และการคิดอย่างเป็นระบบก่อนเริ่มเขียนโค้ดจริง",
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
        summary: "รู้จักข้อมูล บิต การเข้ารหัส และเหตุผลที่คอมพิวเตอร์แทนทุกอย่างด้วยสัญญาณ",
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
        summary: "ฝึกแตกปัญหาเป็นขั้นตอนที่ชัดพอให้คนหรือคอมพิวเตอร์ทำตามได้",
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
        summary: "เข้าใจ error เป็นข้อมูลย้อนกลับ และเรียนรู้วิธีไล่หาสาเหตุอย่างเป็นระบบ",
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
        summary: "ใช้ AI เพื่อเรียนและตรวจความเข้าใจ โดยยังคิดและยืนยันเหตุผลด้วยตัวเอง",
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
      draft("programming-foundations/values-and-variables", "programming-foundations", "ค่าและตัวแปร", "Values and Variables", 1, ["Value", "Variable"]),
      draft("programming-foundations/control-flow", "programming-foundations", "ทางเลือกและการวนซ้ำ", "Control Flow", 2, ["Condition", "Loop"]),
      draft("programming-foundations/functions", "programming-foundations", "ฟังก์ชัน", "Functions", 3, ["Function", "Parameter", "Return"]),
      draft("programming-foundations/typescript-intro", "programming-foundations", "รู้จัก TypeScript", "TypeScript Introduction", 4, ["Type", "Contract"]),
    ],
  },
  {
    id: "data-and-algorithms",
    title: "Data & Algorithms",
    englishTitle: "Data and Algorithms",
    summary: "เข้าใจโครงสร้างข้อมูล ความซับซ้อน และอัลกอริทึมพื้นฐาน",
    order: 3,
    lessons: [
      draft("data-and-algorithms/arrays-and-objects", "data-and-algorithms", "อาร์เรย์และอ็อบเจกต์", "Arrays and Objects", 1, ["Array", "Object"]),
      draft("data-and-algorithms/search-and-sort", "data-and-algorithms", "ค้นหาและจัดเรียง", "Search and Sort", 2, ["Search", "Sort"]),
      draft("data-and-algorithms/complexity", "data-and-algorithms", "ความซับซ้อน", "Complexity", 3, ["Big O", "Time", "Space"]),
      draft("data-and-algorithms/recursion", "data-and-algorithms", "รีเคอร์ชัน", "Recursion", 4, ["Recursion", "Base Case"]),
    ],
  },
  {
    id: "computer-systems",
    title: "Computer Systems",
    englishTitle: "Computer Systems",
    summary: "เข้าใจ CPU, memory, files, processes และ concurrency",
    order: 4,
    lessons: [
      draft("computer-systems/cpu-and-memory", "computer-systems", "CPU และ memory", "CPU and Memory", 1, ["CPU", "Memory"]),
      draft("computer-systems/files-and-processes", "computer-systems", "ไฟล์และ process", "Files and Processes", 2, ["File", "Process"]),
      draft("computer-systems/concurrency", "computer-systems", "งานพร้อมกัน", "Concurrency", 3, ["Concurrency", "Thread"]),
    ],
  },
  {
    id: "web-and-networks",
    title: "Web & Networks",
    englishTitle: "Web and Networks",
    summary: "เข้าใจ internet, HTTP, browser, server, API และ security basics",
    order: 5,
    lessons: [
      draft("web-and-networks/internet-basics", "web-and-networks", "อินเทอร์เน็ตทำงานอย่างไร", "Internet Basics", 1, ["Internet", "Packet"]),
      draft("web-and-networks/http-and-apis", "web-and-networks", "HTTP และ API", "HTTP and APIs", 2, ["HTTP", "API"]),
      draft("web-and-networks/browser-and-server", "web-and-networks", "Browser และ server", "Browser and Server", 3, ["Browser", "Server"]),
      draft("web-and-networks/security-basics", "web-and-networks", "พื้นฐาน security", "Security Basics", 4, ["Security", "Authentication"]),
    ],
  },
  {
    id: "databases-and-design",
    title: "Databases & Software Design",
    englishTitle: "Databases and Software Design",
    summary: "จัดการข้อมูล ออกแบบซอฟต์แวร์ ทดสอบ และดูแลคุณภาพโค้ด",
    order: 6,
    lessons: [
      draft("databases-and-design/data-modeling", "databases-and-design", "การออกแบบข้อมูล", "Data Modeling", 1, ["Entity", "Relationship"]),
      draft("databases-and-design/sql-basics", "databases-and-design", "SQL พื้นฐาน", "SQL Basics", 2, ["SQL", "Query"]),
      draft("databases-and-design/testing", "databases-and-design", "การทดสอบ", "Testing", 3, ["Test", "Assertion"]),
      draft("databases-and-design/software-architecture", "databases-and-design", "สถาปัตยกรรมซอฟต์แวร์", "Software Architecture", 4, ["Architecture", "Boundary"]),
    ],
  },
  {
    id: "ai-era-engineering",
    title: "AI-Era Engineering",
    englishTitle: "AI-Era Engineering",
    summary: "ใช้ AI coding tools อย่างมีวิจารณญาณ ออกแบบระบบ AI และตรวจงานที่ AI สร้าง",
    order: 7,
    lessons: [
      draft("ai-era-engineering/ai-coding-tools", "ai-era-engineering", "ใช้ AI coding tools", "AI Coding Tools", 1, ["AI Tool", "Context"]),
      draft("ai-era-engineering/evaluating-ai-code", "ai-era-engineering", "ตรวจโค้ดที่ AI สร้าง", "Evaluating AI Code", 2, ["Review", "Verification"]),
      draft("ai-era-engineering/ai-app-systems", "ai-era-engineering", "ระบบสำหรับแอป AI", "Systems for AI Apps", 3, ["Model", "Retrieval", "Evaluation"]),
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
```

- [ ] **Step 2: Run content tests**

Run:

```powershell
cmd.exe /c npm.cmd run test:content
```

Expected: PASS for `learning-path.test.ts`.

- [ ] **Step 3: Commit**

Run:

```powershell
git add lib/learning-path.ts tests/content/learning-path.test.ts
git commit -m "feat: add learning path metadata"
```

Expected: commit succeeds.

---

### Task 4: Configure MDX and Global MDX Components

**Files:**
- Modify: `next.config.ts`
- Create: `mdx-components.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: Configure Next.js MDX**

Replace `next.config.ts` with:

```ts
import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
};

const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: [
      "rehype-slug",
      [
        "rehype-pretty-code",
        {
          theme: "dark-plus",
          keepBackground: false,
        },
      ],
    ],
  },
});

export default withMDX(nextConfig);
```

- [ ] **Step 2: Create MDX component mappings**

Create `mdx-components.tsx`:

```tsx
import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

function Callout({ children }: { children: ReactNode }) {
  return <aside className="lesson-callout">{children}</aside>;
}

function Exercise({ children }: { children: ReactNode }) {
  return <section className="lesson-exercise">{children}</section>;
}

const components = {
  h1: (props: ComponentPropsWithoutRef<"h1">) => <h1 className="lesson-h1" {...props} />,
  h2: (props: ComponentPropsWithoutRef<"h2">) => <h2 className="lesson-h2" {...props} />,
  h3: (props: ComponentPropsWithoutRef<"h3">) => <h3 className="lesson-h3" {...props} />,
  p: (props: ComponentPropsWithoutRef<"p">) => <p className="lesson-p" {...props} />,
  ul: (props: ComponentPropsWithoutRef<"ul">) => <ul className="lesson-ul" {...props} />,
  ol: (props: ComponentPropsWithoutRef<"ol">) => <ol className="lesson-ol" {...props} />,
  li: (props: ComponentPropsWithoutRef<"li">) => <li className="lesson-li" {...props} />,
  a: (props: ComponentPropsWithoutRef<"a">) => <a className="lesson-link" {...props} />,
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote className="lesson-quote" {...props} />
  ),
  Callout,
  Exercise,
} satisfies MDXComponents;

export function useMDXComponents(overrides: MDXComponents): MDXComponents {
  return {
    ...components,
    ...overrides,
  };
}
```

- [ ] **Step 3: Replace global CSS**

Replace `app/globals.css` with:

```css
@import "tailwindcss";

:root {
  --vscode-bg: #1e1e1e;
  --vscode-panel: #252526;
  --vscode-panel-soft: #2d2d30;
  --vscode-border: #3c3c3c;
  --vscode-text: #d4d4d4;
  --vscode-muted: #858585;
  --vscode-blue: #569cd6;
  --vscode-green: #4ec9b0;
  --vscode-yellow: #dcdcaa;
  --vscode-orange: #ce9178;
  --vscode-purple: #c586c0;
  --background: var(--vscode-bg);
  --foreground: var(--vscode-text);
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

* {
  box-sizing: border-box;
}

html {
  background: var(--vscode-bg);
}

body {
  min-height: 100vh;
  background: var(--vscode-bg);
  color: var(--vscode-text);
  font-family: Arial, Helvetica, sans-serif;
}

button,
a {
  -webkit-tap-highlight-color: transparent;
}

.lesson-prose {
  color: var(--vscode-text);
  line-height: 1.8;
}

.lesson-h1 {
  margin: 0 0 1rem;
  color: #ffffff;
  font-size: clamp(2rem, 3vw, 3.25rem);
  font-weight: 700;
  line-height: 1.15;
}

.lesson-h2 {
  margin: 2.25rem 0 0.75rem;
  color: #ffffff;
  font-size: 1.5rem;
  font-weight: 650;
}

.lesson-h3 {
  margin: 1.75rem 0 0.5rem;
  color: var(--vscode-yellow);
  font-size: 1.1rem;
  font-weight: 650;
}

.lesson-p,
.lesson-li {
  color: var(--vscode-text);
  font-size: 1rem;
}

.lesson-p {
  margin: 0.85rem 0;
}

.lesson-ul,
.lesson-ol {
  margin: 0.85rem 0 1rem 1.25rem;
  padding: 0;
}

.lesson-li {
  margin: 0.4rem 0;
  padding-left: 0.25rem;
}

.lesson-link {
  color: var(--vscode-blue);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.lesson-quote,
.lesson-callout,
.lesson-exercise {
  margin: 1.25rem 0;
  border-left: 2px solid var(--vscode-green);
  background: #1b1b1b;
  padding: 1rem;
}

.lesson-exercise {
  border-left-color: var(--vscode-orange);
}

[data-rehype-pretty-code-figure] {
  margin: 1.25rem 0;
}

[data-rehype-pretty-code-figure] pre {
  overflow-x: auto;
  border: 1px solid var(--vscode-border);
  background: #1b1b1b;
  padding: 1rem;
}

[data-rehype-pretty-code-figure] code {
  display: grid;
  min-width: 100%;
  font-family: var(--font-geist-mono), Consolas, monospace;
  font-size: 0.9rem;
  line-height: 1.7;
}
```

- [ ] **Step 4: Run lint**

Run:

```powershell
cmd.exe /c npm.cmd run lint
```

Expected: PASS.

- [ ] **Step 5: Commit**

Run:

```powershell
git add next.config.ts mdx-components.tsx app/globals.css
git commit -m "feat: configure mdx rendering"
```

Expected: commit succeeds.

---

### Task 5: Write Failing Ready Lesson File Tests

**Files:**
- Create: `tests/content/lesson-files.test.ts`

- [ ] **Step 1: Add file existence tests**

Create `tests/content/lesson-files.test.ts`:

```ts
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { getReadyLessons } from "../../lib/learning-path";

describe("ready lesson files", () => {
  it("has one MDX file for each ready lesson", () => {
    for (const lesson of getReadyLessons()) {
      const absolutePath = join(process.cwd(), lesson.contentPath);
      assert.equal(existsSync(absolutePath), true, `${lesson.slug} is missing ${lesson.contentPath}`);
    }
  });
});
```

- [ ] **Step 2: Run the test and confirm it fails**

Run:

```powershell
cmd.exe /c npm.cmd run test:content
```

Expected: FAIL because the six MDX files do not exist yet.

- [ ] **Step 3: Keep the failing test uncommitted**

Expected: the failing test stays in the working tree and is committed with the MDX files in Task 6.

---

### Task 6: Add Stage 1 MDX Lessons

**Files:**
- Create: `content/lessons/computing-mindset/what-is-a-computer.mdx`
- Create: `content/lessons/computing-mindset/data-and-bits.mdx`
- Create: `content/lessons/computing-mindset/what-is-a-program.mdx`
- Create: `content/lessons/computing-mindset/algorithmic-thinking.mdx`
- Create: `content/lessons/computing-mindset/errors-and-debugging.mdx`
- Create: `content/lessons/computing-mindset/ai-as-tutor.mdx`

- [ ] **Step 1: Create `what-is-a-computer.mdx`**

```mdx
# คอมพิวเตอร์คืออะไร (Computer)

## Concept

คอมพิวเตอร์ (Computer) คือเครื่องที่รับข้อมูลเข้า (Input) นำข้อมูลไปประมวลผล (Process) เก็บบางอย่างไว้ในหน่วยความจำ (Memory) แล้วส่งผลลัพธ์ออกมา (Output)

วิธีคิดที่สำคัญคือคอมพิวเตอร์ไม่ได้ "เข้าใจ" เหมือนมนุษย์ แต่มันทำตามขั้นตอนที่ถูกกำหนดไว้อย่างแม่นยำ ถ้า input ชัด ขั้นตอนชัด output ก็ตรวจสอบได้ง่ายขึ้น

## Example

ลองนึกถึงเครื่องคิดเลข:

1. Input: ผู้ใช้กด `2 + 3`
2. Process: เครื่องทำการบวก
3. Memory: เครื่องจำตัวเลขระหว่างคำนวณ
4. Output: เครื่องแสดง `5`

```txt
Input -> Process -> Output
2 + 3 -> add numbers -> 5
```

## AI Check

ลองถาม AI ว่า:

> อธิบาย input, process, output และ memory ด้วยตัวอย่างเครื่องคิดเลข โดยห้ามใช้ศัพท์ยาก และถามคำถามกลับมา 3 ข้อเพื่อตรวจว่าฉันเข้าใจจริงไหม

หลังได้คำตอบ ให้ตรวจว่า AI แยก input, process, output และ memory ชัดเจนหรือปนกัน

## Exercise

เลือกของใช้หนึ่งอย่าง เช่น ตู้ ATM, แอปแชต หรือไมโครเวฟ แล้วเขียนออกมาเป็น 4 ช่อง:

- Input คืออะไร
- Process คืออะไร
- Memory เก็บอะไร
- Output คืออะไร
```

- [ ] **Step 2: Create `data-and-bits.mdx`**

```mdx
# ข้อมูลคืออะไร (Data)

## Concept

ข้อมูล (Data) คือสิ่งที่คอมพิวเตอร์ใช้แทนความจริงบางอย่าง เช่น ตัวเลข ตัวอักษร รูปภาพ เสียง หรือสถานะเปิดปิด

ระดับเล็กที่สุดที่เราควรรู้จักคือบิต (Bit) ซึ่งมีค่าได้สองแบบ เช่น `0` หรือ `1` เมื่อรวมหลายบิตเข้าด้วยกัน คอมพิวเตอร์จึงแทนสิ่งที่ซับซ้อนขึ้นได้

## Example

ตัวอักษร `A` บนหน้าจอไม่ได้ถูกเก็บเป็นตัว A แบบที่ตามนุษย์เห็น แต่ถูกเก็บเป็นรหัสตัวเลขตาม encoding บางแบบ

```txt
Character: A
Code point: 65
Binary idea: 01000001
```

Encoding คือข้อตกลงว่า pattern ของบิตควรถูกตีความเป็นอะไร ถ้าไม่มีข้อตกลงนี้ ข้อมูลชุดเดียวกันอาจแปลคนละความหมาย

## AI Check

ลองถาม AI ว่า:

> ยกตัวอย่างข้อมูล 5 แบบในชีวิตประจำวัน แล้วอธิบายว่าคอมพิวเตอร์อาจแทนข้อมูลเหล่านั้นด้วยตัวเลขหรือบิตได้อย่างไร

ตรวจคำตอบโดยถามต่อว่า "encoding มีบทบาทตรงไหนในตัวอย่างนี้"

## Exercise

เขียนตัวอย่างข้อมูล 3 อย่างจากชีวิตจริง แล้วตอบว่าแต่ละอย่างน่าจะต้องใช้ encoding แบบใด เช่น text encoding, image format หรือ audio format
```

- [ ] **Step 3: Create `what-is-a-program.mdx`**

```mdx
# โปรแกรมคืออะไร (Program)

## Concept

โปรแกรม (Program) คือชุดคำสั่ง (Instruction) ที่บอกคอมพิวเตอร์ให้ทำงานตามลำดับ การทำงานตามคำสั่งเหล่านี้เรียกว่า execution

โปรแกรมที่ดีไม่ได้แค่ "มีคำสั่ง" แต่ต้องมีลำดับที่ถูกต้อง เพราะคอมพิวเตอร์ทำตามสิ่งที่เราเขียน ไม่ใช่สิ่งที่เราตั้งใจไว้ในใจ

## Example

ตัวอย่างขั้นตอนการทำน้ำชา:

```txt
1. Fill kettle with water
2. Boil water
3. Put tea in cup
4. Pour hot water
5. Wait
6. Drink
```

ถ้าสลับข้อ 6 มาไว้ก่อนข้อ 2 ขั้นตอนจะไม่สมเหตุสมผล โปรแกรมก็มีปัญหาแบบเดียวกันเมื่อลำดับคำสั่งผิด

## AI Check

ลองถาม AI ว่า:

> เปลี่ยนขั้นตอนการทำน้ำชาให้เป็นแนวคิดของ program, instruction, execution และ state โดยอธิบายแบบคนไม่เคยเขียนโค้ด

ตรวจว่า AI อธิบาย state เป็น "สถานะปัจจุบัน" ได้ชัดหรือไม่ เช่น น้ำยังไม่ร้อน น้ำอยู่ในแก้วแล้ว

## Exercise

เลือกกิจวัตรหนึ่งอย่าง แล้วเขียนเป็นคำสั่ง 6-8 ขั้นตอน จากนั้นลองสลับคำสั่งหนึ่งบรรทัดให้ผิด แล้วอธิบายว่า output จะเสียอย่างไร
```

- [ ] **Step 4: Create `algorithmic-thinking.mdx`**

```mdx
# คิดแบบอัลกอริทึม (Algorithmic Thinking)

## Concept

อัลกอริทึม (Algorithm) คือขั้นตอนที่ชัดเจนสำหรับแก้ปัญหา โดยมี input และ output ที่ตรวจสอบได้

การคิดแบบอัลกอริทึมไม่ใช่การคิดให้เหมือนเครื่องจักรทั้งหมด แต่คือการทำให้ความคิดคลุมเครือกลายเป็นขั้นตอนที่คนอื่นหรือคอมพิวเตอร์ทำตามได้

## Example

ปัญหา: หาเลขที่มากที่สุดในรายการ

```js
const numbers = [4, 9, 2];
let largest = numbers[0];

for (const number of numbers) {
  if (number > largest) {
    largest = number;
  }
}

console.log(largest);
```

แนวคิดคือจำคำตอบที่ดีที่สุดตอนนี้ไว้ แล้วไล่ดูข้อมูลทีละตัว ถ้าเจอตัวที่ดีกว่า ก็อัปเดตคำตอบ

## AI Check

ลองถาม AI ว่า:

> อธิบาย algorithm หาเลขมากที่สุดโดยไม่ใช้โค้ดก่อน แล้วค่อยแปลงเป็น JavaScript พร้อมชี้ว่า input และ output คืออะไร

ตรวจว่า AI ไม่ข้ามจากโจทย์ไปโค้ดทันที ต้องมีขั้นตอนความคิดก่อน

## Exercise

เขียนขั้นตอนหา "คำที่ยาวที่สุด" จากรายการคำ 5 คำ โดยยังไม่ต้องเขียนโค้ด จากนั้นระบุ input และ output ให้ชัด
```

- [ ] **Step 5: Create `errors-and-debugging.mdx`**

```mdx
# ข้อผิดพลาดและการ debug (Errors and Debugging)

## Concept

ข้อผิดพลาด (Error) ไม่ใช่สัญญาณว่าเราแย่ แต่มันคือข้อมูลย้อนกลับว่าระบบไม่ได้ทำงานตามที่คาดไว้

การ debug คือการไล่หาสาเหตุจริง (Root Cause) ของปัญหา ไม่ใช่แค่เปลี่ยนโค้ดมั่ว ๆ จน error หาย เพราะ error หายไม่ได้แปลว่าระบบถูกต้องเสมอไป

## Example

```js
const total = "2" + 3;

console.log(total);
```

ผลลัพธ์คือ `"23"` ไม่ใช่ `5` เพราะ `"2"` เป็นข้อความ ไม่ใช่ตัวเลข ปัญหาไม่ได้อยู่ที่เครื่องบวกผิด แต่อยู่ที่ชนิดข้อมูลของ input

## AI Check

ลองถาม AI ว่า:

> โค้ดนี้ได้ผลลัพธ์ "23" แทน 5 ช่วยตั้งสมมติฐาน root cause 3 แบบ แล้วบอกวิธีตรวจแต่ละแบบโดยไม่รีบแก้โค้ด

ตรวจว่า AI แยก hypothesis กับ fix ออกจากกันชัดเจน

## Exercise

อธิบาย bug นี้ด้วย 3 ประโยค:

1. ฉันคาดหวังอะไร
2. สิ่งที่เกิดขึ้นจริงคืออะไร
3. หลักฐานใดบอกว่าสาเหตุอาจอยู่ที่ input type
```

- [ ] **Step 6: Create `ai-as-tutor.mdx`**

```mdx
# ใช้ AI เป็นติวเตอร์โดยไม่หลงทาง (AI as Tutor)

## Concept

AI เป็นติวเตอร์ที่ดีได้เมื่อเราใช้มันเพื่ออธิบาย ตั้งคำถาม และช่วยตรวจความเข้าใจ แต่ AI ไม่ควรแทนการคิดทั้งหมด

ทักษะสำคัญคือ verification: ตรวจว่าคำตอบสมเหตุสมผลไหม สอดคล้องกับหลักฐานไหม และเราสามารถอธิบายซ้ำด้วยคำของตัวเองได้หรือเปล่า

## Example

Prompt ที่อ่อน:

```txt
สรุป computer science ให้หน่อย
```

Prompt ที่ดีกว่า:

```txt
อธิบาย input, process, output สำหรับคนเริ่มจากศูนย์
หลังอธิบายแล้ว ให้ถามคำถามตรวจความเข้าใจ 3 ข้อ
ถ้าฉันตอบผิด ให้ใบ้แทนการเฉลยทันที
```

prompt ที่ดีบอกบทบาท ขอบเขต และวิธีตรวจความเข้าใจ

## AI Check

ลองถาม AI ว่า:

> ช่วยเป็นติวเตอร์เรื่อง bit และ encoding โดยถามฉันทีละคำถาม ห้ามเฉลยทันที และหลังฉันตอบให้บอกว่าคำตอบฉันขาดอะไร

ตรวจว่า AI ทำตามข้อจำกัด "ทีละคำถาม" จริงหรือไม่ ถ้าไม่ ให้แก้ prompt ให้ชัดขึ้น

## Exercise

เขียน prompt ของตัวเองสำหรับทบทวนบทเรียนก่อนหน้า 1 บท โดยต้องมี 3 ส่วน:

- บอกหัวข้อที่ต้องการเรียน
- บอกระดับของผู้เรียน
- บอกวิธีที่ AI ควรตรวจความเข้าใจ
```

- [ ] **Step 7: Run content tests**

Run:

```powershell
cmd.exe /c npm.cmd run test:content
```

Expected: PASS for both content test files.

- [ ] **Step 8: Commit**

Run:

```powershell
git add content/lessons/computing-mindset tests/content/lesson-files.test.ts
git commit -m "feat: add computing mindset lessons"
```

Expected: commit succeeds.

---

### Task 7: Add MDX Lesson Loader

**Files:**
- Create: `lib/lesson-content.ts`

- [ ] **Step 1: Create the static import map**

Create `lib/lesson-content.ts`:

```ts
import type { ComponentType } from "react";
import type { ReadyLesson } from "./learning-path";

type MdxModule = {
  default: ComponentType;
};

const lessonContentLoaders = {
  "computing-mindset/what-is-a-computer": () =>
    import("@/content/lessons/computing-mindset/what-is-a-computer.mdx") as Promise<MdxModule>,
  "computing-mindset/data-and-bits": () =>
    import("@/content/lessons/computing-mindset/data-and-bits.mdx") as Promise<MdxModule>,
  "computing-mindset/what-is-a-program": () =>
    import("@/content/lessons/computing-mindset/what-is-a-program.mdx") as Promise<MdxModule>,
  "computing-mindset/algorithmic-thinking": () =>
    import("@/content/lessons/computing-mindset/algorithmic-thinking.mdx") as Promise<MdxModule>,
  "computing-mindset/errors-and-debugging": () =>
    import("@/content/lessons/computing-mindset/errors-and-debugging.mdx") as Promise<MdxModule>,
  "computing-mindset/ai-as-tutor": () =>
    import("@/content/lessons/computing-mindset/ai-as-tutor.mdx") as Promise<MdxModule>,
} satisfies Record<ReadyLesson["slug"], () => Promise<MdxModule>>;

export async function loadLessonContent(slug: ReadyLesson["slug"]): Promise<ComponentType> {
  const module = await lessonContentLoaders[slug]();
  return module.default;
}
```

- [ ] **Step 2: Run lint**

Run:

```powershell
cmd.exe /c npm.cmd run lint
```

Expected: PASS.

- [ ] **Step 3: Commit**

Run:

```powershell
git add lib/lesson-content.ts
git commit -m "feat: add lesson content loader"
```

Expected: commit succeeds.

---

### Task 8: Build the IDE Reader Components

**Files:**
- Create: `components/learning-path/learning-path-sidebar.tsx`
- Create: `components/learning-path/lesson-outline.tsx`
- Create: `components/learning-path/lesson-navigation.tsx`
- Create: `components/learning-path/workspace-shell.tsx`

- [ ] **Step 1: Create sidebar component**

Create `components/learning-path/learning-path-sidebar.tsx`:

```tsx
import Link from "next/link";
import { learningPath } from "@/lib/learning-path";

type LearningPathSidebarProps = {
  currentSlug?: string;
};

export function LearningPathSidebar({ currentSlug }: LearningPathSidebarProps) {
  return (
    <nav aria-label="Learning Path" className="text-sm">
      <div className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-[var(--vscode-muted)]">
        Learning Path
      </div>
      <div className="space-y-2">
        {learningPath.map((stage) => (
          <details key={stage.id} open={stage.lessons.some((lesson) => lesson.slug === currentSlug) || stage.order === 1}>
            <summary className="cursor-pointer select-none py-1 font-mono text-xs text-[var(--vscode-blue)]">
              {String(stage.order).padStart(2, "0")} {stage.title}
            </summary>
            <ol className="mt-1 space-y-1 border-l border-[var(--vscode-border)] pl-3">
              {stage.lessons.map((lesson) => {
                const isCurrent = lesson.slug === currentSlug;
                const label = `${lesson.title} (${lesson.englishTitle})`;

                if (lesson.status === "draft") {
                  return (
                    <li key={lesson.slug}>
                      <span className="flex items-center justify-between gap-2 py-1 text-[var(--vscode-muted)]">
                        <span>{label}</span>
                        <span className="font-mono text-[0.65rem] uppercase text-[var(--vscode-orange)]">Draft</span>
                      </span>
                    </li>
                  );
                }

                return (
                  <li key={lesson.slug}>
                    <Link
                      className={[
                        "block py-1 transition-colors",
                        isCurrent
                          ? "text-white"
                          : "text-[var(--vscode-text)] hover:text-[var(--vscode-green)]",
                      ].join(" ")}
                      href={`/learn/${lesson.slug}`}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ol>
          </details>
        ))}
      </div>
    </nav>
  );
}
```

- [ ] **Step 2: Create outline component**

Create `components/learning-path/lesson-outline.tsx`:

```tsx
import type { LessonOutlineItem } from "@/lib/learning-path";

type LessonOutlineProps = {
  items: LessonOutlineItem[];
};

export function LessonOutline({ items }: LessonOutlineProps) {
  return (
    <nav aria-label="On this page" className="text-sm">
      <div className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-[var(--vscode-muted)]">
        On This Page
      </div>
      <ol className="space-y-2">
        {items.map((item) => (
          <li key={item.id}>
            <a className="text-[var(--vscode-text)] hover:text-[var(--vscode-green)]" href={`#${item.id}`}>
              {item.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
```

- [ ] **Step 3: Create lesson navigation component**

Create `components/learning-path/lesson-navigation.tsx`:

```tsx
import Link from "next/link";
import type { ReadyLesson } from "@/lib/learning-path";

type LessonNavigationProps = {
  previous: ReadyLesson | null;
  next: ReadyLesson | null;
};

export function LessonNavigation({ previous, next }: LessonNavigationProps) {
  return (
    <nav className="mt-12 grid gap-3 border-t border-[var(--vscode-border)] pt-6 sm:grid-cols-2" aria-label="Lesson navigation">
      <div>
        {previous ? (
          <Link className="block text-[var(--vscode-blue)] hover:text-[var(--vscode-green)]" href={`/learn/${previous.slug}`}>
            <span className="block font-mono text-xs text-[var(--vscode-muted)]">Previous</span>
            {previous.title}
          </Link>
        ) : (
          <span className="block font-mono text-xs text-[var(--vscode-muted)]">First lesson</span>
        )}
      </div>
      <div className="sm:text-right">
        {next ? (
          <Link className="block text-[var(--vscode-blue)] hover:text-[var(--vscode-green)]" href={`/learn/${next.slug}`}>
            <span className="block font-mono text-xs text-[var(--vscode-muted)]">Next</span>
            {next.title}
          </Link>
        ) : (
          <span className="block font-mono text-xs text-[var(--vscode-muted)]">End of ready lessons</span>
        )}
      </div>
    </nav>
  );
}
```

- [ ] **Step 4: Create workspace shell**

Create `components/learning-path/workspace-shell.tsx`:

```tsx
import Link from "next/link";
import type { ReactNode } from "react";
import type { LessonOutlineItem } from "@/lib/learning-path";
import { LearningPathSidebar } from "./learning-path-sidebar";
import { LessonOutline } from "./lesson-outline";

type WorkspaceShellProps = {
  children: ReactNode;
  currentSlug?: string;
  outline: LessonOutlineItem[];
};

export function WorkspaceShell({ children, currentSlug, outline }: WorkspaceShellProps) {
  return (
    <div className="min-h-screen bg-[var(--vscode-bg)] text-[var(--vscode-text)]">
      <header className="border-b border-[var(--vscode-border)] bg-[var(--vscode-panel)]">
        <div className="flex min-h-12 items-center justify-between gap-4 px-4">
          <Link href="/" className="font-mono text-sm text-[var(--vscode-green)]">
            CS Core
          </Link>
          <span className="hidden font-mono text-xs text-[var(--vscode-muted)] sm:inline">
            Computer Science Learning Path for the AI era
          </span>
        </div>
      </header>

      <details className="border-b border-[var(--vscode-border)] bg-[var(--vscode-panel)] px-4 py-3 lg:hidden">
        <summary className="cursor-pointer font-mono text-xs uppercase tracking-[0.18em] text-[var(--vscode-yellow)]">
          Explorer
        </summary>
        <div className="mt-4">
          <LearningPathSidebar currentSlug={currentSlug} />
        </div>
      </details>

      <div className="grid min-h-[calc(100vh-3rem)] lg:grid-cols-[300px_minmax(0,1fr)_240px]">
        <aside className="hidden border-r border-[var(--vscode-border)] bg-[var(--vscode-panel)] p-4 lg:block">
          <LearningPathSidebar currentSlug={currentSlug} />
        </aside>
        <main className="min-w-0 px-4 py-8 sm:px-8 lg:px-10">{children}</main>
        <aside className="hidden border-l border-[var(--vscode-border)] bg-[#1b1b1b] p-4 xl:block">
          <LessonOutline items={outline} />
        </aside>
      </div>
    </div>
  );
}
```

- [ ] **Step 5: Run lint**

Run:

```powershell
cmd.exe /c npm.cmd run lint
```

Expected: PASS.

- [ ] **Step 6: Commit**

Run:

```powershell
git add components/learning-path
git commit -m "feat: add learning workspace components"
```

Expected: commit succeeds.

---

### Task 9: Replace the Home Workspace

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Update root layout metadata**

Replace `app/layout.tsx` with:

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CS Core",
  description: "Computer science fundamentals for AI-era software builders.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 2: Replace the Create Next App home page**

Replace `app/page.tsx` with:

```tsx
import Link from "next/link";
import { WorkspaceShell } from "@/components/learning-path/workspace-shell";
import { getFirstReadyLesson, learningPath } from "@/lib/learning-path";

const homeOutline = [
  { id: "start", title: "Start" },
  { id: "stages", title: "Stages" },
  { id: "v1-scope", title: "V1 Scope" },
];

export default function Home() {
  const firstLesson = getFirstReadyLesson();

  return (
    <WorkspaceShell outline={homeOutline}>
      <section className="mx-auto max-w-4xl">
        <p className="mb-3 font-mono text-sm text-[var(--vscode-green)]">welcome.md</p>
        <h1 id="start" className="lesson-h1">
          CS Core
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-[var(--vscode-text)]">
          เริ่มเรียน computer science จากศูนย์แบบเป็นลำดับ เพื่อสร้างพื้นฐานที่พอจะใช้ AI ช่วยเขียนซอฟต์แวร์ได้อย่างมีวิจารณญาณ
        </p>

        <div className="mt-8 border border-[var(--vscode-border)] bg-[#1b1b1b] p-5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--vscode-muted)]">Recommended first lesson</p>
          <Link className="mt-2 inline-block text-xl font-semibold text-[var(--vscode-blue)] hover:text-[var(--vscode-green)]" href={`/learn/${firstLesson.slug}`}>
            {firstLesson.title} ({firstLesson.englishTitle})
          </Link>
          <p className="mt-2 text-[var(--vscode-text)]">{firstLesson.summary}</p>
        </div>

        <h2 id="stages" className="lesson-h2">
          Learning Path
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {learningPath.map((stage) => (
            <section key={stage.id} className="border border-[var(--vscode-border)] bg-[var(--vscode-panel)] p-4">
              <p className="font-mono text-xs text-[var(--vscode-muted)]">Stage {stage.order}</p>
              <h3 className="mt-1 text-lg font-semibold text-white">{stage.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--vscode-text)]">{stage.summary}</p>
              <p className="mt-3 font-mono text-xs text-[var(--vscode-yellow)]">{stage.lessons.length} lessons</p>
            </section>
          ))}
        </div>

        <h2 id="v1-scope" className="lesson-h2">
          V1 Scope
        </h2>
        <p className="lesson-p">
          Stage 1 เปิดให้อ่านเต็ม ส่วน Stage 2-7 แสดงเป็น Draft Lessons เพื่อให้เห็นเส้นทางต่อโดยไม่สับสนว่าเนื้อหาพร้อมแล้ว
        </p>
      </section>
    </WorkspaceShell>
  );
}
```

- [ ] **Step 3: Run lint**

Run:

```powershell
cmd.exe /c npm.cmd run lint
```

Expected: PASS.

- [ ] **Step 4: Commit**

Run:

```powershell
git add app/page.tsx app/layout.tsx
git commit -m "feat: add learning workspace home"
```

Expected: commit succeeds.

---

### Task 10: Add Ready Lesson Routes and Not Found Page

**Files:**
- Create: `app/learn/[...slug]/page.tsx`
- Create: `app/not-found.tsx`

- [ ] **Step 1: Create dynamic lesson route**

Create `app/learn/[...slug]/page.tsx`:

```tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonNavigation } from "@/components/learning-path/lesson-navigation";
import { WorkspaceShell } from "@/components/learning-path/workspace-shell";
import { loadLessonContent } from "@/lib/lesson-content";
import {
  getAdjacentReadyLessons,
  getLessonBySlug,
  getReadyLessons,
  type ReadyLesson,
} from "@/lib/learning-path";

type LessonPageProps = {
  params: Promise<{
    slug: string[];
  }>;
};

function getReadyLessonFromSegments(segments: string[]): ReadyLesson | null {
  const slug = segments.join("/");
  const lesson = getLessonBySlug(slug);
  return lesson?.status === "ready" ? lesson : null;
}

export function generateStaticParams() {
  return getReadyLessons().map((lesson) => ({
    slug: lesson.slug.split("/"),
  }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getReadyLessonFromSegments(slug);

  if (!lesson) {
    return {
      title: "Lesson not found - CS Core",
    };
  }

  return {
    title: `${lesson.title} - CS Core`,
    description: lesson.summary,
  };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { slug } = await params;
  const lesson = getReadyLessonFromSegments(slug);

  if (!lesson) {
    notFound();
  }

  const Content = await loadLessonContent(lesson.slug);
  const adjacent = getAdjacentReadyLessons(lesson.slug);

  return (
    <WorkspaceShell currentSlug={lesson.slug} outline={lesson.outline}>
      <article className="lesson-prose mx-auto max-w-3xl">
        <p className="mb-3 font-mono text-sm text-[var(--vscode-muted)]">{lesson.contentPath}</p>
        <Content />
        <LessonNavigation previous={adjacent.previous} next={adjacent.next} />
      </article>
    </WorkspaceShell>
  );
}
```

- [ ] **Step 2: Create not found page**

Create `app/not-found.tsx`:

```tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--vscode-bg)] px-6 text-[var(--vscode-text)]">
      <section className="max-w-md border border-[var(--vscode-border)] bg-[var(--vscode-panel)] p-6">
        <p className="font-mono text-sm text-[var(--vscode-orange)]">404</p>
        <h1 className="mt-2 text-2xl font-semibold text-white">Lesson not found</h1>
        <p className="mt-3 leading-7">
          บทเรียนนี้ยังไม่พร้อมใน v1 หรือไม่มีอยู่ใน Learning Path
        </p>
        <Link className="mt-5 inline-block text-[var(--vscode-blue)] hover:text-[var(--vscode-green)]" href="/">
          กลับไปหน้า Learning Path
        </Link>
      </section>
    </main>
  );
}
```

- [ ] **Step 3: Run build**

Run:

```powershell
cmd.exe /c npm.cmd run build
```

Expected: PASS and Next.js statically generates the six ready lesson routes.

- [ ] **Step 4: Commit**

Run:

```powershell
git add app/learn app/not-found.tsx
git commit -m "feat: add lesson routes"
```

Expected: commit succeeds.

---

### Task 11: Final Verification and Browser Smoke Test

**Files:**
- No planned file edits unless verification exposes a defect.

- [ ] **Step 1: Run content tests**

Run:

```powershell
cmd.exe /c npm.cmd run test:content
```

Expected: PASS.

- [ ] **Step 2: Run lint**

Run:

```powershell
cmd.exe /c npm.cmd run lint
```

Expected: PASS.

- [ ] **Step 3: Run build**

Run:

```powershell
cmd.exe /c npm.cmd run build
```

Expected: PASS.

- [ ] **Step 4: Start dev server**

Run:

```powershell
Start-Process -WindowStyle Hidden -FilePath cmd.exe -ArgumentList '/c','npm.cmd run dev -- --hostname 127.0.0.1 --port 3000 > dev-server.log 2>&1'
```

Expected: `http://localhost:3000` serves the app.

- [ ] **Step 5: Browser smoke checks**

Use the Browser plugin to open:

```text
http://localhost:3000
http://localhost:3000/learn/computing-mindset/what-is-a-computer
```

Verify:

- Home shows CS Core, seven Stages, and the first lesson link.
- Lesson route shows sidebar, MDX content, right outline on wide viewport, and previous/next area.
- Draft Lessons are visible in the sidebar with a `Draft` label and are not links.
- Code blocks render with Shiki/VS Code Dark Plus styling.
- Mobile viewport shows a single-column reader with collapsible explorer.

- [ ] **Step 6: Commit verification fixes if needed**

If any defect is found, fix the smallest affected file, rerun the failing verification command, then commit:

```powershell
git add app components content lib tests package.json package-lock.json next.config.ts mdx-components.tsx
git commit -m "fix: polish learning path verification"
```

Expected: no commit is needed if all checks pass without edits.
