import { ContentTitle } from "@/components/shared/content-text";
/* app/news/page.tsx */

import {
  CalendarDays,
  ChevronDown,
  Newspaper,
  Search,
  X,
} from "lucide-react";
import Link from "next/link";

import {
  MEDIA_TYPES,
  getNewsList,
  isMediaType,
} from "@/lib/news-center";

import { NewsMediaCard } from "@/components/news/news-media-card";

import "./news.css";

type SearchParams = Promise<{
  type?: string;
  category?: string;
  page?: string;
  q?: string;
  from?: string;
  to?: string;
}>;

function buildUrl(
  type: string,
  category?: string,
  page?: number,
  filters?: { q?: string; from?: string; to?: string },
) {
  const params = new URLSearchParams();

  if (type !== "all") params.set("type", type);
  if (category) params.set("category", category);
  if (page && page > 1) {
    params.set("page", String(page));
  }

  if (filters?.q) params.set("q", filters.q);
  if (filters?.from) params.set("from", filters.from);
  if (filters?.to) params.set("to", filters.to);
  const query = params.toString();
  return query ? `/news?${query}` : "/news";
}

export default async function NewsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const query = await searchParams;

  const type = isMediaType(query.type) ? query.type : "all";

  const category = query.category ?? "";

  const pageNumber = Number(query.page);
  const page =
    Number.isFinite(pageNumber) && pageNumber > 0 ? Math.floor(pageNumber) : 1;
  const filters = {
    q: query.q ?? "",
    from: query.from ?? "",
    to: query.to ?? "",
  };
  const archiveActive = Boolean(filters.q || filters.from || filters.to);

  const result = await getNewsList({
      type,
      category,
      page,
      limit: 9,
      ...filters,
    });


  return (
    <main className="pb-news-page" dir="rtl">
      <div className="container">
        <header className="pb-news-heading">
          <ContentTitle as="h1">اخبار و رسانه</ContentTitle>
        </header>

        <form
          action="/news"
          method="GET"
          className="pb-news-compact-toolbar"
          role="search"
        >
          {/* 2 ستون: انتخاب نوع محتوا */}
          <div className="pb-news-filter-area">
            <label className="pb-news-compact-select">
              <span className="sr-only">نوع محتوا</span>
              <select name="type" defaultValue={type} aria-label="نوع محتوا">
                {MEDIA_TYPES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* 10 ستون: جستجو و تاریخ */}
          <div className="pb-news-search-area">
            <label className="pb-news-compact-query">
              <span className="sr-only">جستجو در مطالب</span>
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                name="q"
                defaultValue={filters.q}
                placeholder="جستجو در عنوان و متن خبرها..."
                aria-label="جستجو در مطالب"
              />
            </label>

            <details className="pb-news-compact-dates">
              <summary>
                <CalendarDays size={17} aria-hidden="true" />
                <span>
                  {filters.from || filters.to
                    ? "تاریخ انتخاب‌شده"
                    : "بازه تاریخ"}
                </span>
                <ChevronDown size={14} aria-hidden="true" />
              </summary>

              <div className="pb-news-compact-date-panel">
                <label>
                  <span>از تاریخ (شمسی)</span>
                  <input
                    type="text"
                    name="from"
                    inputMode="numeric"
                    dir="ltr"
                    defaultValue={filters.from}
                    placeholder="1405/01/01"
                    pattern="[0-9۰-۹٠-٩]{4}[/\-][0-9۰-۹٠-٩]{1,2}[/\-][0-9۰-۹٠-٩]{1,2}"
                  />
                </label>

                <label>
                  <span>تا تاریخ (شمسی)</span>
                  <input
                    type="text"
                    name="to"
                    inputMode="numeric"
                    dir="ltr"
                    defaultValue={filters.to}
                    placeholder="1405/12/29"
                    pattern="[0-9۰-۹٠-٩]{4}[/\-][0-9۰-۹٠-٩]{1,2}[/\-][0-9۰-۹٠-٩]{1,2}"
                  />
                </label>
                <p>برای اعمال تاریخ، دکمه جستجو را بزنید.</p>
              </div>
            </details>

            <button type="submit" className="pb-news-compact-submit">
              <Search size={17} aria-hidden="true" />
              <span>جستجو</span>
            </button>

            <Link
              href="/news"
              className="pb-news-compact-clear"
              aria-label="پاک کردن تمام فیلترها"
              title="پاک کردن تمام فیلترها"
            >
              <X size={17} aria-hidden="true" />
            </Link>
          </div>
        </form>

        {archiveActive && (
          <p className="pb-news-results-note">
            {result.total.toLocaleString("fa-IR")} نتیجه برای فیلترهای انتخابی
          </p>
        )}
        {(type === "journal" ||
          type === "motion" ||
          type === "infographic" ||
          type === "poster" ||
          type === "press" ||
          type === "video") &&
          result.total === 0 && (
            <p className="pb-news-official-link">
              هنوز محتوای تأییدشده‌ای در این بخش وارد نشده است.{" "}
              <a
                href={
                  type === "journal"
                    ? "https://www.postbank.ir/web/guest/electronic-journal"
                    : type === "video"
                      ? "https://www.aparat.com/postbank.ir"
                      : "https://www.postbank.ir/Information-activities"
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                مشاهده آرشیو رسمی بانک
              </a>
            </p>
          )}
        <div className="pb-news-section-head">
          <div>
            <ContentTitle as="h2">{MEDIA_TYPES.find((item) => item.id === type)?.label}</ContentTitle>
          </div>
        </div>

        {result.items.length > 0 ? (
          <div className="pb-news-grid">
            {result.items.map((item) => (
              <NewsMediaCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="pb-news-empty">
            <Newspaper size={36} />

            <h3>مطلبی در این بخش یافت نشد</h3>

            <p>
              با تغییر جستجو یا بازه تاریخ دوباره امتحان کنید. مطالبی که تاریخ
              تأییدشده ندارند در فیلتر بازه تاریخ نمایش داده نمی‌شوند.
            </p>

            <Link href="/news">مشاهده همه مطالب</Link>
          </div>
        )}

        {result.totalPages > 1 && (
          <nav className="pb-news-pagination" aria-label="صفحه‌بندی اخبار">
            {page > 1 && (
              <Link href={buildUrl(type, category, page - 1, filters)}>
                قبلی
              </Link>
            )}

            {Array.from(
              { length: result.totalPages },
              (_, index) => index + 1,
            ).map((number) => (
              <Link
                key={number}
                href={buildUrl(type, category, number, filters)}
                className={page === number ? "is-active" : ""}
                aria-current={page === number ? "page" : undefined}
              >
                {number.toLocaleString("fa-IR")}
              </Link>
            ))}

            {page < result.totalPages && (
              <Link href={buildUrl(type, category, page + 1, filters)}>
                بعدی
              </Link>
            )}
          </nav>
        )}
      </div>
    </main>
  );
}
