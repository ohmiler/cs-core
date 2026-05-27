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
          <details
            key={stage.id}
            open={stage.lessons.some((lesson) => lesson.slug === currentSlug) || stage.order === 1}
          >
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
                      <span className="flex items-start justify-between gap-2 py-1 text-[var(--vscode-muted)]">
                        <span className="min-w-0 break-words">{label}</span>
                        <span className="shrink-0 font-mono text-[0.65rem] uppercase text-[var(--vscode-orange)]">
                          Draft
                        </span>
                      </span>
                    </li>
                  );
                }

                return (
                  <li key={lesson.slug}>
                    <Link
                      className={[
                        "block break-words py-1 transition-colors",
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
