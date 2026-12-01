"use client";

import { useState } from "react";
import longTerm from "./long-term.json";
import shortTerm from "./short-term.json";
import savings from "./savings.json";
import { ArrowLeft, ChevronDown, CreditCard, Laptop, Coins, FileText, Download, MapPin, Wallet } from "lucide-react";
import Link from "next/link";

type DepositData = {
  title: string;
  intro?: string;
  description: string;
  benefits: { title: string; description: string }[];
  sections: { title: string; blocks: { kind: string; items: string[] }[] }[];
  forms: { title: string; url: string }[];
  tabs: { title: string; url: string }[];
  image: string;
};
const tones = ["bg-[#f8eddf] text-[#80532c]", "bg-[#e9eff9] text-[#365a88]", "bg-[#f3eaf5] text-[#79528b]"];
const icons = [CreditCard, Laptop, Coins];
const summaries = ["دریافت دسته‌چک طبق ضوابط بانک", "دسترسی به خدمات بانکی الکترونیکی", "درخواست تسهیلات پس از اعتبارسنجی"];

export function DepositDetails({ data: currentAccount }: { data: DepositData }) {
  const [activeTab, setActiveTab] = useState(0);
  const deposits: DepositData[] = [currentAccount, longTerm, shortTerm, savings];
  const labels = ["قرض‌الحسنه جاری", "سرمایه‌گذاری بلندمدت", "سرمایه‌گذاری کوتاه‌مدت", "قرض‌الحسنه پس‌انداز"];
  const data = deposits[activeTab];
  const introductions = ["حسابی برای مدیریت پرداخت‌ها و دریافت‌ها و استفاده از خدمات بانکی، ویژه اشخاص حقیقی و حقوقی.", "سپرده‌گذاری با هدف سرمایه‌گذاری بلندمدت و دریافت سود.", "سرمایه‌گذاری کوتاه‌مدت با امکان واریز و برداشت.", "پس‌انداز با هدف تعاون عمومی و کمک به نیازمندان."];
  const heroColors = ["bg-[#f3e9dc]", "bg-[#e8eff8]", "bg-[#f3eaf5]", "bg-[#fce8d5]"];
  return (
    <div dir="rtl" className="bg-[#faf9f7] pb-14 text-slate-800">
      <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6">
        <nav aria-label="مسیر صفحه" className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <Link href="/">خانه</Link><span>/</span><Link href="/services">خدمات</Link><span>/</span><Link href="/services/category/rial">خدمات ریالی</Link><span>/</span><span>سپرده‌ها</span>
        </nav>
        <section className={`grid overflow-hidden rounded-3xl md:grid-cols-2 ${heroColors[activeTab]}`}>
          <div className="flex flex-col justify-center p-7 md:p-12">
            <h1 className="text-2xl font-black leading-relaxed text-[#164437] md:text-4xl">{data.title}</h1>
            <p className="mt-4 max-w-lg text-sm leading-8 text-slate-700">{introductions[activeTab]}</p>
          </div>
          <div className="flex min-h-52 items-center justify-center p-6 md:min-h-72">
            {/* Official source image; replace with a local optimized asset if available. */}
            <img src={data.image} alt={data.title} className="max-h-64 w-full rounded-2xl object-contain" />
          </div>
        </section>
        <nav aria-label="انواع سپرده" className="relative mt-4 grid grid-cols-2 gap-2 rounded-2xl border border-slate-200 bg-white p-2 md:grid-cols-4">
          {labels.map((label, i) => <button key={label} type="button" onClick={() => setActiveTab(i)} aria-pressed={i === activeTab} className={`flex items-center justify-center rounded-xl px-3 py-4 text-center text-xs font-bold transition-colors sm:text-sm ${i === activeTab ? "bg-[#006339] text-white" : "text-slate-600 hover:bg-[#f5eee4]"}`}>{label}</button>)}
        </nav>
        <section aria-label="مزایا" className={`mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 ${activeTab === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`} >
          {activeTab === 0 && <div className="rounded-2xl border border-[#e8e1d4] bg-[#fff8eb] p-5"><Wallet className="mb-3 text-[#a87932]" size={26}/><p className="text-sm font-bold">حداقل مبلغ افتتاح حساب</p><p className="mt-2 text-2xl font-black text-[#775326]">۵۰۰٬۰۰۰ <span className="text-sm">ریال</span></p></div>}
          {data.benefits.map((benefit, i) => { const Icon = icons[i] ?? Coins; return <div key={benefit.title} className={`rounded-2xl p-5 ${tones[i % tones.length]}`}><Icon size={26} className="mb-3"/><h2 className="font-bold">{benefit.title}</h2><p className="mt-2 text-xs leading-6">{activeTab === 0 ? summaries[i] ?? benefit.description : benefit.description}</p></div>; })}
        </section>
        <div key={activeTab} className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          <section className="space-y-3">
            <h2 className="mb-4 text-lg font-black">شرایط و مدارک</h2>
            {data.sections.map((section) => <details key={section.title} className="group rounded-xl border border-slate-200 bg-white"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 font-bold text-sm [&::-webkit-details-marker]:hidden"><span>{section.title}</span><ChevronDown size={18} className="shrink-0 text-slate-500 transition-transform group-open:rotate-180"/></summary><div className="space-y-3 border-t border-slate-100 px-5 py-4 text-sm leading-8 text-slate-600">{section.blocks.map((block,i) => block.kind === "list" ? <ul key={i} className="list-disc space-y-2 pr-5">{block.items.map((item,j) => <li key={j}>{item}</li>)}</ul> : <p key={i} className="whitespace-pre-line">{block.items.join("\n")}</p>)}</div></details>)}
            <details className="group rounded-xl border border-slate-200 bg-white"><summary className="flex cursor-pointer list-none items-center justify-between p-4 text-sm font-bold [&::-webkit-details-marker]:hidden">توضیحات کامل و مزایا<ChevronDown size={18} className="group-open:rotate-180"/></summary><div className="space-y-4 border-t border-slate-100 p-5 text-sm leading-8 text-slate-600"><p>{data.description}</p>{data.benefits.filter(b => b.description).map(b => <p key={b.title}>{b.description}</p>)}</div></details>
          </section>
          <aside className="space-y-4">
            {data.forms.length > 0 && <section className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="mb-4 flex items-center gap-2 font-bold"><FileText size={20} className="text-[#006339]"/> فرم‌ها و مستندات</h2><div className="space-y-2">{data.forms.map(form => <a key={form.url} href={form.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-3 rounded-xl bg-[#f7f7f5] p-4 text-sm transition-colors hover:bg-[#f3e9dc]"><span>{form.title}</span><Download size={18} className="shrink-0 text-[#006339]"/></a>)}</div></section>}
            <section className="rounded-2xl bg-[#e8eff8] p-6"><MapPin size={26} className="mb-3 text-[#365a88]"/><h2 className="font-bold">شعب و باجه‌ها</h2><p className="my-3 text-sm leading-7 text-slate-600">برای افتتاح حساب به شعب بانک مراجعه کنید.</p><Link href="/branches" className="inline-flex items-center gap-2 text-sm font-bold text-[#365a88]">مشاهده شعب و باجه‌ها<ArrowLeft size={17}/></Link></section>
          </aside>
        </div>
      </div>
    </div>
  );
}
