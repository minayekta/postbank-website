import { SiteShell } from "@/components/site-shell";
import { JournalCatalog } from "@/features/electronic-library/components/JournalCatalog";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "نشریه الکترونیک | پست بانک ایران" };
export default function ElectronicJournalPage() {
  return (
    <SiteShell>
      <main className="min-h-screen bg-[#f8f9fa]">
        <JournalCatalog />
      </main>
    </SiteShell>
  );
}
