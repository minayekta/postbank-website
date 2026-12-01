import { SiteShell } from "@/components/site-shell";
import { LibraryCatalog } from "@/features/electronic-library/components/LibraryCatalog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "کتابخانه الکترونیکی | پست بانک ایران",
  description: "دانلود کتاب‌ها و مستندات کتابخانه الکترونیکی پست بانک ایران",
};

export default function ElectronicLibraryPage() {
  return (
    <SiteShell>
      <main id="main-content" dir="rtl" className="min-h-screen bg-[#fafbf9]">
        <LibraryCatalog />
      </main>
    </SiteShell>
  );
}
