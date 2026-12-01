"use client";

import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { provinceGallery } from "./province-data";

const PER_PAGE = 12;
function normalizePersian(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[ًٌٍَُِّْ]/g, "")
    .replace(/\s+/g, " ");
}

export default function ProvinceGallery() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const filtered = useMemo(() => {
    const q = normalizePersian(search);
    if (!q) return provinceGallery;
    return provinceGallery.filter((item) =>
      normalizePersian(`${item.name} ${item.landmark}`).includes(q),
    );
  }, [search]);
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const displayed = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  function setQuery(value: string) {
    setSearch(value);
    setPage(1);
  }
  function moveTo(nextPage: number) {
    if (nextPage < 1 || nextPage > pages) return;
    setPage(nextPage);
  }

  return (
    <main dir="rtl" className="relative isolate min-h-screen overflow-hidden px-[3.7%] pt-[104px] pb-[100px] text-[#075b44] bg-[radial-gradient(ellipse_at_52%_38%,#fff_0%,#fafaf9_46%,#f6f7f6_100%)] min-[1600px]:px-[max(4%,calc((100vw-1600px)/2))] max-[800px]:px-[18px] max-[800px]:pt-[90px] max-[800px]:pb-[95px] max-[540px]:px-[14px] max-[540px]:pt-[85px] max-[540px]:pb-[82px]">
      <div className="pointer-events-none absolute top-0 left-0 z-0 h-[172px] w-[52%] opacity-80 [&_svg]:block [&_svg]:h-full [&_svg]:w-full max-[540px]:w-[90%]" aria-hidden="true">
        <svg viewBox="0 0 600 160" preserveAspectRatio="none">
          <path
            d="M0 107 Q75 20 149 83 T297 72 T469 56 T600 80 V160 H0Z"
            fill="#cce8df"
            opacity=".55"
          />
          <path
            d="M0 140 Q65 65 132 118 T295 90 T470 93 T600 104 V160 H0Z"
            fill="#a9d9ca"
            opacity=".45"
          />
          <path
            d="M0 105 Q140 62 260 75 T600 100"
            fill="none"
            stroke="#d4b471"
            strokeWidth="1.3"
          />
        </svg>
      </div>

      <div className="pointer-events-none absolute top-[27px] left-[14%] z-[1] flex h-[80px] w-[58px] items-end justify-evenly rounded-t-[6px] border-4 border-[#95cbbb] bg-[#dbefe8] px-[4px] pt-[5px] opacity-[.34] [clip-path:polygon(0_17%,50%_0,100%_17%,100%_100%,0_100%)] [&_span]:h-[62px] [&_span]:w-[7px] [&_span]:rounded-t-[8px] [&_span]:border-2 [&_span]:border-[#62ad9a]" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      {/* In accordance with the reference image: no top-right title or logo. */}
      <section
        className="relative z-[2] mx-auto max-w-[1540px]"
        aria-label="فهرست مدیریت شعب استان‌ها و مناطق"
      >
        <div className="mx-auto mb-[43px] flex justify-center max-[800px]:mb-[31px]">
          <div className="flex h-[59px] w-[min(610px,100%)] items-center gap-[10px] rounded-[99px] border border-[#e2e2e2] bg-[rgba(255,255,255,.92)] px-[27px] shadow-[0_9px_14px_#142e2420,0_1px_4px_#183b2b14] max-[540px]:h-[52px] max-[540px]:px-[19px] [&_input]:min-w-0 [&_input]:flex-1 [&_input]:w-full [&_input]:border-0 [&_input]:bg-transparent [&_input]:text-right [&_input]:text-[17px] [&_input]:font-medium [&_input]:text-[#084d3b] [&_input]:outline-none [&_input]:placeholder:text-[#999] max-[540px]:[&_input]:text-[15px]">
            <input
              value={search}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجوی استان ..."
              aria-label="جستجوی نام استان یا بنای تاریخی"
              autoComplete="off"
            />
            {search ? (
              <button
                className="flex cursor-pointer border-0 bg-transparent text-[#62776b]"
                type="button"
                onClick={() => setQuery("")}
                aria-label="پاک کردن جستجو"
              >
                <X size={19} />
              </button>
            ) : (
              <Search
                size={25}
                aria-hidden="true"
                className="shrink-0 text-[#075b44]"
              />
            )}
          </div>
        </div>

        {displayed.length > 0 ? (
          <div className="grid grid-cols-6 gap-x-[20px] gap-y-[25px] [direction:rtl] max-[1250px]:grid-cols-4 max-[1250px]:gap-[24px] max-[800px]:grid-cols-3 max-[800px]:gap-[14px] max-[540px]:grid-cols-2 max-[540px]:gap-x-[12px] max-[540px]:gap-y-[14px]">
            {displayed.map((province) => (
              <Link
                key={province.slug}
                href={`/managers-of-provinces/${province.slug}`}
                className="group relative block min-w-0 aspect-[.66] overflow-hidden rounded-[110px_110px_53px_53px/100px_100px_45px_45px] border-[1.5px] border-[#eeeeed] bg-[#fdfdfd] text-[#075b44] no-underline shadow-[0_5px_9px_#00000018,0_16px_20px_#12281c0a] outline-offset-[5px] transition-[transform,box-shadow] duration-[220ms] ease-[ease] hover:-translate-y-[7px] hover:shadow-[0_14px_28px_#123c2b24] focus-visible:-translate-y-[7px] focus-visible:shadow-[0_14px_28px_#123c2b24] max-[540px]:rounded-[90px_90px_37px_37px/83px_83px_35px_35px] motion-reduce:transition-none"
                aria-label={`مشاهده مدیریت شعب ${province.name}`}
              >
                <div className="absolute top-[5px] right-[5px] bottom-[25%] left-[5px] overflow-hidden rounded-t-[105px_96px] bg-[#d6eaf5]">
                  <Image
                    src={`/images/provinces/gallery/${province.slug}.webp`}
                    alt={`تصویر نمادین ${province.landmark} در ${province.name}`}
                    fill
                    sizes="(max-width: 540px) 48vw, (max-width: 800px) 30vw, (max-width: 1200px) 24vw, 15vw"
                    className="object-cover object-center transition-transform duration-[400ms] ease-[ease] group-hover:scale-[1.04] motion-reduce:transition-none"
                    priority={
                      province.slug === "tehran" || province.slug === "isfahan"
                    }
                  />
                </div>
                <div className="absolute right-0 bottom-0 left-0 flex h-[33%] flex-col items-center justify-center gap-[9px] rounded-[52%_52%_0_0/28%_28%_0_0] bg-[linear-gradient(180deg,rgba(255,255,255,.97)_0%,#fbfbfb_64%,#f6f6f6_100%)] px-[5px] pt-[12px] pb-[10px] text-center [&_h2]:m-0 [&_h2]:text-[clamp(13px,1.25vw,20px)] [&_h2]:leading-[1.35] [&_h2]:font-extrabold [&_h2]:text-[#07533f] max-[1250px]:[&_h2]:text-[17px] max-[800px]:[&_h2]:text-[15px] max-[540px]:[&_h2]:text-[14px]">
                  <h2>{province.name}</h2>
                  <span className="grid h-[39px] w-[39px] shrink-0 place-items-center rounded-full bg-[#e0ebe6] text-[#056347] transition-[background,transform] duration-200 ease-[ease] group-hover:-translate-x-[3px] group-hover:bg-[#c7e2d5] max-[800px]:h-[34px] max-[800px]:w-[34px] motion-reduce:transition-none" aria-hidden="true"></span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="grid min-h-[380px] place-items-center text-center text-[#64756d]">
            استانی با این نام پیدا نشد. عبارت دیگری را جستجو کنید.
          </div>
        )}

        {pages > 1 && (
          <nav className="mx-auto mt-[28px] flex items-center justify-center gap-[26px] [direction:rtl] max-[540px]:mt-[24px] [&>button]:grid [&>button]:h-[44px] [&>button]:w-[44px] [&>button]:cursor-pointer [&>button]:place-items-center [&>button]:rounded-full [&>button]:border [&>button]:border-[#d5dfdb] [&>button]:bg-[#f9faf9] [&>button]:text-[#075b44] [&>button]:shadow-[0_2px_5px_#0000000b] [&>button:disabled]:cursor-not-allowed [&>button:disabled]:opacity-[.28]" aria-label="صفحه‌بندی استان‌ها">
            <button
              type="button"
              onClick={() => moveTo(page - 1)}
              disabled={page === 1}
              aria-label="صفحه قبل"
            >
              <ChevronRight size={25} />
            </button>
            <div className="flex items-center gap-[22px]">
              {Array.from({ length: pages }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  className={`h-[13px] w-[13px] cursor-pointer rounded-full border border-[#bfc5c2] bg-[#c8cccc] p-0 ${page === index + 1 ? "border-[#006949] bg-[#006949]" : ""}`}
                  onClick={() => moveTo(index + 1)}
                  aria-label={`صفحه ${index + 1}`}
                  aria-current={page === index + 1 ? "page" : undefined}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => moveTo(page + 1)}
              disabled={page === pages}
              aria-label="صفحه بعد"
            >
              <ChevronLeft size={25} />
            </button>
          </nav>
        )}
      </section>
      <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-0 h-[145px] w-full [&_svg]:block [&_svg]:h-full [&_svg]:w-full" aria-hidden="true">
        <svg viewBox="0 0 1400 150" preserveAspectRatio="none">
          <path
            d="M0 109 Q155 43 310 102 T635 103 T960 86 T1400 97 V150 H0Z"
            fill="#c4e4d9"
            opacity=".7"
          />
          <path
            d="M0 118 Q185 80 300 123 T590 115 T975 123 T1400 91 V150 H0Z"
            fill="#a6d4c6"
            opacity=".48"
          />
          <path
            d="M0 100 Q120 65 265 112 T500 115 M870 128 Q1150 77 1400 101"
            stroke="#d4ac57"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
      </div>
    </main>
  );
}
