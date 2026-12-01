import { Breadcrumb } from "@/components/shared/app-breadcrumb";
import { SiteShell } from "@/components/site-shell";
import { legacyGroups } from "@/lib/legacy-catalog";
import {
  ArrowLeft,
  ArrowUpLeft,
  BadgeCheck,
  Banknote,
  BookOpenText,
  CalendarDays,
  ClipboardList,
  CreditCard,
  FileText,
  Headphones,
  Landmark,
  ListChecks,
  Settings2,
  ShieldCheck,
  WalletCards,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import "./services-category.css";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return legacyGroups.map((group) => ({ slug: group.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const group = legacyGroups.find((entry) => entry.slug === slug);
  return { title: group?.title ?? "دسته خدمات" };
}

const icons = [
  WalletCards,
  CalendarDays,
  CreditCard,
  Banknote,
  FileText,
  ArrowLeft,
  Settings2,
  ShieldCheck,
  ClipboardList,
  BadgeCheck,
  Landmark,
  BookOpenText,
] as const;

const tones = [
  "violet",
  "amber",
  "sky",
  "mint",
  "peach",
  "mint",
  "sky",
  "violet",
] as const;

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const group = legacyGroups.find((entry) => entry.slug === slug);
  if (!group) notFound();

  return (
    <SiteShell>
      <Breadcrumb
        items={[{ label: "خدمات", href: "/services" }, { label: group.title }]}
      />
      <main className="pb-service-category" dir="rtl">
        <div className="container">
          {/* <header className="pb-sc-hero">
            <div className="pb-sc-hero-copy">
              <h1>{group.title}</h1>
              {group.desc ? (
                <p>{group.desc}</p>
              ) : (
                <p>فهرست خدمات این دسته و راهنمای مراجعه به هر خدمت</p>
              )}
            </div>
            <div className="pb-sc-hero-art" aria-hidden="true">
              <div className="pb-sc-art-halo" />
              <div className="pb-sc-art-card pb-sc-art-card-back">
                <span />
              </div>
              <div className="pb-sc-art-card pb-sc-art-card-front">
                <div className="pb-sc-art-chip" />
                <span className="pb-sc-art-waves">)))</span>
              </div>
            </div>
          </header> */}

          {/* <div className="pb-sc-subhead ">
            <div className="pb-sc-subhead-title"></div>
            <Link href="/services" className="pb-sc-back-link">
              <span>بازگشت به همه دسته‌ها</span>
              <ArrowLeft size={17} />
            </Link>
          </div> */}

          {group.items.length ? (
            <section className="pb-sc-grid" aria-label={`خدمات ${group.title}`}>
              {group.items.map((item, index) => {
                const Icon = icons[index % icons.length];
                const tone = tones[index % tones.length];
                return (
                  <Link
                    key={`${index}-${item}`}
                    href={`/services/${encodeURIComponent(slug)}/${index + 1}`}
                    className={`pb-sc-card pb-sc-tone-${tone}`}
                    aria-label={`مشاهده جزئیات ${item}`}
                  >
                    <span className="pb-sc-card-icon">
                      <Icon size={27} strokeWidth={1.75} />
                    </span>

                    <h3>{item}</h3>
                    <p>مشاهده اطلاعات و راهنمای این خدمت</p>
                    <span className="pb-sc-card-action">
                      <span>مشاهده جزئیات</span>
                    </span>
                  </Link>
                );
              })}
            </section>
          ) : (
            <div className="pb-sc-empty">
              <ListChecks size={28} />
              <p>در حال حاضر خدمتی برای این دسته ثبت نشده است.</p>
            </div>
          )}

          <aside className="pb-sc-help">
            <span className="pb-sc-help-icon">
              <Headphones size={29} strokeWidth={1.8} />
            </span>
            <div className="pb-sc-help-text">
              <h2>درباره خدمات سؤالی دارید؟</h2>
              <p>
                برای ثبت درخواست یا دریافت راهنمایی، از مسیر ارتباط با ما
                استفاده کنید.
              </p>
            </div>
            <Link href="/contact" className="pb-sc-help-link">
              ارتباط با ما <ArrowUpLeft size={18} />
            </Link>
          </aside>
        </div>
      </main>
    </SiteShell>
  );
}
