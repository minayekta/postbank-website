import type { ReactNode } from "react";
import SiteFooter from "./site-footer";
import { SiteHeader } from "./site-header";

/** The application shell owns layout only; shared content lives in dedicated modules. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main-content">{children}</main>
      <SiteFooter />
    </>
  );
}
