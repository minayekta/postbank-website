import { Breadcrumb } from "@/components/shared/app-breadcrumb";
import { SiteShell } from "@/components/site-shell";
import { officialLinks } from "@/lib/official-links";
import {
  BookOpen,
  Building2,
  Compass,
  ExternalLink,
  HeartHandshake,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "درباره پست بانک ایران" };

const resources = [
  {
    title: "بیانیه مأموریت",
    text: "آشنایی با تعریف رسمی مأموریت بانک",
    href: officialLinks.mission,
    icon: Compass,
  },
  {
    title: "چشم‌انداز",
    text: "جهت‌گیری و چشم‌انداز منتشرشده بانک",
    href: officialLinks.vision,
    icon: BookOpen,
  },
  {
    title: "مسئولیت اجتماعی",
    text: "تعهد و فعالیت‌های اجتماعی بانک",
    href: officialLinks.socialResponsibility,
    icon: HeartHandshake,
  },
  {
    title: "حقوق مشتریان",
    text: "منشور حقوق مشتریان در وب‌سایت رسمی",
    href: officialLinks.customerRights,
    icon: ShieldCheck,
  },
];

const historyEvents = [
  {
    year: "۱۳۶۲",
    title: "پیشنهاد ایجاد پست مالی",
    description:
      "پیشنهاد ایجاد پست مالی و ارائه خدمات بانکی از طریق شبکه وسیع پستی وزارت ارتباطات و فناوری اطلاعات به هیئت وزیران",
  },
  {
    year: "۱۳۶۵",
    title: "مقدمات تشکیل پست مالی",
    description: "تهیه و ارائه مقدمات تشکیل پست مالی",
  },
  {
    year: "۱۳۶۶",
    title: "تأسیس پست مالی",
    description: "تأسیس پست مالی",
  },
  {
    year: "۱۳۷۴",
    title: "تأسیس شرکت پست بانک",
    description:
      "جداسازی وظایف پست مالی از شرکت و تأسیس شرکت پست بانک به موجب مصوبه مجلس شورای اسلامی",
  },
  {
    year: "۱۳۷۵",
    title: "تصویب اساسنامه و آغاز فعالیت رسمی",
    description:
      "تصویب اساسنامه پست بانک توسط هیئت وزیران و آغاز فعالیت رسمی از دی‌ماه این سال",
  },
  {
    year: "۱۳۷۸",
    title: "عاملیت بانکی",
    description: "لحاظ نمودن عاملیت بانکی بخش در مستندات قانون برنامه سوم",
  },
  {
    year: "۱۳۸۱",
    title: "اصلاحیه اساسنامه با نظر بانک مرکزی",
    description: "تصویب اصلاحیه اساسنامه پست بانک با نظر بانک مرکزی",
  },
  {
    year: "۱۳۸۲",
    title: "تصویب اصلاحیه اساسنامه",
    description:
      "تصویب اصلاحیه اساسنامه پست بانک توسط هیئت دولت و شورای نگهبان",
  },
  {
    year: "۱۳۸۵",
    title: "یازدهمین بانک دولتی",
    description:
      "پست بانک رسماً به‌عنوان یازدهمین بانک دولتی با مجوز بانک مرکزی به فعالیت خود ادامه داد",
  },
  {
    year: "۱۳۹۵",
    title: "بانک توسعه‌ای و تخصصی حوزه ICT",
    description:
      "بر اساس مصوبه ۱۳۹۵/۰۵/۰۶ مجلس شورای اسلامی و تأیید شورای نگهبان، پست بانک ایران به‌عنوان بانک توسعه‌ای و تخصصی حوزه ICT کشور و بزرگ‌ترین خرده‌بانکدار حوزه روستایی تعیین شد",
  },
];

const managementLinks = [
  { label: "اعضای هیئت‌مدیره", href: "/about/board-members", external: false },
  { label: "معاونین مدیرعامل", href: "/about/deputies", external: false },
  {
    label: "نمودار سازمانی و کمیته‌ها",
    href: "https://www.postbank.ir/documents/20121/7779776/%D9%86%D9%85%D9%88%D8%AF%D8%A7%D8%B1+%D8%B3%D8%A7%D8%B2%D9%85%D8%A7%D9%86%DB%8C+%D9%BE%D8%B3%D8%AA+%D8%A8%D8%A7%D9%86%DA%A9+14050424.pdf/f1ef3d6a-f9a1-0ea3-8830-e86f5abb7cba?t=1784094379727",
    external: true,
  },
  {
    label: "مدیران ستادی",
    href: "/about/staff-managers",
    external: true,
  },
  {
    label: "مدیران استان‌ها و مناطق",
    href: "/managers-of-provinces",
    external: true,
  },
  {
    label: "شرح وظایف ادارات ستادی و مدیریت شعب",
    href: "/about/duties",
    external: true,
  },
  {
    label: "چارت ادارات ستادی و مدیریت شعب",
    href: "https://www.postbank.ir/web/guest/%DA%86%D8%A7%D8%B1%D8%AA-%D8%A7%D8%AF%D8%A7%D8%B1%D8%A7%D8%AA",
    external: true,
  },
] as const;

