import type { ComponentProps, ElementType, ReactNode } from "react";

/** Semantic text primitives. No default classes: existing CSS selectors remain authoritative. */
export function ContentTitle<T extends "h1" | "h2" | "h3" = "h2">({
  as,
  children,
  ...props
}: { as?: T; children: ReactNode } & Omit<ComponentProps<T>, "as" | "children">) {
  const Element = (as ?? "h2") as ElementType;
  return <Element {...props}>{children}</Element>;
}

export function ContentExcerpt({ children, ...props }: ComponentProps<"p">) {
  return <p {...props}>{children}</p>;
}
