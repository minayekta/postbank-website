import LoanCalculator from "@/components/loan-calculator";
import { SiteShell } from "@/components/site-shell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "محاسبه‌گر اقساط تسهیلات | پست بانک ایران",
  description: "محاسبه آزمایشی سقف تسهیلات، اقساط و مدت بازپرداخت",
};

export default function LoanCalculatorPage() {
  return (
    <SiteShell>
      <LoanCalculator />
    </SiteShell>
  );
}
