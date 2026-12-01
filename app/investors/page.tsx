import { SampleChart } from "@/components/sample-chart";
import { Breadcrumb } from "@/components/shared/app-breadcrumb";
import { DemoNote } from "@/components/shared/demo-note";
import { SiteShell } from "@/components/site-shell";
import { ArrowLeft, ExternalLink, FileText, LineChart } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "امور سهامداران" };
export default function InvestorsPage() {
  return (
    <SiteShell>
      <Breadcrumb items={[{ label: "امور سهامداران" }]} />

      <section className="page-section page-tone">
        <div className="container investor-layout">
          <div className="investor-chart-panel">
            <div className="investor-panel-title">
              <LineChart size={23} />
              <div>
                <h2>نمای نمودار سهام</h2>
                <p>
                  پیش‌نمایش قالب نمودار؛ برای نسخه نهایی باید منبع معتبر و زمان
                  به‌روزرسانی داده مشخص شود.
                </p>
              </div>
            </div>
            <SampleChart />
          </div>
          <div className="investor-side">
            <div className="info-panel">
              <FileText color="#0a754f" />
              <h3>گزارش‌ها و اطلاعیه‌ها</h3>
              <p>
                در نسخه نهایی، گزارش‌های منتشرشده و اسناد تأییدشده بانک در این
                بخش قرار می‌گیرند
              </p>
              <Link href="/news" className="text-link">
                مرور اطلاعیه‌ها <ArrowLeft size={16} />
              </Link>
            </div>
            <div className="info-panel">
              <ExternalLink color="#0a754f" />
              <h3>سامانه سهامداران</h3>
              <p>
                جایگاه راهنمای ورود و پیوند رسمی سامانه سهامداران پس از تأیید
                نشانی و محتوای آن
              </p>
            </div>
          </div>
        </div>
      </section>
      <div className="container">
        <DemoNote />
      </div>
    </SiteShell>
  );
}
