import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";

/** Accessible label, hint and error wrapper for existing Input/Select/Textarea. */
export function FieldControl({ id, label, hint, error, required, children, className }: { id: string; label: string; hint?: string; error?: string; required?: boolean; children: ReactNode; className?: string }) {
  return <div className={cn("grid gap-2", className)}>
    <Label htmlFor={id} className="text-sm font-semibold text-foreground">{label}{required && <span aria-hidden="true" className="ms-1 text-destructive">*</span>}</Label>
    {children}
    {error ? <p id={`${id}-error`} role="alert" className="text-xs text-destructive">{error}</p> : hint ? <p id={`${id}-hint`} className="text-xs text-muted-foreground">{hint}</p> : null}
  </div>;
}
