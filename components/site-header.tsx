"use client";

import { officialLinks } from "@/lib/official-links";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Eye, LayoutGrid, Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import AccessibilityModal from "./accessibility/AccessibilityModal";

const navigation = [
  {
    label: "خدمات",
    href: "/services",
    children: [
      { label: "خدمات ارزی", href: "/services/category/currency" },
      { label: "خدمات ریالی", href: "/services/category/rial" },
      { label: "خدمات شناسنامه‌دار", href: "/services/category/identified" },
      { label: "خدمات ویژه", href: "/services/category/special" },
      { label: " سپرده‌ها", href: "/services/rial/10" },
      { label: "ماشین حساب", href: "/loan-calculator" },
    ],
  },
  {
    label: "محصولات",
    href: "/products",
    children: [
      { label: "همپا", href: "https://hampa.postbank.ir/" },
      { label: "اینترنت بانک", href: "https://mobile.pb724.com/netway/index" },
      { label: "همتا", href: "/" },
      { label: "خانه سبز", href: "https://hampa.postbank.ir/" },
    ],
  },
  {
    label: "اخبار",
    href: "/news",
    children: [
      { label: "اخبار بانک", href: "/news" },
      { label: "اطلاعیه‌ها", href: "/news?category=اطلاعیه‌ها" },
      { label: "مزایده و مناقصه", href: "/tenders" },
      { label: "گالری تصاویر", href: "/gallery" },
      { label: "کتابخانه الکترونیکی", href: "/about/electronic-library" },
      {
        label: "نشریه الکترونیک",
        href: "/about/electronic-journal",
      },
    ],
  },
  {
    label: "درباره ما",
    href: "/about",
    children: [
      { label: "معرفی بانک", href: "/about" },
      { label: "شرکت‌های زیرمجموعه", href: "/about#subsidiaries" },
      { label: "اطلاعات تماس مدیران", href: "/about#management-links" },
      { label: "اعضای هیئت‌مدیره", href: "/about/board-members" },
      { label: "معاونین مدیرعامل", href: "/about/deputies" },
      { label: "مدیران ستادی", href: "/about/staff-managers" },
      { label: "مدیران استان ها", href: "/managers-of-provinces" },
      { label: "امور سهامداران", href: "https://saham.postbank.ir/" },
      { label: "شعب و باجه‌ها", href: "/branches" },
      { label: "ارتباط با ما", href: "/contact" },
    ],
  },
  {
    label: "شعب ",
    href: "/branches",
  },
  { label: " خانه سبز", href: "https://green.postbank.ir/" },
  { label: "اینترنت بانک", href: "https://mobile.pb724.com/netway/index" },
  { label: "همراه بانک", href: "https://hampa.postbank.ir/" },

  // { label: "میز خدمت", href: "/e-desk" },
  // { label: "شفافیت", href: "/transparency" },
  // { label: "محاسبه‌گر اقساط تسهیلات", href: "/loan-calculator" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const quickRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveDropdown(null);
        setMenuOpen(false);
        setSearchOpen(false);
        setAccessOpen(false);
        setQuickOpen(false);
      }
    };
    const onOutside = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node))
        setActiveDropdown(null);
      if (quickRef.current && !quickRef.current.contains(event.target as Node))
        setQuickOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onOutside);
    };
  }, []);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTop, setSearchTop] = useState(12);
  const headerRef = useRef<HTMLElement>(null);

  // Position the search drawer in the viewport, including when the page is scrolled.
  useEffect(() => {
    if (!searchOpen) return;
    const positionSearch = () => {
      const rect = headerRef.current?.getBoundingClientRect();
      const bottom = rect?.bottom ?? 0;
      // When the header has scrolled out of view, keep search visible at the top.
      setSearchTop(
        bottom > 0 && bottom < window.innerHeight - 70 ? bottom + 8 : 12,
      );
    };
    positionSearch();
    window.addEventListener("scroll", positionSearch, { passive: true });
    window.addEventListener("resize", positionSearch);
    return () => {
      window.removeEventListener("scroll", positionSearch);
      window.removeEventListener("resize", positionSearch);
    };
  }, [searchOpen]);
  const [query, setQuery] = useState("");
  const [accessOpen, setAccessOpen] = useState(false);
  const [quickOpen, setQuickOpen] = useState(false);
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  function submitSearch(event: FormEvent) {
    event.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setMenuOpen(false);
    }
  }
  return (
    <>
      <div
        dir="rtl"
        className="mx-auto grid min-h-[38px] w-[min(1400px,calc(100%-24px))] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 md:gap-4"
      >
        {/* سمت راست: دسترس‌پذیری */}
        <div className="flex min-w-0 items-center justify-start">
          <button
            type="button"
            onClick={() => setAccessOpen((v) => !v)}
            aria-expanded={accessOpen}
            aria-controls="accessibility-panel"
            aria-label="تنظیمات دسترس‌پذیری برای کم‌بینایان"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-1.5 py-1 font-bold hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
          >
            <Eye size={17} aria-hidden="true" />
            <span className="hidden sm:inline">نسخه ویژه کم‌بینایان</span>
          </button>
        </div>

        {/* وسط: لینک‌ها */}
        <nav
          aria-label="پیوندهای نوار بالا"
          className="flex items-center justify-center gap-2 whitespace-nowrap text-[10px] sm:gap-3 sm:text-[11px]"
        >
          <Link href="/about" className="hidden hover:text-[#006339] sm:inline">
            درباره ما
          </Link>

          <span className="hidden text-slate-300 sm:inline">|</span>

          <Link
            href="/participation"
            className="hidden hover:text-[#006339] md:inline"
          >
            روابط عمومی
          </Link>

          <span className="hidden text-slate-300 md:inline">|</span>

          <Link href="/contact" className="font-semibold hover:text-[#006339]">
            ارتباط با ما
          </Link>
        </nav>

        {/* سمت چپ: شعار سال و پرچم */}
        <div
          dir="ltr"
          className="flex min-w-0 items-center justify-start gap-1.5 overflow-hidden"
        >
          <span
            role="img"
            aria-label="پرچم ایران"
            className="inline-flex h-[12px] w-[19px] shrink-0 flex-col overflow-hidden rounded-[2px] border border-black/5 shadow-sm"
          >
            <span className="h-1/3 bg-[#239f40]" />
            <span className="h-1/3 bg-white" />
            <span className="h-1/3 bg-[#da0000]" />
          </span>

          <span
            dir="rtl"
            className="min-w-0 truncate text-[9px] font-bold text-[#006339] sm:text-[10px] lg:text-[11px]"
          >
            اقتصاد مقاومتی در سایه وحدت ملی و امنیت ملی
          </span>
        </div>
      </div>

      <div className="relative z-20 bg-[#f1f3f2]" dir="rtl">
        <div className="mx-auto grid w-[min(1400px,calc(100%-32px))] grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)_minmax(0,1fr)] items-center gap-2 md:gap-5">
          {" "}
          <Link
            href="/"
            aria-label="پست بانک ایران - صفحه اصلی"
            className="flex min-w-0 items-center justify-start  pl-2 md:pl-6"
          >
            <img
              src="/images/logo-postbank.svg"
              alt="لوگوی پست بانک ایران"
              className="h-[28px] w-[148px] object-contain object-right md:h-[54px] md:w-[130px]"
            />
          </Link>
          <div className="flex min-w-0 flex-col items-center justify-center gap-1 text-center">
            <p className="m-0 text-[16px] font-black leading-[1.5] text-[#006339]">
              پست بانک ایران، پیشگام در اقتصاد دیجیتال
            </p>
            <span
              aria-hidden="true"
              className="block h-[2px] w-[58%] max-w-44 -rotate-2 rounded-full bg-gradient-to-r from-transparent via-[#e91d42] to-transparent"
            />
          </div>
          <div className="relative flex w-[165px] items-end justify-center  md:w-[190px]">
            <img
              src="/images/user-supplied-flag-accent.png"
              alt=""
              className="absolute bottom-0 left-0 z-0 h-[48px] w-[130px] object-contain"
            />

            <img
              src="/images/leadership-header.png"
              alt="تصاویر سازمانی"
              className="relative z-10 h-[75px] w-[115px] object-contain"
            />
          </div>
        </div>
      </div>
      <header ref={headerRef} className="site-header">
        <div className="container header-inner">
          <Link
            href="/"
            className="brand mobile-only-brand"
            aria-label="صفحه اصلی پست بانک ایران"
          >
            <img
              src="/images/logo-postbank.svg"
              width="55"
              height="42"
              alt="لوگوی پست بانک ایران"
            />
            <span className="brand-type">
              <strong>پست بانک ایران</strong>
            </span>
          </Link>
          <nav
            ref={navRef}
            className={`primary-nav ${menuOpen ? "is-open" : ""}`}
            aria-label="منوی اصلی"
          >
            {navigation.map((item) => (
              <div
                className={`nav-item ${item.children ? "has-dropdown" : ""} ${activeDropdown === item.label ? "is-expanded" : ""}`}
                key={item.label}
                onMouseEnter={() => {
                  if (
                    window.matchMedia("(min-width: 1001px) and (hover: hover)")
                      .matches
                  )
                    setActiveDropdown(item.children ? item.label : null);
                }}
                onMouseLeave={() => {
                  if (
                    window.matchMedia("(min-width: 1001px) and (hover: hover)")
                      .matches
                  )
                    setActiveDropdown(null);
                }}
              >
                <div className="nav-main-row">
                  <Link
                    href={item.href}
                    className={
                      item.label.trim() === "خانه سبز"
                        ? "pb-header-service pb-header-service--green"
                        : item.label.trim() === "اینترنت بانک"
                          ? "pb-header-service pb-header-service--internet"
                          : item.label.trim() === "همراه بانک"
                            ? "pb-header-service pb-header-service--mobile"
                            : undefined
                    }
                    onClick={() => {
                      setMenuOpen(false);
                      setActiveDropdown(null);
                    }}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      type="button"
                      className="nav-dropdown-toggle"
                      aria-label={`نمایش زیرمنوی ${item.label}`}
                      aria-expanded={activeDropdown === item.label}
                      onClick={() =>
                        setActiveDropdown((v) =>
                          v === item.label ? null : item.label,
                        )
                      }
                    >
                      <ChevronDown size={14} />
                    </button>
                  )}
                </div>
                {item.children && (
                  <div
                    className={`nav-dropdown ${"mega" in item && item.mega ? "nav-mega" : ""}`}
                    data-open={activeDropdown === item.label}
                  >
                    <div className="nav-dropdown-grid">
                      {item.children.map((child, index) => (
                        <Link
                          key={`${item.label}-${child.label}-${child.href}`}
                          href={child.href}
                          style={
                            { "--item-order": index } as React.CSSProperties
                          }
                          onClick={() => {
                            setMenuOpen(false);
                            setActiveDropdown(null);
                          }}
                        >
                          <span>{child.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <Link
              className="mobile-nav-contact"
              href="/contact"
              onClick={() => setMenuOpen(false)}
            >
              ارتباط با ما
            </Link>
          </nav>
          <div className="header-actions">
            <button
              className="icon-button search-toggle"
              aria-label="جستجو"
              aria-expanded={searchOpen}
              aria-controls="header-search-drawer"
              onClick={() => {
                setSearchOpen((prev) => !prev);
                setActiveDropdown(null);
                setQuickOpen(false);
              }}
            >
              <Search size={20} />
            </button>
            <div className="relative" ref={quickRef}>
              <button
                type="button"
                className="header-cta inline-flex items-center gap-2"
                aria-expanded={quickOpen}
                aria-haspopup="menu"
                aria-controls="site-quick-links"
                aria-label="باز کردن منوی دسترسی سریع"
                onClick={() => setQuickOpen((v) => !v)}
              >
                <LayoutGrid size={17} aria-hidden="true" />
                {/* <ChevronDown size={14} aria-hidden="true" /> */}
              </button>
              {quickOpen && (
                <div
                  id="site-quick-links"
                  role="menu"
                  className="absolute left-0 top-full z-50 mt-2 w-[240px] rounded-2xl border border-[#deebe3] bg-white p-2 shadow-xl"
                  dir="rtl"
                >
                  <a
                    href={officialLinks.internetBank}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setQuickOpen(false)}
                    className="block rounded-xl px-3 py-2 text-sm hover:bg-green-50"
                  >
                    اینترنت بانک
                  </a>
                  <Link
                    href="/e-desk"
                    onClick={() => setQuickOpen(false)}
                    className="block rounded-xl px-3 py-2 text-sm hover:bg-green-50"
                  >
                    میز خدمت
                  </Link>
                  <Link
                    href="/products/green-house"
                    onClick={() => setQuickOpen(false)}
                    className="block rounded-xl px-3 py-2 text-sm hover:bg-green-50"
                  >
                    خانه سبز
                  </Link>
                  <Link
                    href="/products/hampa"
                    onClick={() => setQuickOpen(false)}
                    className="block rounded-xl px-3 py-2 text-sm hover:bg-green-50"
                  >
                    همراه بانک
                  </Link>
                  <Link
                    href="/branches"
                    onClick={() => setQuickOpen(false)}
                    className="block rounded-xl px-3 py-2 text-sm hover:bg-green-50"
                  >
                    شعب و باجه‌ها
                  </Link>
                </div>
              )}
            </div>
            <button
              className="icon-button menu-toggle"
              aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
              aria-expanded={menuOpen}
              onClick={() => {
                setMenuOpen(!menuOpen);
                setActiveDropdown(null);
              }}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>
      {/* {accessOpen && <AccessibilityPanel close={() => setAccessOpen(false)} />} */}
      {/* {accessOpen && <AccessibilityPanel close={() => setAccessOpen(false)} />} */}
      <AccessibilityModal
        open={accessOpen}
        onClose={() => setAccessOpen(false)}
      />
      <AnimatePresence initial={false}>
        {searchOpen && (
          <motion.div
            key="header-search-drawer"
            id="header-search-drawer"
            initial={reduceMotion ? { height: 0 } : { height: 0, opacity: 0 }}
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={reduceMotion ? { height: 0 } : { height: 0, opacity: 0 }}
            transition={{
              height: {
                duration: reduceMotion ? 0 : 0.4,
                ease: [0.22, 1, 0.36, 1],
              },
              opacity: {
                duration: reduceMotion ? 0 : 0.2,
              },
            }}
            style={{ top: searchTop }}
            className="fixed inset-x-0 z-[1000] w-full overflow-hidden border border-[#e2ece6] bg-white shadow-[0_20px_50px_rgba(0,45,25,0.14)]"
          >
            <form
              onSubmit={submitSearch}
              role="search"
              dir="rtl"
              className="mx-auto flex w-[min(1100px,calc(100%-32px))] items-center gap-3 py-4 md:py-5"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-[#dce8e1] bg-transparent px-3 py-2.5 transition-colors outline-none  focus:outline-none focus:ring-0">
                <Search
                  size={19}
                  className="shrink-0 text-[#006339]"
                  aria-hidden="true"
                />

                <input
                  autoFocus
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="نام خدمت، محصول یا خبر را جستجو کنید..."
                  aria-label="جستجوی سایت"
                  className="min-w-0 flex-1 border-0 bg-transparent text-right text-sm text-[#173c2b] outline-none placeholder:text-gray-400"
                />

                <button
                  type="submit"
                  aria-label="اجرای جستجو"
                  className="shrink-0 rounded-l text-xs font-bold text-[#006339] transition-colors hover:bg-[#004d2c]"
                >
                  <Search size={20} aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="بستن جستجو"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
