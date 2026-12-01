import { FileText, ArrowLeft } from "lucide-react";

type Props = { title: string; url: string };

export function DocumentRow({ title, url }: Props) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${title}، مشاهده فایل PDF در پنجره جدید`} className="group flex min-h-14 items-center gap-3 rounded-xl px-3 py-2.5 text-[var(--navy,#112c43)] transition-colors duration-200 hover:bg-[var(--mist,#eef5f1)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--green,#0a754f)] sm:px-4">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#f0f5f1] text-[var(--green,#0a754f)]"><FileText size={18} strokeWidth={1.7} aria-hidden="true" /></span>
      <span className="min-w-0 flex-1 text-sm font-medium leading-7">{title}</span>
      <span dir="ltr" className="text-[10px] font-medium text-slate-500">PDF</span>
      <ArrowLeft size={17} aria-hidden="true" className="shrink-0 text-[var(--green,#0a754f)] transition-transform duration-200 group-hover:-translate-x-1 motion-reduce:transform-none" />
    </a>
  );
}
