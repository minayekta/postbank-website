import { ContentTitle } from "@/components/shared/content-text";
import { ArrowRight, Download, ExternalLink, PlayCircle } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { formatNewsDate, getNewsBySlug, getTypeLabel } from "@/lib/news-center";

import "../news.css";

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await getNewsBySlug(slug);

  if (!item) notFound();

  const isVideo = item.type === "video" || item.type === "motion";

  const isImageContent =
    item.type === "gallery" ||
    item.type === "poster" ||
    item.type === "infographic";

  return (
    <main className="pb-news-page pb-news-detail" dir="rtl">
      <div className="container">
        <Link className="pb-news-back" href={`/news?type=${item.type}`}>
          <ArrowRight size={17} />
          بازگشت به {getTypeLabel(item.type)}
        </Link>

        <article className="pb-news-article">
          <header>
            <span className="pb-news-type">{getTypeLabel(item.type)}</span>

            <ContentTitle as="h1">{item.title}</ContentTitle>

            <time dateTime={/^\d{4}-\d{2}-\d{2}T/.test(item.publishedAt) ? item.publishedAt : undefined}>
              {formatNewsDate(item.publishedAt)}
            </time>
          </header>

          {item.cover && (
            <div className="pb-news-detail-cover">
              <img src={item.cover} alt={item.title} />
            </div>
          )}

          {item.excerpt && <p className="pb-news-lead">{item.excerpt}</p>}

          {item.body && <div className="pb-news-text">{item.body.split("\n").filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>}

          {isImageContent && item.gallery && item.gallery.length > 0 && (
            <div className="pb-news-gallery">
              {item.gallery.map((image, index) => (
                <a
                  key={`${image}-${index}`}
                  href={image}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={image}
                    alt={`${item.title} - تصویر ${index + 1}`}
                    loading="lazy"
                  />
                </a>
              ))}
            </div>
          )}

          {isVideo && item.videoUrl && (
            <a
              className="pb-news-primary-action"
              href={item.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <PlayCircle size={20} />
              مشاهده ویدیو
              <ExternalLink size={16} />
            </a>
          )}

          {item.pdfUrl && (
            <a
              className="pb-news-primary-action"
              href={item.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download size={19} />
              مشاهده یا دریافت PDF
            </a>
          )}

          {item.externalUrl && (
            <a
              className="pb-news-secondary-action"
              href={item.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              مشاهده در منبع اصلی
              <ExternalLink size={17} />
            </a>
          )}
        </article>
      </div>
    </main>
  );
}
