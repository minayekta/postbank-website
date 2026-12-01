import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const sectionHeadingVariants = cva("m-0 font-extrabold leading-relaxed tracking-normal text-heading", {
  variants: {
    size: { sm: "text-xl md:text-2xl", md: "text-2xl md:text-3xl", lg: "text-3xl md:text-4xl" },
  },
  defaultVariants: { size: "md" },
});

export type SectionHeadingProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  href?: string;
  actionLabel?: string;
  level?: 1 | 2 | 3;
  align?: "start" | "center";
  className?: string;
  titleClassName?: string;
  /** Keep the original homepage DOM and CSS exactly as-is. */
  appearance?: "system" | "legacy";
  linkLabel?: string;
} & VariantProps<typeof sectionHeadingVariants>;

/** Shared heading for migrated sections; legacy imports remain functional. */
export function SectionHeading({ title, description, eyebrow, href, actionLabel = "مشاهده همه", level = 2, align = "start", size = "md", className, titleClassName, appearance = "system", linkLabel }: SectionHeadingProps) {
  if (appearance === "legacy") {
    const LegacyHeading = `h${level}` as "h1" | "h2" | "h3";
    return (
      <div className="section-heading">
        <div>
          <LegacyHeading>{title}</LegacyHeading>
          {description && <p>{description}</p>}
        </div>
        {href && (
          <Link href={href} className="text-link">
            {linkLabel ?? "مشاهده همه"}
            <ArrowLeft size={18} />
          </Link>
        )}
      </div>
    );
  }
  const Heading = `h${level}` as "h1" | "h2" | "h3";
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-5", align === "center" && "flex-col items-center text-center", className)}>
      <div className="min-w-0">
        {eyebrow && <span className="mb-2 block text-xs font-bold text-brand">{eyebrow}</span>}
        <Heading className={cn(sectionHeadingVariants({ size }), titleClassName)}>{title}</Heading>
        {description && <p className="mt-2 max-w-2xl text-sm leading-8 text-muted-foreground">{description}</p>}
      </div>
      {href && <Link href={href} className="shrink-0 text-sm font-bold text-brand underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">{actionLabel}</Link>}
    </div>
  );
}
