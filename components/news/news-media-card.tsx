import { ActionLink } from "@/components/shared/action-link";
import { ContentTitle, ContentExcerpt } from "@/components/shared/content-text";
import {
  ArrowLeft,
  BookOpen,
  FileImage,
  FileText,
  Images,
  Newspaper,
  PlayCircle,
  Video,
} from "lucide-react";
import Link from "next/link";

import { formatNewsDate, getTypeLabel, type NewsItem } from "@/lib/news-center";

const icons = {
  news: Newspaper,
  video: PlayCircle,
  gallery: Images,
  press: FileText,
  journal: BookOpen,
  poster: FileImage,
  motion: Video,
  infographic: FileImage,
};

const actions = {
  news: "مطالعه خبر",
  video: "مشاهده ویدیو",
  gallery: "مشاهده تصاویر",
  press: "مطالعه مطلب",
  journal: "مشاهده نشریه",
  poster: "مشاهده پوستر",
  motion: "نمایش موشن",
  infographic: "مشاهده اینفوگرافیک",
};

export function NewsMediaCard({ item }: { item: NewsItem }) {
  const Icon = icons[item.type];

  return (
    <article className={`pb-media-card pb-media-${item.type}`}>
      <Link
        href={`/news/${encodeURIComponent(item.slug)}`}
        className="pb-media-cover"
        aria-label={item.title}
      >
        {item.cover ? (
          <img src={item.cover} alt={item.title} loading="lazy" />
        ) : (
          <span className="pb-media-placeholder">
            <Icon size={42} strokeWidth={1.4} />
          </span>
        )}

        {["video", "motion"].includes(item.type) && (
          <span className="pb-media-play">
            <PlayCircle size={34} />
          </span>
        )}

        <span className="pb-media-badge">{getTypeLabel(item.type)}</span>
      </Link>

      <div className="pb-media-body">
        <time dateTime={/^\d{4}-\d{2}-\d{2}T/.test(item.publishedAt) ? item.publishedAt : undefined}>
          {formatNewsDate(item.publishedAt)}
        </time>

        <ContentTitle as="h2">
          <Link href={`/news/${encodeURIComponent(item.slug)}`}>
            {item.title}
          </Link>
        </ContentTitle>

        <ContentExcerpt>{item.excerpt}</ContentExcerpt>

        <ActionLink
          href={`/news/${encodeURIComponent(item.slug)}`}
          className="pb-media-action"
        >
          {actions[item.type]}
          <ArrowLeft size={16} />
        </ActionLink>
      </div>
    </article>
  );
}
