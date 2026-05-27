# CS Core Learning Path Design

## Summary

CS Core is a document website for computer science fundamentals in the AI era. It serves Learners who start from no prior programming or CS background and guides them toward becoming AI-Era Software Builders: people who can use AI-assisted tools while still understanding enough fundamentals to evaluate, debug, and design software.

The v1 product is a VS Code Dark Plus-inspired learning workspace, not a marketing landing page. It prioritizes a clear Learning Path, readable MDX lessons, Shiki-highlighted Code Examples, and a calm IDE-like reading experience.

## Goals

- Teach from zero background with Thai explanations and English Technical Term Pairs.
- Present a single ordered Learning Path from foundations to advanced AI-era engineering.
- Make Stage 1 fully learnable in v1, with later Stages visible as Draft Lessons.
- Use Next.js App Router, MDX, Shiki, Tailwind CSS, and VS Code Dark Plus visual language.
- Keep v1 focused on content, navigation, and reading quality.

## Non-Goals

- User accounts, login, database, or cloud sync.
- Progress tracking or localStorage completion state.
- Full-text search.
- Runnable in-browser playgrounds or sandboxed execution.
- Analytics, CMS workflows, or content editing UI.
- A marketing landing page.

## Product Shape

The first screen is a learning workspace. It shows the Learning Path explorer, a welcome/editor state, the first recommended lesson, and a compact overview of all seven Stages. The product should feel like opening a code editor with a curated project already loaded.

Lesson pages use the IDE Reader layout:

- Left pane: Learning Path explorer with Stages and Lessons.
- Center pane: MDX lesson content.
- Right pane: page outline for headings within the current lesson.

Desktop and tablet use the full three-pane layout. Mobile uses a single-column reader with collapsible Learning Path and outline controls.

## Learning Path

The Learning Path has seven Stages:

1. Computing Mindset
2. Programming Foundations
3. Data & Algorithms
4. Computer Systems
5. Web & Networks
6. Databases & Software Design
7. AI-Era Engineering

Stage 1 is fully implemented in v1 with six ready lessons:

1. คอมพิวเตอร์คืออะไร (Computer, Input, Process, Output)
2. ข้อมูลคืออะไร (Data, Bits, Encoding)
3. โปรแกรมคืออะไร (Program, Instruction, Execution)
4. คิดแบบอัลกอริทึม (Algorithmic Thinking)
5. ข้อผิดพลาดและการ debug (Errors, Debugging)
6. ใช้ AI เป็นติวเตอร์โดยไม่หลงทาง (AI as Tutor, Verification)

Stages 2-7 appear as ordered Draft Lessons so the Learner can see where the path leads, but those entries do not pretend to be complete lessons.

## Lesson Structure

Every ready Lesson must provide a Lesson Outcome with four sections:

1. Concept explanation for a Learner starting from zero.
2. Tangible example, diagram-like explanation, or static Code Example.
3. AI-assisted study prompt or checklist that helps the Learner test understanding.
4. Short exercise that proves the concept was understood.

Code Examples are static in v1. They use Shiki for syntax highlighting and are not runnable playgrounds.

The First Programming Language for examples is JavaScript, with TypeScript introduced later after the Learner has enough programming context.

## Content Model

Use a curated TypeScript metadata layer to control the Learning Path. This keeps ordering, Draft Lessons, navigation, and future search inputs explicit.

Each Stage should include:

- `id`
- `title`
- `englishTitle`
- `summary`
- `order`
- `lessons`

Each Lesson should include:

- `slug`
- `stageId`
- `title`
- `englishTitle`
- `summary`
- `order`
- `status`: `ready` or `draft`
- `terms`: Technical Term Pairs used by the lesson
- `prerequisites`
- an MDX import reference only when `status` is `ready`

Ready lessons render as full MDX pages. Draft Lessons appear in the Learning Path explorer as disabled pathway entries with a clear `Draft` label; v1 does not create lesson routes for Draft Lessons.

## Routing and Next.js Notes

The repo uses Next.js 16.2.6 with App Router and Tailwind CSS 4. Per the local Next.js docs in `node_modules/next/dist/docs/`, MDX support should use `@next/mdx`, `mdx-components.tsx`, and `pageExtensions` that include `mdx`.

Because Next.js 16 uses Turbopack by default, MDX remark/rehype plugin configuration should avoid non-serializable plugin functions in `next.config.ts`. Prefer supported plugin names or a separate build-time content transform only if needed later.

Use route shape:

- `/` for the learning workspace welcome state.
- `/learn/[...slug]` for ready lesson pages only.

## Visual Direction

Use VS Code Dark Plus as the visual source:

- Main background: `#1e1e1e`
- Sidebar: `#252526`
- Borders: `#3c3c3c`
- Primary text: `#d4d4d4`
- Muted text: `#858585`
- Blue accent: `#569cd6`
- Green accent: `#4ec9b0`
- Yellow accent: `#dcdcaa`
- Orange accent: `#ce9178`
- Purple accent: `#c586c0`

The interface should feel like a document workspace: restrained, dense enough for scanning, and readable for long sessions. Avoid decorative cards, marketing hero sections, gradient backgrounds, and visual clutter.

## Navigation Behavior

- The sidebar highlights the current lesson.
- Stages can expand and collapse.
- Lesson pages show previous and next lesson links.
- Navigation guides the recommended order but does not lock the Learner out of later topics.
- Draft Lessons are visible but clearly marked as not complete.
- Mobile navigation uses collapsible controls instead of forcing the full three-pane layout.

## Testing Strategy

Implementation should verify:

- `npm run lint`
- `npm run build`
- Content integrity: unique slugs, valid ordering, ready lessons have MDX, Draft Lessons do not masquerade as ready content.
- Rendering smoke checks for home and the first ready lesson.
- Navigation checks for sidebar state, previous/next links, draft lesson handling, and mobile collapsible navigation.
- Shiki code rendering with the VS Code Dark Plus palette.

## Deferred Milestones

- Full-text search.
- Local or account-backed progress tracking.
- Runnable playgrounds.
- More complete content for Stages 2-7.
- Generated table of contents from MDX headings if manual outline data becomes burdensome.
- CMS or authoring workflow.
