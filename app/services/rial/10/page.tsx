import { SiteShell } from "@/components/site-shell";
import { DepositDetails } from "@/features/deposits/DepositDetails";
import data from "@/features/deposits/current-account.json";

export const metadata = { title: "انواع سپرده‌ها | پست بانک ایران" };

export default function DepositPage() {
  return <SiteShell><DepositDetails data={data} /></SiteShell>;
}
