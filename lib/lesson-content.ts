import type { ComponentType } from "react";

type MdxModule = {
  default: ComponentType;
};

const lessonContentLoaders = {
  "computing-mindset/what-is-a-computer": () =>
    import("@/content/lessons/computing-mindset/what-is-a-computer.mdx") as Promise<MdxModule>,
  "computing-mindset/data-and-bits": () =>
    import("@/content/lessons/computing-mindset/data-and-bits.mdx") as Promise<MdxModule>,
  "computing-mindset/what-is-a-program": () =>
    import("@/content/lessons/computing-mindset/what-is-a-program.mdx") as Promise<MdxModule>,
  "computing-mindset/algorithmic-thinking": () =>
    import("@/content/lessons/computing-mindset/algorithmic-thinking.mdx") as Promise<MdxModule>,
  "computing-mindset/errors-and-debugging": () =>
    import("@/content/lessons/computing-mindset/errors-and-debugging.mdx") as Promise<MdxModule>,
  "computing-mindset/ai-as-tutor": () =>
    import("@/content/lessons/computing-mindset/ai-as-tutor.mdx") as Promise<MdxModule>,
};

export async function loadLessonContent(slug: string): Promise<ComponentType> {
  const loader = lessonContentLoaders[slug as keyof typeof lessonContentLoaders];

  if (!loader) {
    throw new Error(`No MDX content loader found for lesson slug: ${slug}`);
  }

  const mdxModule = await loader();
  return mdxModule.default;
}
