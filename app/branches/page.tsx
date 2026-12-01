import { BranchExplorer } from "@/components/branch-explorer";
import { Breadcrumb } from "@/components/shared/app-breadcrumb";
import { SiteShell } from "@/components/site-shell";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "شعب و باجه‌ها" };

export default function BranchesPage() {
  return (
    <SiteShell>
      {/* <BranchGlobeHero /> */}
      <div id="branch-search-area">
        <Breadcrumb items={[{ label: "شعب و باجه‌ها" }]} />
        <BranchExplorer />
      </div>
      <div className="container"></div>
    </SiteShell>
  );
}
