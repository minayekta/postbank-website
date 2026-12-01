import books from "../data/books.json";
import { BookCard } from "./BookCard";

const themes = [7,1,2,3,8,6,3,6,2,1,6,1,5,4,5,4,3,5];
const colors = ["#f3eee5", "#183449", "#eee5d5", "#10483e", "#f4eee5", "#14605a", "#233e5b", "#eae5d9"];

export function LibraryCatalog() {
  return (
    <section dir="rtl" aria-labelledby="library-title" className="mx-auto w-full max-w-7xl px-4 pb-20 pt-10 sm:px-8 lg:px-10">
      <h1 id="library-title" className="sr-only">کتابخانه الکترونیکی</h1>
      <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {books.map((book,index) => {
          const theme = themes[index] ?? (index % 8) + 1;
          return <BookCard key={book.id} title={book.title} url={book.url} cover={`/images/editorial/cover-${String(theme).padStart(2,"0")}.svg`} color={colors[theme-1]} />;
        })}
      </div>
    </section>
  );
}
