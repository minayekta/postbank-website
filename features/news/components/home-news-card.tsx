import { ContentTitle, ContentExcerpt } from "@/components/shared/content-text";
import type { NewsItem } from "@/lib/content";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export function NewsCard({
  item,
  featured = false,
}: {
  item: NewsItem;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/news/${item.slug}`}
      className={`news-card ${featured ? "news-card-featured" : ""}`}
    >
      <div className="news-card-image">
        <img
          src={item.image}
          alt="تصویر نمایشی برای خبر"
          loading={featured ? "eager" : "lazy"}
        />
      </div>

      <div className="news-card-content">
        <span className="news-meta">
          {item.category}
          <i />
          {item.date}
        </span>

        <ContentTitle as="h3">{item.title}</ContentTitle>
        <ContentExcerpt>{item.summary}</ContentExcerpt>

        <span className="news-read">
          ادامه مطلب
          <ArrowLeft size={17} />
        </span>
      </div>
    </Link>
  );
}
