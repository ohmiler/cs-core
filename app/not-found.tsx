import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--vscode-bg)] px-6 text-[var(--vscode-text)]">
      <section className="max-w-md border border-[var(--vscode-border)] bg-[var(--vscode-panel)] p-6">
        <p className="font-mono text-sm text-[var(--vscode-orange)]">404</p>
        <h1 className="mt-2 text-2xl font-semibold text-white">Lesson not found</h1>
        <p className="mt-3 leading-7">บทเรียนนี้ยังไม่พร้อมใน v1 หรือไม่มีอยู่ใน Learning Path</p>
        <Link className="mt-5 inline-block text-[var(--vscode-blue)] hover:text-[var(--vscode-green)]" href="/">
          กลับไปหน้า Learning Path
        </Link>
      </section>
    </main>
  );
}
