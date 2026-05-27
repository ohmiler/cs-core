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
