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
          เริ่มเรียน computer science จากศูนย์แบบเป็นลำดับ
          เพื่อสร้างพื้นฐานที่พอจะใช้ AI ช่วยเขียนซอฟต์แวร์ได้อย่างมีวิจารณญาณ
        </p>

        <div className="mt-8 border border-[var(--vscode-border)] bg-[#1b1b1b] p-5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--vscode-muted)]">
            Recommended first lesson
          </p>
          <Link
            className="mt-2 inline-block text-xl font-semibold text-[var(--vscode-blue)] hover:text-[var(--vscode-green)]"
            href={`/learn/${firstLesson.slug}`}
          >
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
          Stage 1 เปิดให้อ่านเต็ม ส่วน Stage 2-7 แสดงเป็น Draft Lessons
          เพื่อให้เห็นเส้นทางต่อโดยไม่สับสนว่าเนื้อหาพร้อมแล้ว
        </p>
      </section>
    </WorkspaceShell>
  );
}
