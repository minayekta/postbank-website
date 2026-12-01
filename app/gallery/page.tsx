import { GalleryContent } from "@/components/gallery-content";
import { SiteShell } from "@/components/site-shell";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "گالری تصاویر" };
export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  return (
    <SiteShell>
      <section className="page-section page-tone">
        <div className="container" style={{ paddingTop: 35 }}>
          <GalleryContent initialQuery={q} />
        </div>
      </section>
    </SiteShell>
  );
}