export default function AboutPage() {
  return (
    <SiteShell>
      <Breadcrumb items={[{ label: "درباره ما" }]} />
      <section className="about-hero container">
        <div className="about-hero-copy">
          <h1>
            بانکی با راه‌های
            <br />
            <em>نزدیک‌تر برای ارتباط</em>
          </h1>
          <p>
            پست بانک ایران خدمات بانکی را در مسیرهای حضوری و دیجیتال در دسترس
            قرار می‌دهد این صفحه دریچه‌ای برای شناخت تاریخچه، مأموریت و مسیرهای
            ارتباط با بانک است
          </p>
          <div className="about-actions">
            <Link className="button button-primary" href="/branches">
              پیدا کردن شعبه
            </Link>
          </div>
        </div>
        <div className="about-hero-image">
          <img
            src="/images/hero-branch.png"
            alt="نمای مفهومی از یک شعبه بانک"
          />
        </div>
      </section>

      <section className="about-story">
        <div className="container about-story-layout">
          <div className="about-story-heading">
            {/* <p>تاریخچه پست بانک ایران / مسیر تحول و توسعه</p> */}

            <h2>
              از آغاز پست مالی
              <br />
              تا بانکداری توسعه‌ای و دیجیتال
            </h2>

            <p>
              مروری بر مهم‌ترین رویدادهای شکل‌گیری و توسعه پست بانک ایران؛ از
              نخستین پیشنهاد ایجاد پست مالی در سال ۱۳۶۲ تا تثبیت جایگاه بانک
              به‌عنوان بانک توسعه‌ای و تخصصی حوزه فناوری اطلاعات و ارتباطات کشور
              در سال ۱۳۹۵.
            </p>
          </div>

          <div className="about-timeline">
            {historyEvents.map((event) => (
              <div className="timeline-item" key={event.year}>
                <span className="timeline-year">{event.year}</span>

                <div>
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-resources">
        <div className="container">
          <div className="about-resource-grid">
            {resources.map(({ title, text, href, icon: Icon }) => (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="about-resource"
                key={title}
              >
                <span className="about-resource-icon">
                  <Icon size={26} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
                <span>مطالعه در سایت رسمی </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-[#f5faf6]" id="subsidiaries" dir="rtl">
        <div className="container py-10">
          <div className="mb-6 flex items-center gap-3 text-[#006339]">
            <Building2 size={26} />
            <h2 className="text-2xl font-black">شرکت‌های زیرمجموعه</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#e0eae3] bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#075b35]">همگام</h3>
              <p className="mt-2 text-sm text-slate-500">
                اطلاعات تکمیلی و لینک رسمی شرکت پس از تأیید اضافه خواهد شد.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e0eae3] bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#075b35]">
                صندوق رفاه آتیه
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                اطلاعات تکمیلی و لینک رسمی صندوق پس از تأیید اضافه خواهد شد.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="management-links" dir="rtl">
        <div className="container">
          <div className="mb-6 flex items-center gap-3 text-[#006339]">
            <UsersRound size={26} />
            <h2 className="text-2xl font-black">
              اطلاعات مدیران و ساختار سازمانی
            </h2>
          </div>
          <p className="mb-6 text-sm text-slate-600">
            صفحه اعضای هیئت‌مدیره در همین سایت ایجاد شده است؛ سایر مسیرها فعلاً
            به وب‌سایت رسمی بانک متصل هستند.
          </p>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {managementLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#e2ebe5] bg-white px-5 py-4 text-sm font-semibold text-[#17482e] transition hover:border-[#8ec7a5] hover:bg-[#f7fcf8]"
              >
                <span>{item.label}</span>
                <ExternalLink
                  size={16}
                  className="shrink-0"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* <section className="about-access">
        <div className="container about-access-inner">
          <div>
            <MapPin size={28} />
            <h2>خدمات نزدیک به شما</h2>
            <p>
              برای مراجعه حضوری، شهر و شعبه را در صفحه شعب و باجه‌ها انتخاب
              کنید؛ برای کارهای روزمره هم سامانه‌های غیرحضوری در دسترس‌اند.
            </p>
          </div>
          <div>
            <Link href="/branches" className="button button-white">
              شعب و باجه‌ها{" "}
            </Link>
            <Link href="/products" className="button button-outline">
              محصولات و سامانه‌ها <ArrowLeft size={17} />
            </Link>
          </div>
        </div>
      </section> */}
    </SiteShell>
  );
}
