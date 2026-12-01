"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";

const LOAN_MIN = 10_000_000;
const LOAN_MAX = 400_000_000;
const LOAN_STEP = 5_000_000;

const repaymentOptions = [8, 24, 30];

function toFaDigits(value: number | string) {
  return value.toString().replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}

function formatToman(value: number) {
  return new Intl.NumberFormat("fa-IR").format(value);
}

export default function LoanAmountPicker() {
  const [loanAmount, setLoanAmount] = useState(240_000_000);
  const [repaymentIndex, setRepaymentIndex] = useState(1);

  const repaymentMonths = repaymentOptions[repaymentIndex];

  const prevRepayment = () => {
    setRepaymentIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const nextRepayment = () => {
    setRepaymentIndex((prev) =>
      prev < repaymentOptions.length - 1 ? prev + 1 : prev,
    );
  };

  const percent = useMemo(() => {
    return ((loanAmount - LOAN_MIN) / (LOAN_MAX - LOAN_MIN)) * 100;
  }, [loanAmount]);

  return (
    <section className="rounded-[32px] bg-white p-6 shadow-sm ring-1 ring-slate-200 md:p-10">
      <div className="grid gap-10 lg:grid-cols-2">
        {/* مبلغ وام */}
        <div className="space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2 text-right">
              <h3 className="text-2xl font-extrabold text-[#1f3fb7] md:text-3xl">
                میزان وام درخواستی
              </h3>
            </div>

            <div className="text-left">
              <div className="text-3xl font-extrabold text-[#08a6b7] md:text-5xl">
                {toFaDigits(formatToman(loanAmount))}
              </div>
              <div className="mt-1 text-xl font-bold text-[#08a6b7] md:text-2xl">
                تومان
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <input
              type="range"
              min={LOAN_MIN}
              max={LOAN_MAX}
              step={LOAN_STEP}
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="loan-range w-full cursor-pointer appearance-none bg-transparent"
              style={{
                background: `linear-gradient(to left, #13b5c8 0%, #13b5c8 ${percent}%, #e5e7eb ${percent}%, #e5e7eb 100%)`,
              }}
              aria-label="میزان وام درخواستی"
            />

            <div className="flex items-center justify-between text-lg font-medium text-slate-500">
              <span>{toFaDigits("۱۰")} میلیون</span>
              <span>{toFaDigits("۴۰۰")} میلیون</span>
            </div>
          </div>
        </div>

        {/* مدت بازپرداخت */}
        <div className="space-y-6">
          <h3 className="text-right text-2xl font-extrabold text-[#1f3fb7] md:text-3xl">
            مدت بازپرداخت:
          </h3>

          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={nextRepayment}
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#3156e8] text-white shadow-sm transition hover:scale-[1.03]"
              aria-label="مدت بیشتر"
            >
              <ChevronRight size={28} />
            </button>

            <div className="flex min-w-[170px] items-center justify-center rounded-[22px] border border-[#7c92ff] px-8 py-5 text-center shadow-sm">
              <span className="text-3xl font-extrabold text-[#3156e8] md:text-5xl">
                {toFaDigits(repaymentMonths)}
              </span>
              <span className="mr-2 text-2xl font-bold text-[#3156e8] md:text-4xl">
                ماهه
              </span>
            </div>

            <button
              type="button"
              onClick={prevRepayment}
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#3156e8] text-white shadow-sm transition hover:scale-[1.03]"
              aria-label="مدت کمتر"
            >
              <ChevronLeft size={28} />
            </button>
          </div>

          <div className="flex items-center justify-center gap-8 text-lg text-slate-300 md:text-xl">
            {repaymentOptions.map((item, index) => (
              <span
                key={item}
                className={
                  index === repaymentIndex
                    ? "font-bold text-transparent"
                    : "font-medium"
                }
              >
                {toFaDigits(item)} ماهه
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* اینجا بعداً می‌تونی نتیجه محاسبه رو هم نشان بدهی */}
      <div className="mt-10 rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-100">
        <p className="text-right text-sm text-slate-500 md:text-base">
          مبلغ انتخاب‌شده:{" "}
          <span className="font-bold text-[#006339]">
            {toFaDigits(formatToman(loanAmount))} تومان
          </span>
          {" | "}
          مدت بازپرداخت:{" "}
          <span className="font-bold text-[#006339]">
            {toFaDigits(repaymentMonths)} ماه
          </span>
        </p>
      </div>
    </section>
  );
}
