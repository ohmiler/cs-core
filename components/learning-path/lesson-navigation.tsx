import Link from "next/link";
import type { ReadyLesson } from "@/lib/learning-path";

type LessonNavigationProps = {
  previous: ReadyLesson | null;
  next: ReadyLesson | null;
};

export function LessonNavigation({ previous, next }: LessonNavigationProps) {
  return (
    <nav
      aria-label="Lesson navigation"
      className="mt-12 grid gap-3 border-t border-[var(--vscode-border)] pt-6 sm:grid-cols-2"
    >
      <div>
        {previous ? (
          <Link
            className="block text-[var(--vscode-blue)] hover:text-[var(--vscode-green)]"
            href={`/learn/${previous.slug}`}
          >
            <span className="block font-mono text-xs text-[var(--vscode-muted)]">Previous</span>
            {previous.title}
          </Link>
        ) : (
          <span className="block font-mono text-xs text-[var(--vscode-muted)]">First lesson</span>
        )}
      </div>
      <div className="sm:text-right">
        {next ? (
          <Link
            className="block text-[var(--vscode-blue)] hover:text-[var(--vscode-green)]"
            href={`/learn/${next.slug}`}
          >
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
