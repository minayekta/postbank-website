import {
  BadgeCheck,
  FileText,
  Flag,
  Handshake,
  Scale,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import Link from "next/link";

import { SiteShell } from "@/components/site-shell";
import { charters } from "@/lib/charters";
import "./charters.css";

const icons = {
  handshake: Handshake,
  scale: Scale,
  users: Users,
  shield: ShieldCheck,
  badge: BadgeCheck,
  flag: Flag,
  target: Target,
};

function CharterCard({
  charter,
  featured = false,
}: {
  charter: (typeof charters)[number];
  featured?: boolean;
}) {
  const Icon = icons[charter.icon as keyof typeof icons] ?? FileText;

  return (
    <Link
      href={`/about/charters/${charter.slug}`}
      className={`ch-card ${featured ? "ch-card-featured" : ""}`}
    >
      <span className="ch-card-icon">
        <Icon size={30} strokeWidth={1.8} />
      </span>

      <div className="ch-card-body">
        <h2>{charter.title}</h2>
        <p>{charter.description}</p>
      </div>

      {/* <span className="ch-card-action">مشاهده جزئیات</span> */}
    </Link>
  );
}

export default function ChartersPage() {
  const primary = charters.filter((item) => item.group === "primary");

  const secondary = charters.filter((item) => item.group === "secondary");

  return (
    <SiteShell>
      <main className="ch-page" dir="rtl">
        <div className="ch-breadcrumb">
          <Link href="/">صفحه اصلی</Link>
          <span>‹</span>
          <span>درباره بانک</span>
          <span>‹</span>
          <strong>منشورها و تعهدات</strong>
        </div>

        <section className="ch-hero">
          <div className="ch-hero-photo" />

          <div className="ch-hero-content">
            <span className="ch-hero-line" />
            <h1>منشورها و تعهدات</h1>
            <p>
              مجموعه‌ای از اصول، ارزش‌ها و تعهدات پست‌بانک ایران در راستای حفظ
              حقوق مشتریان، اخلاق حرفه‌ای و مسئولیت اجتماعی
            </p>
          </div>

          <div className="ch-hero-wave" />
        </section>

        <div className="ch-container">
          <section className="ch-grid-primary">
            {primary.map((item, index) => (
              <CharterCard
                key={item.slug}
                charter={item}
                featured={index === 0}
              />
            ))}
          </section>

          <section className="ch-grid-secondary pb-8">
            {secondary.map((item) => (
              <CharterCard key={item.slug} charter={item} />
            ))}
          </section>
        </div>
      </main>
    </SiteShell>
  );
}
