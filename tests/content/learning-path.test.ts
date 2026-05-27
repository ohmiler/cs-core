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
