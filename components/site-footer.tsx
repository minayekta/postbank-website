"use client";

import {
  CalendarDays,
  ChartNoAxesColumn,
  ChevronDown,
  Eye,
  Info,
  Laptop,
  LayoutGrid,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  PlayCircle,
  Printer,
  Rss,
  ShieldCheck,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import "./site-footer.css";

type FooterLink = {
  label: string;
  href: string;
};

type FooterGroup = {
  title: string;
  icon: typeof Info;
  links: FooterLink[];
};

const footerGroups: FooterGroup[] = [
  {
    title: "روابط عمومی",
    icon: Info,
    links: [
      {
        label: "ارتباط با ما",
        href: "https://www.postbank.ir/web/guest/contact-us",
      },
      {
        label: "اطلاع‌رسانی فعالیت ها",
        href: "https://postbank.ir/Information-activities",
      },
      {
        label: "نشریه الکترونیکی",
        href: "/about/electronic-journal/",
      },
      {
        label: "یادداشت‌ها و مقالات",
        href: "https://postbank.ir/articles",
      },
      {
        label: "سوالات متداول",
        href: "https://postbank.ir/faq",
      },
      {
        label: "بسیج و امور ایثارگران",
        href: "https://www.postbank.ir/basij",
      },
      {
        label: "یک تجربه، یک دیدار",
        href: "https://www.postbank.ir/%DB%8C%DA%A9-%D8%AA%D8%AC%D8%B1%D8%A8%D9%87",
      },
    ],
  },
  {
    title: "پیوندهای عمومی",
    icon: LayoutGrid,
    links: [
      {
        label: "دفتر مقام معظم رهبری",
        href: "https://www.leader.ir/fa",
      },
      {
        label: "نهاد ریاست جمهوری",
        href: "http://president.ir/",
      },
      {
        label: "وزارت ارتباطات و فناوری اطلاعات",
        href: "https://www.ict.gov.ir/",
      },
      {
        label: "وزارت امور اقتصادی و دارایی",
        href: "https://mefa.ir/fa-IR/mefa/1/page/%D8%B5%D9%81%D8%AD%D9%87-%D8%A7%D8%B5%D9%84%DB%8C",
      },
      {
        label: "مرکز اطلاعات مالی وزارت امور اقتصادی و دارایی",
        href: "https://www.fiu.gov.ir/portal",
      },
    ],
  },
  {
    title: "نهادها و سامانه‌های رسمی",
    icon: Laptop,
    links: [
      {
        label: "بانک مرکزی جمهوری اسلامی ایران",
        href: "https://cbi.ir/",
      },
      {
        label: "سامانه انتشار و دسترسی آزاد به اطلاعات",
        href: "https://iranfoia.ir/web/guest/login",
      },
      {
        label: "مرکز مبادله ارز و طلای ایران",
        href: "https://ice.ir/",
      },
      {
        label: "سامانه نظارت مردمی وزارت امور اقتصادی و دارایی",
        href: "https://bazresi.mefa.ir/",
      },
      {
        label: "پایگاه ملی اطلاع‌رسانی قوانین و مقررات کشور",
        href: "https://dotic.ir/",
      },
      {
        label: "سامانه ملی قوانین و مقررات",
        href: "https://qavanin.ir/",
      },
    ],
  },
  {
    title: "سایر موارد",
    icon: ShieldCheck,
    links: [
      {
        label: "الزامات قانونی",
        href: "https://postbank.ir/Legal-requirements",
      },
      {
        label: "اطلاعات عمومی استانداردهای شفافیت",
        href: "https://shafaf.postbank.ir/",
      },
      {
        label: "شفافیت و تعارض منافع",
        href: "https://www.postbank.ir/web/shafaf/taaroz",
      },
      {
        label: "صیانت از مشتریان",
        href: "https://shafaf.postbank.ir/%D8%B5%DB%8C%D8%A7%D9%86%D8%AA",
      },
      {
        label: "مزایده/مناقصه",
        href: "https://postbank.ir/Tender",
      },
      {
        label: "مشاوره الکترونیکی",
        href: "https://postbank.ir/consulting",
      },
      {
        label: "صندوق رفاه و تامین آتیه کارکنان",
        href: "http://sandoghati.postbank.ir/",
      },
      {
        label: "بدهکاران کلان پست بانک",
        href: "https://www.postbank.ir/documents/20121/42184/%D8%A8%D8%AF%D9%87%DA%A9%D8%A7%D8%B1%D8%A7%D9%86.pdf/18b80ff9-f95b-ebe9-2483-d1c8f7c3762e?t=1649579543322&download=true",
      },
      {
        label: "مبارزه با پولشویی و تأمین مالی تروریسم",
        href: "https://www.postbank.ir/fight-against-money-laundering",
      },
    ],
  },
];

const socialLinks = [
  {
    title: "آپارات",
    href: "https://www.aparat.com/result/%D9%BE%D8%B3%D8%AA_%D8%A8%D8%A7%D9%86%DA%A9",
    icon: PlayCircle,
  },
  {
    title: "بله",
    href: "https://ble.ir/join/Zjc0YjkwYj",
    icon: MessageCircle,
  },
  {
    title: "RSS",
    href: "https://www.postbank.ir/archive/-/asset_publisher/QaWz9EWPZTdP/rss",
    icon: Rss,
  },
] as const;

type FooterStats = {
  totalVisits?: number;
  todayVisits?: number;
  onlineUsers?: number;
  lastUpdated?: string;
};

function formatNumber(value?: number) {
  return value === undefined
    ? "—"
    : new Intl.NumberFormat("fa-IR").format(value);
}

function FooterNavigationLink({ item }: { item: FooterLink }) {
  const external =
    item.href.startsWith("https://") || item.href.startsWith("http://");

  const content = (
    <>
      <span>{item.label}</span>

      {/* {external && (
        <ExternalLink
          className="pb-footer-external"
          size={13}
          aria-hidden="true"
        />
      )} */}
    </>
  );

  if (external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="pb-footer-link"
      >
        {content}
        <span className="sr-only">(باز شدن در پنجره جدید)</span>
      </a>
    );
  }

  return (
    <Link href={item.href} className="pb-footer-link">
      {content}
    </Link>
  );
}

