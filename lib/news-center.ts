import { news as legacyNews } from "@/lib/content";


/* lib/news-center.ts */

export const MEDIA_TYPES = [
  { id: "all", label: "همه مطالب" },
  { id: "news", label: "اخبار" },
  { id: "video", label: "بخش ویدیویی" },
  { id: "gallery", label: "بخش تصویری" },
  { id: "press", label: "گزیده مطبوعات" },
  { id: "journal", label: "نشریات" },
  { id: "poster", label: "بروشور و پوسترها" },
  { id: "motion", label: "موشن‌گرافیک" },
  { id: "infographic", label: "اینفوگرافیک" },
] as const;

export type MediaType =
  (typeof MEDIA_TYPES)[number]["id"];

export type ContentType = Exclude<MediaType, "all">;

export type NewsCategory = {
  id: string;
  slug: string;
  title: string;
  type?: ContentType | null;
};

export type NewsItem = {
  id: string;
  slug: string;
  type: ContentType;
  categoryId?: string;
  title: string;
  excerpt: string;
  body?: string;
  publishedAt: string;
  cover?: string;
  gallery?: string[];
  videoUrl?: string;
  pdfUrl?: string;
  externalUrl?: string;
};

export type NewsFilters = {
  type?: string;
  category?: string;
  page?: number;
  limit?: number;
  q?: string;
  from?: string;
  to?: string;
};

export type NewsListResult = {
  items: NewsItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

export const isMediaType = (
  value: string | undefined
): value is MediaType =>
  MEDIA_TYPES.some((item) => item.id === value);

export function getTypeLabel(type: ContentType) {
  return (
    MEDIA_TYPES.find((item) => item.id === type)?.label ??
    "مطلب"
  );
}

/*
  در فایل .env.local:
  NEWS_API_URL=https://your-cms.example/api

  قرارداد API:
  GET /news/categories
  GET /news?type=news&category=banking&page=1&limit=9
  GET /news/:slug
*/

const API_URL = process.env.NEWS_API_URL?.replace(/\/$/, "");

// Edition 5: legacy editorial data imported from version 3, not placeholder cards.
// Source dates are Jalali YYYY-MM-DD. Items with unverified dates are retained
// in their category, but are excluded when a date range is entered.
const legacyMediaItems: NewsItem[] = legacyNews
  .filter((item) => item.category !== "مزایده و مناقصه")
  .map((item) => ({
    id: item.slug,
    slug: item.slug,
    type: item.category === "گزارش تصویری" ? "gallery" : "news",
    categoryId: item.category === "گزارش تصویری" ? "visual-reports" : "bank-news",
    title: item.title,
    excerpt: item.summary ?? "",
    body: item.body ?? "",
    publishedAt: /^\d{4}-\d{2}-\d{2}$/.test(item.date)
      ? item.date.replaceAll("-", "/")
      : "",
    cover: item.image,
    externalUrl: "sourceUrl" in item && typeof item.sourceUrl === "string"
      ? item.sourceUrl : undefined,
  }));

const localCategories: NewsCategory[] = [
  { id: "bank-news", slug: "bank-news", title: "اخبار بانک", type: "news" },
  { id: "visual-reports", slug: "visual-reports", title: "گزارش تصویری", type: "gallery" },
];

// Normalize the user-facing Jalali date; accept Persian/Arabic digits as well.
function normalizeJalali(value = ""): string {
  const digits = "۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩";
  const normalized = value.replace(/[۰-۹٠-٩]/g, (digit) => String(digits.indexOf(digit) % 10));
  const match = normalized.trim().match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
  if (!match) return "";
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > (month <= 6 ? 31 : 30)) return "";
  return `${match[1]}/${match[2].padStart(2, "0")}/${match[3].padStart(2, "0")}`;
}

