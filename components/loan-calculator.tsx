"use client";

import {
  Calculator,
  ChevronDown,
  Coins,
  RotateCcw,
  Table2,
  X,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";

type Plan = {
  id: string;
  title: string;
  description: string;
  annualRate: number;
  depositMultiplier: number;
  maxLoan: number;
  maxRepaymentMonths: number;
};

const PLANS: Plan[] = [
  {
    id: "gharz",
    title: "طرح نیکان",
    description: "مدل آزمایشی طرح نیکان (شرایط و ارقام نمونه)",
    annualRate: 4,
    depositMultiplier: 1.5,
    maxLoan: 3_000_000_000,
    maxRepaymentMonths: 60,
  },
  {
    id: "rural",
    title: "طرح همراهان",
    description: "مدل آزمایشی طرح همراهان (شرایط و ارقام نمونه)",
    annualRate: 8,
    depositMultiplier: 2,
    maxLoan: 5_000_000_000,
    maxRepaymentMonths: 60,
  },
  {
    id: "business",
    title: "طرح یارا",
    description: "مدل آزمایشی طرح یارا (شرایط و ارقام نمونه)",
    annualRate: 15,
    depositMultiplier: 2.5,
    maxLoan: 8_000_000_000,
    maxRepaymentMonths: 60,
  },
  {
    id: "special",
    title: "طرح رحمت",
    description: "مدل آزمایشی طرح رحمت (شرایط و ارقام نمونه)",
    annualRate: 18,
    depositMultiplier: 3,
    maxLoan: 10_000_000_000,
    maxRepaymentMonths: 60,
  },
];

const money = (value: number) => Math.round(value).toLocaleString("fa-IR");

const depositDurationOptions = [1, 3, 6, 12];
const repaymentOptions = [12, 24, 36, 48, 60];

function calculateMonthlyPayment(
  principal: number,
  annualRate: number,
  months: number,
) {
  if (principal <= 0 || months <= 0) return 0;

  const monthlyRate = annualRate / 100 / 12;

  if (monthlyRate === 0) return principal / months;

  return (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
}

function calculateOutstandingBalance(
  principal: number,
  annualRate: number,
  monthlyPayment: number,
  paidMonths: number,
): number {
  if (principal <= 0) return 0;
  if (paidMonths <= 0) return principal;

  const rate = annualRate / 1200;
  if (rate === 0) return Math.max(0, principal - monthlyPayment * paidMonths);

  const factor = Math.pow(1 + rate, paidMonths);
  const balance = principal * factor - monthlyPayment * ((factor - 1) / rate);
  return Math.max(0, balance);
}

export default function LoanCalculator() {
  const [selectedPlan, setSelectedPlan] = useState(PLANS[0].id);
  const [deposit, setDeposit] = useState(500_000_000);
  const [depositMonths, setDepositMonths] = useState(3);
  const [repaymentMonths, setRepaymentMonths] = useState(60);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const plan = PLANS.find((item) => item.id === selectedPlan) ?? PLANS[0];

  const result = useMemo(() => {
    // فرمول آزمایشی:
    // سقف وام = سپرده × ضریب طرح × نسبت مدت سپرده به ۳ ماه
    const estimatedLoan = Math.max(
      0,
      Math.min(
        plan.maxLoan,
        deposit * plan.depositMultiplier * (depositMonths / 3),
      ),
    );

    const monthlyPayment = calculateMonthlyPayment(
      estimatedLoan,
      plan.annualRate,
      repaymentMonths,
    );

    const totalPayment = monthlyPayment * repaymentMonths;
    const totalInterest = Math.max(0, totalPayment - estimatedLoan);

    // محاسبه جدول اقساط مطابق فایل اکسل؛ بدون تغییر متغیر مشترک در زمان رندر.
    // در هر ماه سود روی مانده اصل بدهی در ابتدای همان ماه اعمال می‌شود.
    const monthlyRate = plan.annualRate / 1200;
    const schedule = Array.from({ length: repaymentMonths }, (_, index) => {
      const balanceBefore = calculateOutstandingBalance(
        estimatedLoan,
        plan.annualRate,
        monthlyPayment,
        index,
      );
      const interest = balanceBefore * monthlyRate;
      const principalPayment =
        index === repaymentMonths - 1
          ? balanceBefore
          : Math.min(balanceBefore, Math.max(0, monthlyPayment - interest));
      const payment = principalPayment + interest;
      const balance = Math.max(0, balanceBefore - principalPayment);

      return {
        month: index + 1,
        payment,
        interest,
        principalPayment,
        balance,
      };
    });

    return {
      estimatedLoan,
      monthlyPayment,
      totalPayment,
      totalInterest,
      schedule,
    };
  }, [plan, deposit, depositMonths, repaymentMonths]);

  function reset() {
    setSelectedPlan(PLANS[0].id);
    setDeposit(500_000_000);
    setDepositMonths(3);
    setRepaymentMonths(60);
    dialogRef.current?.close();
  }

  const min = 10_000_000;
  const max = 2_000_000_000;
  const progress = Math.max(
    0,
    Math.min(100, ((deposit - min) / (max - min)) * 100),
  );
  const principalPercent =
    result.totalPayment > 0
      ? (result.estimatedLoan / result.totalPayment) * 100
      : 0;

  return (
    <main dir="rtl" className="bg-[#f8faf9] px-4 py-5 sm:py-7">
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-black text-[#173d30] sm:text-2xl">
              محاسبه‌گر اقساط تسهیلات
            </h1>
          </div>
          <button
            type="button"
            onClick={reset}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-emerald-700"
          >
            <RotateCcw size={15} /> بازنشانی
          </button>
        </header>
        <div className="grid gap-5 rounded-[24px] border border-slate-200/80 bg-white p-4 shadow-sm sm:p-6 lg:grid-cols-[1.15fr_1fr]">
          <section className="min-w-0 space-y-4" aria-label="تنظیمات تسهیلات">
            <div className="flex items-center gap-2 text-[#006339]">
              <Calculator size={19} />
              <h2 className="font-bold">محاسبه تسهیلات</h2>
            </div>
            <div className="grid grid-cols-[1fr_auto] items-end gap-3">
              <label className="block min-w-0 text-xs font-semibold text-slate-600">
                انتخاب طرح تسهیلات
                <span className="relative mt-2 block">
                  <select
                    value={selectedPlan}
                    onChange={(e) => {
                      const next = PLANS.find((p) => p.id === e.target.value);
                      setSelectedPlan(e.target.value);
                      if (next && repaymentMonths > next.maxRepaymentMonths)
                        setRepaymentMonths(
                          Math.max(
                            ...repaymentOptions.filter(
                              (m) => m <= next.maxRepaymentMonths,
                            ),
                          ),
                        );
                    }}
                    className="h-11 w-full appearance-none rounded-xl border border-slate-200 bg-white px-3 pl-8 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    {PLANS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
                  />
                </span>
              </label>
              <div className="flex h-11 flex-col justify-center rounded-xl bg-[#f0f6f2] px-3 text-center">
                <span className="text-[10px] text-slate-500">
                  نرخ سالانه آزمایشی
                </span>
                <strong className="text-sm text-[#006339]">
                  {money(plan.annualRate)}٪
                </strong>
              </div>
            </div>
            <div className="rounded-2xl border border-[#e0e9e3] bg-[#fafcfb] p-4">
              <label
                htmlFor="deposit-amount"
                className="text-xs font-semibold text-slate-600"
              >
                مبلغ سپرده‌گذاری
              </label>
              <div className="mt-1 flex items-center gap-2 rounded-lg focus-within:ring-2 focus-within:ring-emerald-600">
                <input
                  id="deposit-amount"
                  type="text"
                  inputMode="numeric"
                  value={money(deposit)}
                  onChange={(e) => {
                    const raw = e.target.value
                      .replace(/[۰-۹]/g, (c) => String(c.charCodeAt(0) - 1776))
                      .replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 1632))
                      .replace(/[^0-9]/g, "");
                    const n = Number(raw);
                    if (Number.isSafeInteger(n)) setDeposit(Math.max(0, n));
                  }}
                  className="w-full min-w-0 bg-transparent py-1 text-xl font-black tabular-nums text-[#006339] outline-none sm:text-2xl"
                />
                <span className="text-xs text-slate-500">ریال</span>
              </div>
              <input
                type="range"
                dir="rtl"
                min={min}
                max={max}
                step={10_000_000}
                value={Math.max(min, Math.min(max, deposit))}
                onChange={(e) => setDeposit(Number(e.target.value))}
                aria-label="تنظیم مبلغ سپرده‌گذاری"
                style={{
                  background: `linear-gradient(to left,#08784e ${progress}%,#e0e8e3 ${progress}%)`,
                }}
                className="my-3 h-2 w-full cursor-pointer appearance-none rounded-full focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-emerald-700 [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-[#08784e] [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-md [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-[3px] [&::-moz-range-thumb]:border-[#08784e] [&::-moz-range-thumb]:bg-white"
              />
              <div className="flex justify-between text-[11px] text-slate-500">
                <span>۱۰ میلیون ریال</span>
                <span>۲ میلیارد ریال</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[100_000_000, 500_000_000, 1_000_000_000, 2_000_000_000].map(
                  (n) => (
                    <button
                      key={n}
                      type="button"
                      aria-pressed={deposit === n}
                      onClick={() => setDeposit(n)}
                      className={`rounded-lg border px-1 py-2 text-xs transition-colors ${deposit === n ? "border-[#08784e] bg-[#e6f3eb] font-bold text-[#006339]" : "border-slate-200 bg-white text-slate-600 hover:border-emerald-600"}`}
                    >
                      {n >= 1e9
                        ? `${money(n / 1e9)} میلیارد`
                        : `${money(n / 1e6)} میلیون`}
                    </button>
                  ),
                )}
              </div>
            </div>
            <DurationOptions
              label="مدت سپرده‌گذاری (ماه)"
              options={depositDurationOptions}
              value={depositMonths}
              onChange={setDepositMonths}
            />
            <DurationOptions
              label="مدت بازپرداخت (ماه)"
              options={repaymentOptions.filter(
                (m) => m <= plan.maxRepaymentMonths,
              )}
              value={repaymentMonths}
              onChange={setRepaymentMonths}
            />
          </section>
          <section
            className="flex min-w-0 flex-col gap-4 rounded-2xl bg-[#f3f7f4] p-4 sm:p-5"
            aria-label="نتایج محاسبات"
          >
            <div className="flex items-center gap-2 font-bold text-[#006339]">
              <Coins size={20} /> نتایج محاسبات
            </div>
            <div className="rounded-2xl bg-[#07543c] p-4 text-white sm:p-5">
              <p className="text-xs text-emerald-100">
                سقف تقریبی تسهیلات قابل دریافت
              </p>
              <p className="mt-2 text-2xl font-black tabular-nums sm:text-3xl">
                {money(result.estimatedLoan)}{" "}
                <span className="text-xs font-normal">ریال</span>
              </p>
              <div className="my-3 h-px bg-white/20" />
              <p className="text-xs text-emerald-100">مبلغ هر قسط</p>
              <p className="mt-1 text-xl font-bold tabular-nums">
                {money(result.monthlyPayment)}{" "}
                <span className="text-xs font-normal">ریال</span>
              </p>
            </div>
            <div>
              <div className="mb-2 text-xs font-medium text-slate-600">
                ترکیب بازپرداخت
              </div>
              <div
                className="flex h-2.5 overflow-hidden rounded-full bg-slate-200"
                role="img"
                aria-label={`اصل تسهیلات ${money(principalPercent)} درصد`}
              >
                <div
                  className="bg-[#08784e] transition-[width] duration-300 motion-reduce:transition-none"
                  style={{ width: `${principalPercent}%` }}
                />
                <div
                  className="bg-[#c8ac72] transition-[width] duration-300 motion-reduce:transition-none"
                  style={{
                    width: `${result.totalPayment > 0 ? 100 - principalPercent : 0}%`,
                  }}
                />
              </div>
              <div className="mt-2 flex justify-between gap-2 text-[11px] text-slate-600">
                <span className="flex items-center gap-1">
                  <i className="size-2 rounded-full bg-[#08784e]" />
                  اصل تسهیلات
                </span>
                <span className="flex items-center gap-1">
                  <i className="size-2 rounded-full bg-[#c8ac72]" />
                  سود / کارمزد
                </span>
              </div>
            </div>
            <div className="space-y-2 border-t border-slate-200 pt-3">
              <ResultRow title="مجموع بازپرداخت" value={result.totalPayment} />
              <ResultRow
                title="مجموع سود / کارمزد"
                value={result.totalInterest}
              />
            </div>
            <button
              type="button"
              disabled={result.estimatedLoan <= 0}
              onClick={() => dialogRef.current?.showModal()}
              className="mt-auto flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#006339] bg-white px-3 text-sm font-bold text-[#006339] transition-colors hover:bg-emerald-50 disabled:opacity-50"
            >
              <Table2 size={17} /> مشاهده جدول اقساط
            </button>
          </section>
        </div>
      </div>
      <dialog
        ref={dialogRef}
        aria-labelledby="schedule-title"
        className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-24px)] max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white p-0 text-slate-800 shadow-xl backdrop:bg-black/40"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className="flex items-center justify-between border-b border-slate-200 p-4">
          <h2 id="schedule-title" className="font-bold text-[#006339]">
            جدول بازپرداخت اقساط (ریال)
          </h2>
          <button
            type="button"
            aria-label="بستن جدول"
            onClick={() => dialogRef.current?.close()}
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>
        <div className="max-h-[65dvh] overflow-auto">
          <table className="w-full min-w-[670px] text-right text-sm">
            <thead className="sticky top-0 bg-[#eaf6ee] text-[#075b35]">
              <tr>
                {[
                  "قسط",
                  "مبلغ قسط",
                  "سهم اصل وام",
                  "سهم سود",
                  "مانده بدهی",
                ].map((t) => (
                  <th key={t} scope="col" className="p-3">
                    {t}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {result.schedule.map((row) => (
                <tr
                  key={row.month}
                  className="border-b border-slate-100 even:bg-slate-50"
                >
                  {[
                    row.month,
                    row.payment,
                    row.principalPayment,
                    row.interest,
                    row.balance,
                  ].map((n, i) => (
                    <td key={i} className="whitespace-nowrap p-3 tabular-nums">
                      {money(n)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </dialog>
    </main>
  );
}

function DurationOptions({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: number[];
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-xs font-semibold text-slate-600">
        {label}
      </legend>
      <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
        {options.map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={n === value}
            onClick={() => onChange(n)}
            className={`min-h-9 flex-1 rounded-lg text-sm transition-colors focus-visible:ring-2 focus-visible:ring-emerald-700 ${n === value ? "bg-white font-bold text-[#006339] shadow-sm" : "text-slate-600 hover:bg-white/70"}`}
          >
            {money(n)}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function ResultRow({ title, value }: { title: string; value: number }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
      <span className="text-slate-600">{title}</span>
      <strong className="tabular-nums text-[#173f2b]">
        {money(value)} ریال
      </strong>
    </div>
  );
}
