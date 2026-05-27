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
