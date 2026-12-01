import { Breadcrumb } from "@/components/shared/app-breadcrumb";
import { SiteShell } from "@/components/site-shell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "اعضای هیئت‌مدیره | پست بانک ایران",
  description: "معرفی اعضای هیئت‌مدیره پست بانک ایران",
};

const boardMembers = [
  {
    name: "حمید بنائیان",
    role: "عضو هیئت‌مدیره و مدیرعامل",
    tag: "مدیرعامل",
    tone: "green",
    image:
      "https://www.postbank.ir/documents/39857/53355/modiramel.jpg/e040ad74-72d5-dfaf-e853-4f5697fdb95a?t=1766299030151",
  },
  {
    name: "سید اصغر جلیلی‌نیا",
    role: "رئیس هیئت‌مدیره",
    tag: "ریاست هیئت‌مدیره",
    tone: "blue",
    image:
      "https://www.postbank.ir/documents/39857/53355/jalili+%281%29.jpg/3e83d855-3aad-bf64-9530-7da748ef10df?t=1766302696122",
  },
  {
    name: "فرهاد بهمنی",
    role: "عضو هیئت‌مدیره",
    tag: "هیئت‌مدیره",
    tone: "gold",
    image:
      "https://www.postbank.ir/documents/39857/53355/bahmani.jpg/00362728-878d-6db3-3047-97a8455a6364?t=1766302696217",
  },
] as const;

type BoardMember = (typeof boardMembers)[number];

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
};

function MemberCard({
  member,
  priority = false,
}: {
  member: BoardMember;
  priority?: boolean;
}) {
  const color = colors[member.tone];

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
      {/* تصویر با ارتفاع یکسان */}
      <div
        className={`
          relative h-[250px] w-full
          overflow-hidden ${color.surface}
          sm:h-[270px]
        `}
      >
        <img
          src={member.image}
          alt={`تصویر ${member.name}`}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="
            block h-full w-full
            object-cover object-top
            transition-transform duration-500
            group-hover:scale-[1.035]
          "
        />
      </div>

      {/* اطلاعات عضو هیئت‌مدیره */}
      <div
        className="
          flex flex-1 flex-col
          items-center px-5 pb-6 pt-5
          text-center
        "
      >
        <h2
          className="
            m-0 text-[18px]
            font-extrabold leading-8
            text-[#173e32]
          "
        >
          {member.name}
        </h2>

        <p
          className="
            mb-0 mt-2 min-h-[52px]
            text-[13px] font-medium
            leading-[26px] text-[#6b7c73]
          "
        >
          {member.role}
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
          {member.tag}
        </span>
      </div>
    </article>
  );
}

export default function BoardMembersPage() {
  return (
    <SiteShell>
      <main dir="rtl" className="min-h-[65vh] bg-[#fbfcfa]">
        <div className="container">
          <Breadcrumb
            items={[
              { label: "درباره ما", href: "/about" },
              { label: "اعضای هیئت‌مدیره" },
            ]}
          />

          <section
            aria-labelledby="board-members-heading"
            className="pb-14 pt-7 md:pb-20 md:pt-10"
          >
            <header className="mb-10 text-center">
              <h1
                id="board-members-heading"
                className="
                  m-0 text-[28px] font-black
                  text-[#173e32]
                  md:text-[36px]
                "
              >
                اعضای هیئت‌مدیره
              </h1>

              <p
                className="
                  mx-auto mb-0 mt-3
                  max-w-xl text-[13px]
                  leading-8 text-[#788a80]
                "
              >
                آشنایی با اعضای هیئت‌مدیره پست بانک ایران و مسئولیت‌های آن‌ها
              </p>
            </header>

            {/* مدیرعامل - ردیف اول */}
            <div className="mb-6 flex justify-center">
              <div className="w-full max-w-[340px]">
                <MemberCard member={boardMembers[0]} priority />
              </div>
            </div>

            <div
              className="
                mx-auto grid max-w-[704px]
                grid-cols-1
                justify-items-center
                gap-6 sm:grid-cols-2
              "
            >
              {boardMembers.slice(1).map((member) => (
                <div key={member.name} className="w-full max-w-[340px]">
                  <MemberCard member={member} />
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </SiteShell>
  );
}
