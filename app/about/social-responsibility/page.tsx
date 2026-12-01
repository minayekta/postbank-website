import AboutStatementPage from "@/app/about/components/about-statement-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "بیانیه مسئولیت اجتماعی | پست‌بانک ایران",
  description: "مشاهده بیانیه مسئولیت اجتماعی پست‌بانک ایران",
};

export default function Page() {
  return <AboutStatementPage kind="social" />;
}
