import { Breadcrumb } from "@/components/shared/app-breadcrumb";
import { SiteShell } from "@/components/site-shell";
import {
  MapPin,
  MessageCircle,
  MessagesSquare,
  PlayCircle,
  Rss,
  Share2,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import "./contact.css";

export const metadata: Metadata = {
  title: "ارتباط با ما",
  description: "راه‌های ارتباط با پست بانک ایران",
};

const contactItems = [
  {
    title: "شکایات و درخواست‌ها",
    description:
      "درخواست‌ها، پیشنهادها و شکایات خود را ثبت کرده و از مسیر مربوطه پیگیری کنید",
    action: "ثبت و پیگیری درخواست",
    href: "/services/complaints",
    icon: MessagesSquare,
    tone: "green",
    number: "01",
  },
  {
    title: "مراجعه حضوری",
    description:
      "نزدیک‌ترین شعبه یا باجه پست بانک را پیدا کنید و اطلاعات محل مراجعه را ببینید",
    action: "جستجوی شعب و باجه‌ها",
    href: "/branches",
    icon: MapPin,
    tone: "blue",
    number: "02",
  },
] as const;

const socialLinks = [
  {
    title: "آپارات",
    href: "https://www.aparat.com/result/%D9%BE%D8%B3%D8%AA_%D8%A8%D8%A7%D9%86%DA%A9",
    icon: PlayCircle,
    className: "aparat",
  },
  {
    title: "بله",
    href: "https://ble.ir/join/Zjc0YjkwYj",
    icon: MessageCircle,
    className: "bale",
  },
  {
    title: "RSS",
    href: "https://www.postbank.ir/archive/-/asset_publisher/QaWz9EWPZTdP/rss",
    icon: Rss,
    className: "rss",
  },
] as const;

export default function ContactPage() {
  return (
    <SiteShell>
      <Breadcrumb items={[{ label: "ارتباط با ما" }]} />

      <main className="pb-contact-page" dir="rtl">
        <div className="container">
          <header className="pb-contact-header">
            <h1>
              همیشه در کنار <span>شما هستیم</span>
            </h1>
          </header>

          <section
            className="pb-contact-grid"
            aria-label="روش‌های ارتباط با بانک"
          >
            {contactItems.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.number}
                  href={item.href}
                  className={`pb-contact-card pb-contact-${item.tone}`}
                >
                  <div className="pb-contact-card-top">
                    <div
                      className={`pb-contact-icon pb-contact-icon-${item.tone}`}
                    >
                      <Icon size={25} strokeWidth={1.8} />
                    </div>
                  </div>

                  <div className="pb-contact-card-body">
                    <h2>{item.title}</h2>
                    <p>{item.description}</p>
                  </div>

                  <div className="pb-contact-card-footer">
                    <span>{item.action}</span>
                  </div>
                </Link>
              );
            })}

            {/* Social Media Card */}
            <div className="pb-contact-card pb-contact-gold pb-contact-social-card">
              <div className="pb-contact-card-top">
                <div className="pb-contact-icon pb-contact-icon-gold">
                  <Share2 size={25} strokeWidth={1.8} />
                </div>
              </div>

              <div className="pb-contact-card-body">
                <h2>شبکه‌های اجتماعی</h2>
                <p>
                  برای دنبال کردن اخبار، اطلاعیه‌ها و محتوای رسانه‌ای پست بانک
                  ایران از طریق شبکه‌های اجتماعی با ما همراه باشید
                </p>
              </div>

              <div className="pb-contact-social-links">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.title}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`pb-contact-social-link pb-contact-social-${social.className}`}
                      aria-label={`${social.title} (باز شدن در تب جدید)`}
                      title={social.title}
                    >
                      <Icon size={22} strokeWidth={1.8} />
                      <span>{social.title}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      </main>
    </SiteShell>
  );
}