function toJalali(date: string) {
  const direct = normalizeJalali(date);
  if (direct) return direct;
  if (!date || Number.isNaN(Date.parse(date))) return "";
  const parts = new Intl.DateTimeFormat("en-US-u-ca-persian", {
    year: "numeric", month: "2-digit", day: "2-digit", timeZone: "Asia/Tehran",
  }).formatToParts(new Date(date));
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${get("year")}/${get("month")}/${get("day")}`;
}

async function cmsFetch<T>(
  path: string
): Promise<T> {
  if (!API_URL) {
    throw new Error("NEWS_API_URL is not configured");
  }

  const response = await fetch(`${API_URL}${path}`, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error(`CMS request failed: ${response.status}`);
  }

  return (await response.json()) as T;
}

export async function getNewsCategories(): Promise<NewsCategory[]> {
  if (API_URL) {
    try {
      const categories = await cmsFetch<NewsCategory[]>("/news/categories");
      return [...localCategories, ...categories.filter((c) => !localCategories.some((l) => l.slug === c.slug))];
    } catch (error) {
      console.error("News categories unavailable; showing local categories", error);
    }
  }
  return localCategories;
}

export async function getNewsList(filters: NewsFilters = {}): Promise<NewsListResult> {
  const requestedPage = Number(filters.page);
  const page = Number.isFinite(requestedPage) && requestedPage >= 1
    ? Math.floor(requestedPage) : 1;
  const requestedLimit = Number(filters.limit);
  const pageSize = Number.isFinite(requestedLimit)
    ? Math.min(24, Math.max(1, Math.floor(requestedLimit))) : 9;
  let items = [...legacyMediaItems];

  // When a real CMS is configured, include its content without hiding version 3 news.
  if (API_URL) {
    try {
      const params = new URLSearchParams({ page: "1", limit: "500" });
      const remote = await cmsFetch<NewsListResult>(`/news?${params}`);
      const existing = new Set(items.map((item) => item.slug));
      for (const item of remote.items ?? []) {
        if (!existing.has(item.slug)) {
          items.push(item);
          existing.add(item.slug);
        }
      }
    } catch (error) {
      console.error("News CMS unavailable; showing version 3 news", error);
    }
  }

  if (filters.type && filters.type !== "all") {
    items = items.filter((item) => item.type === filters.type);
  }
  if (filters.category) {
    items = items.filter((item) => item.categoryId === filters.category);
  }
  if (filters.q?.trim()) {
    const text = filters.q.trim().toLocaleLowerCase("fa-IR");
    items = items.filter((item) => [item.title, item.excerpt, item.body]
      .some((field) => (field ?? "").toLocaleLowerCase("fa-IR").includes(text)));
  }
  const from = normalizeJalali(filters.from);
  const to = normalizeJalali(filters.to);
  // Invalid or reversed ranges should not silently return misleading results.
  if ((filters.from && !from) || (filters.to && !to) || (from && to && from > to)) {
    return { items: [], total: 0, page: 1, pageSize, totalPages: 0 };
  }
  if (from) items = items.filter((item) => toJalali(item.publishedAt) >= from);
  if (to) items = items.filter((item) => {
    const date = toJalali(item.publishedAt);
    return Boolean(date) && date <= to;
  });
  items.sort((a, b) => toJalali(b.publishedAt).localeCompare(toJalali(a.publishedAt)));
  const total = items.length;
  return { items: items.slice((page - 1) * pageSize, page * pageSize), total,
    page, pageSize, totalPages: Math.ceil(total / pageSize) };
}

export async function getNewsBySlug(slug: string): Promise<NewsItem | null> {
  const local = legacyMediaItems.find((item) => item.slug === slug);
  if (local) return local;
  if (API_URL) {
    try { return await cmsFetch<NewsItem>(`/news/${encodeURIComponent(slug)}`); }
    catch (error) { console.error("News detail error:", error); }
  }
  return null;
}

export function formatNewsDate(date: string) {
  if (!date) return "تاریخ انتشار تأیید نشده";
  if (normalizeJalali(date)) return normalizeJalali(date).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
  if (Number.isNaN(Date.parse(date))) return "تاریخ انتشار تأیید نشده";
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}
