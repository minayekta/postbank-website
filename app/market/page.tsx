import { Breadcrumb } from "@/components/shared/app-breadcrumb";
import { SiteShell } from "@/components/site-shell";
import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "اطلاعات بازار" };
export default function Page() {
  return (
    <SiteShell>
      <Breadcrumb items={[{ label: "اطلاعات بازار" }]} />
      {/* <PageIntro
        eyebrow="پست بانک ایران / خدمات و اطلاعات"
        title="داده‌های مهم بانکی، در یک نقطه"
        description="نرخ ارز، سود سپرده و قیمت سهام برای پیگیری آسان‌تر."
      /> */}
      <section className="page-section legacy-page-wrap">
        <div className="container">
          <div className="legacy-page-grid">
            <article className="legacy-page-card" key="0">
              <h2>نرخ روزانه ارز</h2>
              <p>
                اطلاعات و شرایط رسمی این بخش پس از تأیید محتوا تکمیل می‌شود.
              </p>
            </article>
            <article className="legacy-page-card" key="1">
              <h2>آرشیو نرخ ارز</h2>
              <p>
                اطلاعات و شرایط رسمی این بخش پس از تأیید محتوا تکمیل می‌شود.
              </p>
            </article>
            <article className="legacy-page-card" key="2">
              <h2>نرخ سود سپرده‌ها</h2>
              <p>
                اطلاعات و شرایط رسمی این بخش پس از تأیید محتوا تکمیل می‌شود.
              </p>
            </article>
            <article className="legacy-page-card" key="3">
              <h2>قیمت سهام بانک</h2>
              <p>
                اطلاعات و شرایط رسمی این بخش پس از تأیید محتوا تکمیل می‌شود.
              </p>
            </article>
            <article className="legacy-page-card" key="4">
              <h2>گزارش‌های بازار سرمایه</h2>
              <p>
                اطلاعات و شرایط رسمی این بخش پس از تأیید محتوا تکمیل می‌شود.
              </p>
            </article>
          </div>
          <div className="legacy-page-paths">
            <h2>مسیرهای مرتبط</h2>
            <div>
              <Link
                className="legacy-quick-link"
                href="https://saham.postbank.ir/"
                key="0"
              >
                امور سهامداران{" "}
              </Link>
              <Link
                className="legacy-quick-link"
                href="/services/category/currency"
                key="1"
              >
                خدمات ارزی{" "}
              </Link>
              <Link
                className="legacy-quick-link"
                href="/services/category/rial"
                key="2"
              >
                خدمات ریالی{" "}
              </Link>
            </div>
          </div>
          {/* <p className="legacy-verify-note">
            این بخش نمونه طراحی و ساختار اطلاعات است؛ برای خدمات عملیاتی،
            داده‌های زنده و ارسال درخواست باید به سامانه‌های رسمی و تأییدشده
            بانک متصل شود.
          </p>
          <DemoNote /> */}
        </div>
      </section>
    </SiteShell>
  );
}
