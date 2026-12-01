import { Breadcrumb } from "@/components/shared/app-breadcrumb";
import { SiteShell } from "@/components/site-shell";
import { legacyGroups } from "@/lib/legacy-catalog";
import { ArrowRight, CircleHelp, FileText, Headphones } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import "../services-category.css";

type DetailProps = { params: Promise<{ slug: string; item: string }> };

function getService(slug: string, item: string) {
  const group = legacyGroups.find((entry) => entry.slug === slug);
  const index = Number(item) - 1;
  if (!group || !/^\d+$/.test(item) || !Number.isSafeInteger(index) || index < 0 || index >= group.items.length) return null;
  return { group, title: group.items[index], index };
}

export function generateStaticParams() {
  return legacyGroups.flatMap((group) => group.items.map((_, i) => ({ slug: group.slug, item: String(i + 1) })));
}

export async function generateMetadata({ params }: DetailProps): Promise<Metadata> {
  const { slug, item } = await params;
  const service = getService(slug, item);
  return { title: service ? `${service.title} | ${service.group.title}` : "خدمت یافت نشد" };
}

export default async function ServiceDetailPage({ params }: DetailProps) {
  const { slug, item } = await params;
  const service = getService(slug, item);
  if (!service) notFound();
  const { group, title } = service;

  return (
    <SiteShell>
      <Breadcrumb items={[{ label: "خدمات", href: "/services" }, { label: group.title, href: `/services/${slug}` }, { label: title }]} />
      <main className="pb-service-category pb-sc-detail-page" dir="rtl">
        <div className="container">
          <header className="pb-sc-detail-hero">
            <span className="pb-sc-kicker"><span /> راهنمای خدمت</span>
            <h1>{title}</h1>
            <p>دسته: {group.title}</p>
          </header>
          <section className="pb-sc-detail-panel">
            <span className="pb-sc-detail-icon"><FileText size={29}/></span>
            <h2>اطلاعات این خدمت</h2>
            <p>این صفحه به‌عنوان مسیر اختصاصی خدمت ایجاد شده است. توضیحات، مدارک موردنیاز و مراحل انجام خدمت پس از دریافت اطلاعات تأییدشده بانک در این بخش قرار می‌گیرد.</p>
            <div className="pb-sc-detail-actions">
              <Link href={`/services/${slug}`}><ArrowRight size={17}/> بازگشت به فهرست خدمات</Link>
              <Link href="/contact"><Headphones size={17}/> ارتباط با ما</Link>
            </div>
          </section>
        </div>
      </main>
    </SiteShell>
  );
}
