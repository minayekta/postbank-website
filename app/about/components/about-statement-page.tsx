import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Eye,
  FileText,
  HeartHandshake,
  Landmark,
} from "lucide-react";
import Link from "next/link";
import "./about-statement.css";

export type StatementKind = "mission" | "vision" | "social";

type StatementPage = {
  eyebrow: string;
  title: string;
  description: string;
  label: string;
  Icon: typeof Landmark;
  officialUrl: string;
  content: string[];
};

const pages: Record<StatementKind, StatementPage> = {
  mission: {
    eyebrow: "هویت و راهبرد بانک",
    title: "بیانیه مأموریت",
    description: "بیانیه مأموریت پست‌بانک ایران",
    label: "مأموریت بانک",
    Icon: Landmark,
    officialUrl:
      "https://www.postbank.ir/fa/web/guest/%D8%A8%DB%8C%D8%A7%D9%86%DB%8C%D9%87-%D9%85%D8%A7%D9%85%D9%88%D8%B1%DB%8C%D8%AA",
    content: [],
  },

  vision: {
    eyebrow: "هویت و راهبرد بانک",
    title: "بیانیه چشم‌انداز",
    description: "بیانیه چشم‌انداز پست‌بانک ایران",
    label: "چشم‌انداز بانک",
    Icon: Eye,
    officialUrl:
      "https://www.postbank.ir/fa/web/guest/%D8%A8%DB%8C%D8%A7%D9%86%D9%87-%DA%86%D8%B4%D9%85-%D8%A7%D9%86%D8%AF%D8%A7%D8%B2",
    content: [],
  },

  social: {
    eyebrow: "مسئولیت و تعهد اجتماعی",
    title: "بیانیه مسئولیت اجتماعی",
    description: "بیانیه مسئولیت اجتماعی پست‌بانک ایران",
    label: "مسئولیت اجتماعی",
    Icon: HeartHandshake,
    officialUrl: "https://www.postbank.ir/fa/web/guest/social_responsibility",
    content: [],
  },
};

const related = [
  { label: "بیانیه مأموریت", href: "/about/mission" },
  { label: "چشم‌انداز", href: "/about/vision" },
  {
    label: "مسئولیت اجتماعی",
    href: "/about/social-responsibility",
  },
  { label: "منشورها و تعهدات", href: "/about/charters" },
];

export default function AboutStatementPage({ kind }: { kind: StatementKind }) {
  const page = pages[kind];
  const Icon = page.Icon;

  return (
    <main className="pb-statement" dir="rtl">
      <div className="pb-statement-container">
        <nav className="pb-statement-crumb" aria-label="مسیر صفحه">
          <Link href="/">صفحه اصلی</Link>
          <span>›</span>
          <Link href="/about">درباره ما</Link>
          <span>›</span>
          <span aria-current="page">{page.title}</span>
        </nav>
      </div>

      <section className="pb-statement-hero">
        <div className="pb-statement-container pb-statement-hero-inner">
          <div className="pb-statement-hero-copy">
            <span className="pb-statement-eyebrow">{page.eyebrow}</span>

            <h1>{page.title}</h1>

            <p>{page.description}</p>

            <a href="#statement-document" className="pb-statement-jump">
              مشاهده متن بیانیه
              <ArrowLeft size={17} />
            </a>
          </div>

          <div className="pb-statement-illustration" aria-hidden="true">
            <span className="pb-statement-illustration-ring" />
            <Icon size={84} strokeWidth={1.35} />
          </div>
        </div>
      </section>

      <div className="pb-statement-container pb-statement-content">
        <section className="pb-statement-main" id="statement-document">
          <div className="pb-statement-section-label">
            <span className="pb-statement-section-icon">
              <FileText size={24} />
            </span>

            <div>
              <span>اسناد و بیانیه‌های رسمی</span>
              <h2>{page.label}</h2>
            </div>
          </div>

          <div className="pb-statement-content-slot">
            <h3>متن بیانیه</h3>

            {page.content.length > 0 ? (
              <div className="pb-statement-document">
                {page.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            ) : (
              <p>
                متن رسمی این بیانیه هنوز به این صفحه منتقل نشده است. برای مشاهده
                نسخه منتشرشده، از پیوند منبع رسمی بانک استفاده کنید.
              </p>
            )}
          </div>

          <div className="pb-statement-source">
            <div>
              <strong>منبع رسمی پست‌بانک ایران</strong>
              <p>مشاهده نسخه منتشرشده در وب‌سایت رسمی بانک</p>
            </div>

            <a
              href={page.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              مشاهده منبع رسمی
              <ExternalLink size={16} />
            </a>
          </div>
        </section>

        <aside className="pb-statement-sidebar">
          <h2>بیشتر درباره بانک</h2>

          <p>مطالعه دیگر بیانیه‌ها و تعهدات سازمانی</p>

          <div className="pb-statement-related">
            {related.map((item) => (
              <Link
                href={item.href}
                key={item.href}
                aria-current={
                  (kind === "mission" && item.href === "/about/mission") ||
                  (kind === "vision" && item.href === "/about/vision") ||
                  (kind === "social" &&
                    item.href === "/about/social-responsibility")
                    ? "page"
                    : undefined
                }
              >
                {item.label}
                <ArrowLeft size={16} />
              </Link>
            ))}
          </div>

          <Link className="pb-statement-back" href="/about">
            <ArrowRight size={16} />
            بازگشت به درباره ما
          </Link>
        </aside>
      </div>
    </main>
  );
}
