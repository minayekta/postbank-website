import { PollDemo } from "@/components/interaction-center";
import { Breadcrumb } from "@/components/shared/app-breadcrumb";
import { SiteShell } from "@/components/site-shell";
import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "مشارکت الکترونیکی" };
export default function Page() {
  return (
    <SiteShell>
      <Breadcrumb items={[{ label: "مشارکت الکترونیکی" }]} />
      <section className="page-section legacy-page-wrap">
        <div className="container">
          <div className="legacy-page-grid">
            <article className="legacy-page-card" key="0">
              <h2>نظرسنجی آنلاین</h2>
              <p>اطلاعات و شرایط رسمی این بخش پس از تأیید محتوا تکمیل می‌شود</p>
            </article>
            <article className="legacy-page-card" key="1">
              <h2>مشارکت و تصمیم‌گیری الکترونیک</h2>
              <p>اطلاعات و شرایط رسمی این بخش پس از تأیید محتوا تکمیل می‌شود</p>
            </article>
            <article className="legacy-page-card" key="2">
              <h2>سند نهادینه‌سازی مشارکت الکترونیکی</h2>
              <p>اطلاعات و شرایط رسمی این بخش پس از تأیید محتوا تکمیل می‌شود</p>
            </article>
            <article className="legacy-page-card" key="3">
              <h2>مردمی‌سازی یارانه‌ها</h2>
              <p>اطلاعات و شرایط رسمی این بخش پس از تأیید محتوا تکمیل می‌شود</p>
            </article>
          </div>
          <PollDemo />
          <div className="legacy-page-paths">
            <h2>مسیرهای مرتبط</h2>
            <div>
              <Link className="legacy-quick-link" href="/contact" key="0">
                ارسال دیدگاه از مسیر ارتباط با ما{" "}
              </Link>
              <Link className="legacy-quick-link" href="/support" key="1">
                درخواست و پشتیبانی{" "}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
