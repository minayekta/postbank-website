import { SectionHeading, type SectionHeadingProps } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

export type PageHeaderProps = Omit<SectionHeadingProps, "level">;

/** Single h1 per page, sharing the same typography and tokens as SectionHeading. */
export function PageHeader({ className, size = "lg", ...props }: PageHeaderProps) {
  return <header className={cn("mb-8", className)}><SectionHeading level={1} size={size} {...props} /></header>;
}