export default function SiteFooter({ stats }: { stats?: FooterStats }) {
  const [openGroups, setOpenGroups] = useState<number[]>([]);

  const toggleGroup = (index: number) => {
    setOpenGroups((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index],
    );
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="pb-footer" dir="rtl">
      <div className="pb-footer-decoration" aria-hidden="true" />

      <div className="pb-footer-container">
        <div className="pb-footer-main">
          <div className="pb-footer-brand">
            <Link href="/" className="pb-footer-logo-link mb-12">
              <Image
                src="/images/logo-postbank.svg"
                alt="لوگوی پست بانک ایران"
                width={150}
                height={60}
                className="pb-footer-logo"
              />

              {/* <div className="pb-footer-brand-name">
                <strong>پست بانک ایران</strong>
                <span>پیشرو در اقتصاد دیجیتال</span>
              </div> */}
            </Link>

            {/* <div className="pb-footer-brand-divider" /> */}

            {/* Contact Information */}
            <div className="pb-footer-contact">
              <div className="pb-footer-contact-item">
                <MapPin size={16} />
                <span>تهران، خیابان مطهری، شماره ۲۲۹</span>
              </div>

              <div className="pb-footer-contact-item">
                <Phone size={16} />
                <span>مرکز ارتباطات مردمی:</span>
                <a href="tel:02184284" dir="ltr">
                  02184284
                </a>
              </div>

              <div className="pb-footer-contact-item">
                <Phone size={16} />
                <span>روابط عمومی:</span>
                <a href="tel:02184284" dir="ltr">
                  02184284
                </a>
              </div>

              <div className="pb-footer-contact-item">
                <Mail size={16} />
                <span>کدپستی:</span>
                <span dir="ltr">1587617811</span>
              </div>

              <div className="pb-footer-contact-item">
                <Printer size={16} />
                <span>دورنگار:</span>
                <span dir="ltr">02188540022</span>
              </div>
            </div>

            {/* Social Media */}
            <div
              className="pb-footer-social"
              aria-label="شبکه‌های اجتماعی پست بانک"
            >
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.title}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.title}
                    aria-label={`${social.title} - باز شدن در تب جدید`}
                    className="pb-footer-social-link"
                  >
                    <Icon size={19} strokeWidth={1.8} />
                  </a>
                );
              })}
            </div>
          </div>

          <nav
            className="pb-footer-navigation"
            aria-label="پیوندهای پایین صفحه"
          >
            {footerGroups.map((group, index) => {
              const Icon = group.icon;
              const isOpen = openGroups.includes(index);
              const panelId = `pb-footer-panel-${index}`;

              return (
                <section
                  className={`pb-footer-group ${isOpen ? "is-open" : ""}`}
                  key={group.title}
                >
                  <h2 className="pb-footer-group-heading">
                    <button
                      type="button"
                      className="pb-footer-group-toggle"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleGroup(index)}
                    >
                      <span className="pb-footer-group-title">
                        {/* <Icon size={19} strokeWidth={1.8} /> */}
                        {group.title}
                      </span>

                      <ChevronDown
                        className="pb-footer-group-chevron"
                        size={18}
                      />
                    </button>
                  </h2>

                  <div id={panelId} className="pb-footer-group-links">
                    {group.links.map((item) => (
                      <FooterNavigationLink key={item.href} item={item} />
                    ))}
                  </div>
                </section>
              );
            })}
          </nav>
        </div>

        <div className="pb-footer-meta">
          <div className="pb-footer-stat">
            <Eye size={17} />
            <span>بازدید کل:</span>
            <strong>{formatNumber(stats?.totalVisits)}</strong>
          </div>

          <div className="pb-footer-stat">
            <ChartNoAxesColumn size={17} />
            <span>بازدید امروز:</span>
            <strong>{formatNumber(stats?.todayVisits)}</strong>
          </div>

          <div className="pb-footer-stat">
            <Users size={17} />
            <span>کاربران آنلاین:</span>
            <strong>{formatNumber(stats?.onlineUsers)}</strong>
          </div>

          <div className="pb-footer-stat">
            <CalendarDays size={17} />
            <span>آخرین بروزرسانی:</span>
            <strong>{stats?.lastUpdated || "—"}</strong>
          </div>
          <p>© پست بانک ایران — تمامی حقوق محفوظ است.</p>
        </div>
      </div>
    </footer>
  );
}
