type JournalCardProps = {
  title: string;
  url: string;
  cover: string;
  color?: string;
};

export function JournalCard({
  title,
  url,
  cover,
  color = "#07543d",
}: JournalCardProps) {
  const light = /cover-(01|03|05|08)\.svg$/.test(cover);
  return (
    <a
      href={url}
      download
      aria-label={`دریافت ${title}`}
      title={title}
      className="group flex items-center justify-center rounded-[24px]  p-3 outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 sm:p-6"
    >
      <div className="relative aspect-[3/4] w-full max-w-[240px] [perspective:1400px]">
        <div
          style={{ backgroundColor: color }}
          className="absolute inset-0 translate-y-2 rounded-md shadow-[0_12px_20px_rgba(15,23,42,0.22)]"
        />
        <div className="absolute inset-x-1 bottom-0 top-1 translate-y-1 rounded-md border border-slate-300 bg-[repeating-linear-gradient(0deg,#e2e8f0_0px,#fff_1px,#fff_3px)]" />
        <div className="absolute inset-0 overflow-hidden rounded-md bg-[#faf9f5] p-5">
          <div aria-hidden="true" className="mt-12 space-y-2">
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className="h-px bg-slate-200" />
            ))}
          </div>
        </div>
        <div
          style={{ backgroundColor: color }}
          className="absolute inset-0 overflow-hidden rounded-md [transform-origin:right_center] [backface-visibility:hidden] transition-transform duration-700 ease-in-out group-hover:[transform:rotateY(42deg)] group-focus-visible:[transform:rotateY(42deg)] motion-reduce:!transform-none motion-reduce:transition-none"
        >
          <img
            src={cover}
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full object-fill"
          />
          <img
            src="/images/journals/logo.svg"
            alt=""
            className="absolute right-4 top-3 size-9 rounded-full bg-white p-1 object-contain sm:size-11"
          />
          <h2
            style={{ color: light ? "#103e32" : "#ffffff" }}
            className="absolute inset-x-4 top-[23%] text-right text-xs font-extrabold leading-relaxed sm:text-base sm:leading-7"
          >
            {title}
          </h2>
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-2 bg-gradient-to-l from-black/35 via-white/30 to-black/10"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1 bg-black/20"
          />
        </div>
      </div>
    </a>
  );
}
