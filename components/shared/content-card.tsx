import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const contentCardVariants = cva("flex min-w-0 flex-col overflow-hidden border border-border bg-card text-card-foreground", {
  variants: {
    appearance: { default: "rounded-xl shadow-card", flat: "rounded-xl shadow-none", elevated: "rounded-xl shadow-raised", unstyled: "border-0 bg-transparent text-inherit shadow-none rounded-none" },
    interactive: { true: "transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-raised", false: "" },
  },
  defaultVariants: { appearance: "default", interactive: false },
});

export type ContentCardProps = React.ComponentProps<"article"> & VariantProps<typeof contentCardVariants>;

/** Semantic article wrapper; use ui/card for generic dashboard/form containers. */
export function ContentCard({ className, children, appearance, interactive, ...props }: ContentCardProps) {
  return <article className={cn(contentCardVariants({ appearance, interactive }), className)} {...props}>{children}</article>;
}

export function CardMedia({ className, children, ratio = "video", ...props }: React.ComponentProps<"div"> & { ratio?: "video" | "square" | "wide" }) {
  return <div className={cn("relative w-full shrink-0 overflow-hidden bg-secondary [&_img]:h-full [&_img]:w-full [&_img]:object-cover", ratio === "video" && "aspect-video", ratio === "square" && "aspect-square", ratio === "wide" && "aspect-[21/9]", className)} {...props}>{children}</div>;
}

export function ClampText({ children, lines = 2, className, as = "p", ...props }: Omit<React.ComponentProps<"p">, "children"> & { children: React.ReactNode; lines?: 1 | 2 | 3 | 4; as?: "p" | "span" }) {
  const Comp = as;
  return <Comp className={cn("block overflow-hidden leading-7", lines === 1 && "line-clamp-1", lines === 2 && "line-clamp-2", lines === 3 && "line-clamp-3", lines === 4 && "line-clamp-4", className)} {...props}>{children}</Comp>;
}
