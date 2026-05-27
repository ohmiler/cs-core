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
