import { Breadcrumb } from "@/components/shared/app-breadcrumb";
import { DemoNote } from "@/components/shared/demo-note";
import { SiteShell } from "@/components/site-shell";
import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "راهنمای دسترس‌پذیری" };
export default function Page() {
  return (
    <SiteShell>
      <Breadcrumb items={[{ label: "راهنمای دسترس‌پذیری" }]} />
      {/* <PageIntro
        eyebrow="پست بانک ایران / خدمات و اطلاعات"
        title="این سایت، برای همه"
        description=""
      /> */}
      <section className="page-section legacy-page-wrap">
        <div className="container">
          <div className="legacy-page-grid">
            <article className="legacy-page-card" key="0">
              <span className="legacy-card-no">01</span>
              <h2>رفتن به محتوای اصلی با لینک پرش</h2>
              <p>
                اطلاعات و شرایط رسمی این بخش پس از تأیید محتوا تکمیل می‌شود.
              </p>
            </article>
            <article className="legacy-page-card" key="1">
              <span className="legacy-card-no">02</span>
              <h2>تنظیم اندازه فونت از دکمه دسترس‌پذیری</h2>
              <p>
                اطلاعات و شرایط رسمی این بخش پس از تأیید محتوا تکمیل می‌شود.
              </p>
            </article>
            <article className="legacy-page-card" key="2">
              <span className="legacy-card-no">03</span>
              <h2>فعال‌کردن حالت کنتراست بیشتر</h2>
              <p>
                اطلاعات و شرایط رسمی این بخش پس از تأیید محتوا تکمیل می‌شود.
              </p>
            </article>
            <article className="legacy-page-card" key="3">
              <span className="legacy-card-no">04</span>
              <h2>پشتیبانی از حرکت کمتر با تنظیمات دستگاه</h2>
              <p>
                اطلاعات و شرایط رسمی این بخش پس از تأیید محتوا تکمیل می‌شود.
              </p>
            </article>
            <article className="legacy-page-card" key="4">
              <span className="legacy-card-no">05</span>
              <h2>ساختار راست‌به‌چپ و زبان فارسی</h2>
              <p>
                اطلاعات و شرایط رسمی این بخش پس از تأیید محتوا تکمیل می‌شود.
              </p>
            </article>
          </div>
          <div className="legacy-page-paths">
            <h2>مسیرهای مرتبط</h2>
            <div>
              <Link className="legacy-quick-link" href="/contact" key="0">
                گزارش مشکل دسترس‌پذیری{" "}
              </Link>
            </div>
          </div>
          <DemoNote />
        </div>
      </section>
    </SiteShell>
  );
}
