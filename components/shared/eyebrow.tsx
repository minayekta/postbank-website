import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="eyebrow">
      <span className="" />
      {children}
    </span>
  );
}
