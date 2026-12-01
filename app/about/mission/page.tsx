import type { Metadata } from "next";
import AboutStatementPage from "../components/about-statement-page";

export const metadata: Metadata = {
  title: "بیانیه مأموریت | پست‌بانک ایران",
  description: "مشاهده بیانیه مأموریت پست‌بانک ایران",
};

export default function Page() {
  return <AboutStatementPage kind="mission" />;
}
