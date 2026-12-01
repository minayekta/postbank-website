import AboutStatementPage from "@/app/about/components/about-statement-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "بیانیه چشم‌انداز | پست‌بانک ایران",
  description: "مشاهده بیانیه چشم‌انداز پست‌بانک ایران",
};

export default function Page() {
  return <AboutStatementPage kind="vision" />;
}
