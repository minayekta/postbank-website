import { JournalCard } from "./JournalCard";
import journals from "../data/journals.json";

const colors = ["#f3eee5", "#183449", "#eee5d5", "#10483e", "#f4eee5", "#14605a", "#233e5b", "#eae5d9"];

export function JournalCatalog() {
  return (
    <section dir="rtl" className="mx-auto w-full max-w-7xl px-4 pb-20 pt-10 sm:px-8 lg:px-10">
      <h1 className="sr-only">نشریه الکترونیک</h1>
      <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {journals.map((journal, index) => <JournalCard key={journal.id} title={journal.title} url={journal.url} color={colors[index % 8]} cover={`/images/editorial/cover-${String(index % 8 + 1).padStart(2, "0")}.svg`} />)}
      </div>
    </section>
  );
}
