"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import groups from "../data/duties.json";
import { DutiesSidebar } from "./DutiesSidebar";
import { DocumentRow } from "./DocumentRow";

const normalize = (value: string) => value.replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[\s\u200c]+/g, "").trim();
const categories = groups.map(({ id, title, items }) => ({ id, title, count: items.length }));
const allItems = groups.flatMap((group) => group.items);
const pageSize = 8;

export function DutiesCatalog() {
  const [active, setActive] = useState(groups[0].id);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const group = groups.find((item) => item.id === active) ?? groups[0];
  const term = normalize(query);
  const items = term ? allItems.filter((item) => normalize(item.title).includes(term)) : group.items;
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const visible = items.slice((page - 1) * pageSize, page * pageSize);

  return (
    <section className="mx-auto w-full max-w-[1216px] px-4 py-8 sm:px-6 lg:py-10">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="!m-0 text-xl font-black leading-relaxed text-[var(--navy,#112c43)] lg:text-2xl">شرح وظایف ادارات ستادی و مدیریت شعب استان و مناطق</h1>
        <div className="flex h-11 w-full shrink-0 items-center gap-2 rounded-xl border border-[var(--line,#e2ebe6)] bg-white px-3 transition-colors focus-within:border-[var(--green,#0a754f)] sm:w-64">
          <Search size={18} className="shrink-0 text-[var(--green,#0a754f)]" aria-hidden="true" />
          <input type="search" aria-label="جستجوی نام اداره در تمام اسناد" value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="جستجوی نام اداره..." className="w-full min-w-0 bg-transparent text-sm outline-none [&::-webkit-search-cancel-button]:hidden" />
          {query && <button type="button" aria-label="پاک کردن جستجو" onClick={() => { setQuery(""); setPage(1); }} className="grid size-7 shrink-0 place-items-center rounded-md text-slate-500 hover:bg-slate-100"><X size={16} /></button>}
        </div>
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-6">
        <DutiesSidebar categories={categories} active={active} onChange={(id) => { setActive(id); setQuery(""); setPage(1); }} />
        <div className="min-w-0 rounded-2xl border border-[var(--line,#e2ebe6)] bg-white p-2 sm:p-3">
          <div aria-live="polite" className="flex items-center justify-between gap-3 border-b border-[var(--line,#e2ebe6)] px-3 py-3">
            <span className="text-sm font-bold text-[var(--navy,#112c43)]">{term ? "نتایج جستجو" : group.title}</span>
            <span className="shrink-0 text-xs text-slate-500">{items.length.toLocaleString("fa-IR")} سند</span>
          </div>
          <div className="divide-y divide-[var(--line,#e2ebe6)]">
            {visible.map((item) => <DocumentRow key={item.id} title={item.title} url={item.url} />)}
            {!visible.length && <p className="!m-0 px-4 py-12 text-center text-sm text-slate-500">سندی با این عنوان یافت نشد.</p>}
          </div>
          {totalPages > 1 && <div className="flex flex-wrap items-center justify-center gap-2 border-t border-[var(--line,#e2ebe6)] pt-3" aria-label="صفحه‌بندی اسناد">
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => <button key={number} type="button" aria-current={page === number ? "page" : undefined} onClick={() => setPage(number)} className={`grid size-9 place-items-center rounded-lg border text-sm transition-colors focus-visible:outline-2 focus-visible:outline-[var(--green,#0a754f)] ${page === number ? "border-[var(--green,#0a754f)] bg-[var(--green,#0a754f)] text-white" : "border-[var(--line,#e2ebe6)] text-[var(--navy,#112c43)] hover:bg-[var(--mist,#eef5f1)]"}`}>{number.toLocaleString("fa-IR")}</button>)}
          </div>}
        </div>
      </div>
    </section>
  );
}
