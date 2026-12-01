import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import { Breadcrumb } from "@/components/shared/app-breadcrumb";
import { SiteShell } from "@/components/site-shell";
import { news, products, services } from "@/lib/content";
import { legacyGroups } from "@/lib/legacy-catalog";
import deskServices from "@/data/e-desk-services.json";
import galleryAlbums from "@/data/gallery-albums.json";
import { matchesSearch } from "@/lib/search-utils";

export const metadata: Metadata = {
  title: "جستجوی سایت | پست بانک ایران",
  description: "جستجو در صفحات، خدمات، محصولات، میز خدمت، اخبار و گالری پست بانک ایران",
};

type SearchItem = {
  title: string;
  summary: string;
  href: string;
  type: string;
  keywords?: string;
};

const staticPages: SearchItem[] = [
  { title: "صفحه اصلی", summary: "صفحه اصلی پست بانک ایران", href: "/", type: "صفحه" },
  { title: "درباره ما و تاریخچه بانک", summary: "معرفی بانک، تاریخچه و ساختار سازمانی", href: "/about", type: "صفحه" },
  { title: "اعضای هیئت‌مدیره", summary: "اطلاعات اعضای هیئت‌مدیره و پیوند رسمی", href: "/about/board-members", type: "مدیران" },
  { title: "شرکت‌های زیرمجموعه", summary: "شرکت همگام و صندوق رفاه آتیه", href: "/about#subsidiaries", type: "معرفی" },
  { title: "ماشین حساب اقساط تسهیلات", summary: "محاسبه‌گر سپرده، مبلغ تقریبی وام و اقساط", href: "/loan-calculator", type: "ابزار", keywords: "محاسبه گر وام قسط اقساط تسهیلات" },
  { title: "میز خدمت الکترونیکی", summary: "دسترسی و جستجو در شناسنامه خدمات بانکی", href: "/e-desk", type: "صفحه" },
  { title: "شعب و باجه‌ها", summary: "جستجوی شعب و باجه‌های پست بانک", href: "/branches", type: "صفحه" },
  { title: "گالری تصاویر", summary: "آلبوم‌های تصویری و رویدادهای بانک", href: "/gallery", type: "صفحه" },
  { title: "اخبار و اطلاعیه‌ها", summary: "اخبار و اطلاعیه‌های پست بانک", href: "/news", type: "صفحه" },
  { title: "ارتباط با ما", summary: "اطلاعات تماس و راه‌های ارتباط", href: "/contact", type: "صفحه" },
  { title: "محصولات بانکی", summary: "محصولات و خدمات دیجیتال", href: "/products", type: "صفحه" },
  { title: "شفافیت", summary: "اطلاعات شفافیت و گزارش‌ها", href: "/transparency", type: "صفحه" },
  { title: "مزایده‌ها و مناقصه‌ها", summary: "آگهی‌های بانک", href: "/tenders", type: "صفحه" },
];
const searchIndex: SearchItem[] = [
  ...staticPages,
  ...legacyGroups.flatMap((group) => [
    { title: group.title, summary: group.desc, href: `/services/category/${group.slug}`, type: "دسته خدمات" },
    ...group.items.map((title) => ({ title, summary: group.title, href: `/services/category/${group.slug}`, type: "راهنمای خدمت" })),
  ]),
  ...services.map((item) => ({ title: item.title, summary: item.summary, href: `/services/${item.slug}`, type: "خدمت" })),
  ...products.map((item) => ({ title: item.title, summary: item.summary, href: `/products/${item.slug}`, type: "محصول" })),
  ...news.map((item) => ({ title: item.title, summary: item.summary, href: `/news/${item.slug}`, type: "خبر" })),
  ...deskServices.map((item) => ({ title: item.title, summary: `${item.category}${item.code ? ` · کد ${item.code}` : ""}`, href: `/e-desk?q=${encodeURIComponent(item.title)}`, type: "میز خدمت", keywords: String(item.code || "") })),
  ...galleryAlbums.map((item) => ({ title: item.title, summary: item.category, href: `/gallery?q=${encodeURIComponent(item.title)}`, type: "گالری", keywords: item.note })),
];

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const matched = query
    ? searchIndex.filter((item) => matchesSearch(`${item.title} ${item.summary} ${item.keywords || ""}`, query))
    : [];
  const unique = Array.from(new Map(matched.map((item) => [`${item.href}|${item.title}`, item])).values());

  return (
    <SiteShell>
      <Breadcrumb items={[{ label: "جستجو" }]} />
      <section className="page-section page-tone" dir="rtl">
        <div className="container" style={{ paddingBlock: "34px 60px" }}>
          <h1 className="text-[clamp(24px,3vw,36px)] font-black text-[#006339]">جستجوی سایت</h1>
          <p className="mb-6 mt-2 text-sm text-slate-600">
            در صفحات، اخبار، محصولات، خدمات، میز خدمت و گالری جستجو کنید.
          </p>
          <form action="/search" method="GET" role="search" className="mb-8 flex max-w-3xl items-center gap-3 rounded-2xl border border-[#dfe9e3] bg-white p-3 shadow-sm">
            <Search size={22} aria-hidden="true" className="shrink-0 text-[#006339]" />
            <input name="q" type="search" autoFocus defaultValue={query} aria-label="عبارت جستجو" placeholder="چه چیزی می‌خواهید پیدا کنید؟" className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-[#173c2b] outline-none" />
            <button type="submit" className="rounded-xl bg-[#006339] px-5 py-3 text-sm font-bold text-white hover:bg-[#004c2b]">جستجو</button>
          </form>
          <p role="status" className="mb-5 text-sm text-slate-600">
            {query ? `${unique.length.toLocaleString("fa-IR")} نتیجه برای «${query}»` : "عبارت موردنظر را وارد کنید."}
          </p>
          {unique.length ? (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {unique.map((item) => (
                <Link href={item.href} key={`${item.href}|${item.title}`} className="rounded-2xl border border-[#e0e9e3] bg-white p-5 transition hover:border-[#8cc9a1] hover:shadow-md">
                  <span className="text-xs font-bold text-[#087947]">{item.type}</span>
                  <h2 className="my-2 text-base font-bold text-[#183e2b]">{item.title}</h2>
                  <p className="text-sm leading-7 text-slate-500">{item.summary}</p>
                </Link>
              ))}
            </div>
          ) : query ? (
            <div className="rounded-2xl border border-[#e0e9e3] bg-white p-8 text-slate-600">نتیجه‌ای پیدا نشد. عبارت کوتاه‌تر یا کلمات دیگری امتحان کنید.</div>
          ) : null}
        </div>
      </section>
    </SiteShell>
  );
}
