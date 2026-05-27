import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

function Callout({ children }: { children: ReactNode }) {
  return <aside className="lesson-callout">{children}</aside>;
}

function Exercise({ children }: { children: ReactNode }) {
  return <section className="lesson-exercise">{children}</section>;
}

const components = {
  h1: (props: ComponentPropsWithoutRef<"h1">) => <h1 className="lesson-h1" {...props} />,
  h2: (props: ComponentPropsWithoutRef<"h2">) => <h2 className="lesson-h2" {...props} />,
  h3: (props: ComponentPropsWithoutRef<"h3">) => <h3 className="lesson-h3" {...props} />,
  p: (props: ComponentPropsWithoutRef<"p">) => <p className="lesson-p" {...props} />,
  ul: (props: ComponentPropsWithoutRef<"ul">) => <ul className="lesson-ul" {...props} />,
  ol: (props: ComponentPropsWithoutRef<"ol">) => <ol className="lesson-ol" {...props} />,
  li: (props: ComponentPropsWithoutRef<"li">) => <li className="lesson-li" {...props} />,
  a: (props: ComponentPropsWithoutRef<"a">) => <a className="lesson-link" {...props} />,
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote className="lesson-quote" {...props} />
  ),
  Callout,
  Exercise,
} satisfies MDXComponents;

export function useMDXComponents(overrides: MDXComponents = {}): MDXComponents {
  return {
    ...components,
    ...overrides,
  };
}
