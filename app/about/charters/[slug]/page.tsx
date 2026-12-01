import { ArrowRight, FileText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { charters, getCharter } from "@/lib/charters";

import "../charters.css";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return charters.map((item) => ({
    slug: item.slug,
  }));
}

export default async function CharterDetailPage({ params }: Props) {
  const { slug } = await params;
  const charter = getCharter(slug);

  if (!charter) notFound();

  return (
    <main className="ch-page ch-detail" dir="rtl">
      <div className="ch-container">
        <div className="ch-detail-top">
          <Link href="/about/charters" className="ch-back">
            <ArrowRight size={18} />
            بازگشت به منشورها
          </Link>
        </div>

        <header className="ch-detail-header">
          <span className="ch-detail-eyebrow">
            پست‌بانک ایران / اسناد سازمانی
          </span>

          <h1>{charter.title}</h1>
          <p>{charter.description}</p>
        </header>

        <section className="ch-detail-document">
          {charter.image ? (
            <>
              <div className="ch-detail-document-title">
                <FileText size={22} />
                <h2>نسخه رسمی منشور</h2>
              </div>

              <div className="ch-image-frame">
                <Image
                  src={charter.image}
                  alt={charter.title}
                  width={1000}
                  height={1400}
                  className="ch-document-image"
                  sizes="(max-width: 768px) 100vw, 750px"
                />
              </div>
            </>
          ) : (
            <div className="ch-document-empty">
              <FileText size={42} />
              <h2>مشاهده سند رسمی</h2>
              <p>
                محتوای این سند از طریق وب‌سایت رسمی پست‌بانک ایران در دسترس است
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
