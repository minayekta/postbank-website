import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { DutiesCatalog } from "@/features/department-duties/components/DutiesCatalog";

export const metadata: Metadata = {
  title: "شرح وظایف ادارات ستادی و مدیریت شعب استان و مناطق | پست بانک ایران",
};

export default function DutiesPage() {
  return (
    <SiteShell>
      <main id="main-content" dir="rtl" className="min-h-screen bg-[var(--paper,#fbfcfa)]">
        <DutiesCatalog />
      </main>
    </SiteShell>
  );
}
