import { ChevronLeft } from "lucide-react";

type Category = { id: string; title: string; count: number };
type Props = {
  categories: Category[];
  active: string;
  onChange: (id: string) => void;
};

export function DutiesSidebar({ categories, active, onChange }: Props) {
  return (
    <nav
      aria-label="دسته‌بندی اسناد"
      className="grid gap-1.5 rounded-2xl border border-[var(--line,#e2ebe6)] bg-white p-2 sm:p-3"
    >
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          aria-pressed={active === category.id}
          onClick={() => onChange(category.id)}
          className={`relative flex min-h-14 w-full items-center gap-3 rounded-xl px-3 py-3 text-right text-sm leading-6 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[var(--green,#0a754f)] ${active === category.id ? "bg-[var(--mist,#eef5f1)] font-bold text-[var(--green-dark,#075b40)]" : "text-[var(--navy,#112c43)] hover:bg-slate-50"}`}
        >
          {active === category.id && (
            <span className="absolute inset-y-3 right-0 w-0.5 rounded-full bg-[var(--green,#0a754f)]" />
          )}
          {/* <Folder
            size={19}
            strokeWidth={1.7}
            className="shrink-0 text-[var(--green,#0a754f)]"
            aria-hidden="true"
          /> */}
          <span className="flex-1 p-1">{category.title}</span>

          <ChevronLeft size={14} className="shrink-0" aria-hidden="true" />
        </button>
      ))}
    </nav>
  );
}
