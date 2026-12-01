import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent } from "@/components/ui/empty";

export type EmptyStateProps = { title: string; description?: string; icon?: ReactNode; action?: ReactNode; className?: string };
/** Convenience composition of the existing ui/empty components, not a replacement. */
export function EmptyState({ title, description, icon, action, className }: EmptyStateProps) {
  return <Empty className={cn("rounded-xl border border-dashed border-border bg-card", className)}>
    <EmptyHeader>
      {icon && <EmptyMedia variant="icon">{icon}</EmptyMedia>}
      <EmptyTitle>{title}</EmptyTitle>
      {description && <EmptyDescription>{description}</EmptyDescription>}
    </EmptyHeader>
    {action && <EmptyContent>{action}</EmptyContent>}
  </Empty>;
}
