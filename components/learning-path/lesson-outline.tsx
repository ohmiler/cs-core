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
