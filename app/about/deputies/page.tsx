import { Breadcrumb } from "@/components/shared/app-breadcrumb";
import { SiteShell } from "@/components/site-shell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "معاونین مدیرعامل | پست بانک ایران",
  description: "معرفی معاونین مدیرعامل پست بانک ایران",
};

const deputies = [
  {
    name: "محمد نصیری دهقان",
    role: "معاون فناوری اطلاعات",
    tag: "فناوری اطلاعات",
    tone: "green",
    image:
      "https://www.postbank.ir/documents/39857/8152166/%D9%85%D8%AD%D9%85%D8%AF+%D9%86%D8%B5%DB%8C%D8%B1%DB%8C+%D8%AF%D9%87%D9%82%D8%A7%D9%86.jpg/01f364b3-edea-89de-0aca-d8ef02210b1b?t=1774417202772",
  },
  {
    name: "بهروز جعفر خانی",
    role: "معاون اعتباری و بین‌الملل",
    tag: "امور اعتباری",
    tone: "blue",
    image:
      "https://www.postbank.ir/documents/39857/8152166/jafar-khani.jpg/16d94cb4-5a9f-7566-4f74-a78baa37ad15?t=1766303383911",
  },
  {
    name: "حمید قیطاسوند",
    role: "معاون سازمان و برنامه‌ریزی",
    tag: "برنامه‌ریزی",
    tone: "gold",
    image:
      "https://www.postbank.ir/documents/39857/8152166/gheytasvand.jpg/4ebef6a4-f211-217c-6cb3-c5702087a8ee?t=1766303383725",
  },
  {
    name: "ناصر فاتحی",
    role: "معاون توسعه سرمایه انسانی و پشتیبانی",
    tag: "سرمایه انسانی",
    tone: "purple",
    image:
      "https://www.postbank.ir/documents/39857/8152166/fatahi.jpg/eabd7512-5aa1-35be-a45d-5a90055247dd?t=1766303384117",
  },
  {
    name: "محسن خواجه‌پور",
    role: "معاون مالی و سرمایه‌گذاری",
    tag: "مالی و سرمایه‌گذاری",
    tone: "teal",
    image:
      "https://www.postbank.ir/documents/39857/8152166/%D9%85%D8%AD%D8%B3%D9%86+%D8%AE%D9%88%D8%A7%D8%AC%D9%87+%D9%BE%D9%88%D8%B1+-+%D9%85%D8%B9%D8%A7%D9%88%D9%86+%D9%85%D8%A7%D9%84%DB%8C+%D9%88+%D8%B3%D8%B1%D9%85%D8%A7%DB%8C%D9%87+%DA%AF%D8%B0%D8%A7%D8%B1%DB%8C.jpg/27e6f1dc-a280-6584-985d-ab271cb90b77?t=1793444435804",
  },
] as const;

type Deputy = (typeof deputies)[number];

const colors = {
  green: {
    surface: "bg-[#eaf5ee]",
    tag: "bg-[#e6f4e9] text-[#16784e]",
    line: "bg-[#75b795]",
  },
  blue: {
    surface: "bg-[#edf3fa]",
    tag: "bg-[#e8f1fb] text-[#3675ad]",
    line: "bg-[#8cb8df]",
  },
  gold: {
    surface: "bg-[#faf5eb]",
    tag: "bg-[#faf0df] text-[#a17b39]",
    line: "bg-[#d5b47d]",
  },
  purple: {
    surface: "bg-[#f3f0f9]",
    tag: "bg-[#eeeafb] text-[#7665a6]",
    line: "bg-[#afa1d5]",
  },
  teal: {
    surface: "bg-[#eaf5f4]",
    tag: "bg-[#e5f4f1] text-[#258477]",
    line: "bg-[#80bdb5]",
  },
};

function DeputyCard({ deputy }: { deputy: Deputy }) {
  const color = colors[deputy.tone];

  return (
    <article
      className="
        group flex h-full w-full flex-col
        overflow-hidden rounded-[20px]
        border border-[#e5eae7] bg-white
        shadow-[0_6px_24px_rgba(23,55,41,0.045)]
        transition-all duration-300
        hover:-translate-y-1
        hover:border-[#cbded2]
        hover:shadow-[0_18px_42px_rgba(23,55,41,0.10)]
      "
    >
      {/* تصویر پرتره */}
      <div
        className={`
          relative aspect-[4/3.5] w-full
          overflow-hidden ${color.surface}
        `}
      >
        <img
          src={deputy.image}
          alt={`تصویر ${deputy.name}`}
          loading="lazy"
          decoding="async"
          className="
            block h-full w-full
            object-cover object-top
            transition-transform duration-500
            group-hover:scale-[1.035]
          "
        />
      </div>

      {/* اطلاعات */}
      <div
        className="
          flex flex-1 flex-col
          items-center px-5 pb-6 pt-5
          text-center
        "
      >
        {/* <span className={`mb-4 h-[3px] w-9 rounded-full ${color.line}`} /> */}

        <h2
          className="
            m-0 text-[18px] font-extrabold
            leading-8 text-[#173e32]
          "
        >
          {deputy.name}
        </h2>

        <p
          className="
            mb-0 mt-2 min-h-[52px]
            text-[13px] font-medium
            leading-[26px] text-[#6b7c73]
          "
        >
          {deputy.role}
        </p>

        <span
          className={`
            mt-auto inline-flex min-h-8
            items-center justify-center
            rounded-full px-4 py-1.5
            text-[11px] font-bold
            ${color.tag}
          `}
        >
          {deputy.tag}
        </span>
      </div>
    </article>
  );
}

export default function DeputiesPage() {
  return (
    <SiteShell>
      <main dir="rtl" className="min-h-[65vh] bg-[#fbfcfa]">
        <div className="container">
          <Breadcrumb
            items={[
              { label: "درباره ما", href: "/about" },
              { label: "معاونین مدیرعامل" },
            ]}
          />

          <section
            aria-labelledby="deputies-title"
            className="pb-14 pt-7 md:pb-20 md:pt-10"
          >
            <header className="mb-10 text-center">
              <h1
                id="deputies-title"
                className="
                  m-0 text-[28px] font-black
                  text-[#173e32] md:text-[36px]
                "
              >
                معاونین مدیرعامل
              </h1>

              <p
                className="
                  mx-auto mb-0 mt-3 max-w-xl
                  text-[13px] leading-8
                  text-[#788a80]
                "
              >
                آشنایی با معاونین مدیرعامل پست بانک ایران و حوزه‌های مسئولیت
                آن‌ها
              </p>
            </header>

            <div
              className="
                mx-auto flex max-w-[1080px]
                flex-wrap justify-center
                gap-5 md:gap-6
              "
            >
              {deputies.map((deputy) => (
                <div
                  key={deputy.name}
                  className="
                    w-full
                    sm:w-[calc((100%-24px)/2)]
                    lg:w-[calc((100%-48px)/3)]
                  "
                >
                  <DeputyCard deputy={deputy} />
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </SiteShell>
  );
}
