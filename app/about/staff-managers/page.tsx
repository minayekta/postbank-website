import { SiteShell } from "@/components/site-shell";
import { unitGroups } from "@/features/staff-managers/data";
import { Building2, ChevronDown } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "مدیران ستادی | پست بانک ایران",
  description: "معرفی معاونت‌ها، مدیریت‌ها و واحدهای ستادی پست بانک ایران",
};

export default function StaffManagersPage() {
  return (
    <SiteShell>
      <main dir="rtl" className="min-h-screen bg-[#FAFBF9]">
        <section
          className="mx-auto max-w-7xl px-5 py-4 sm:px-8 lg:px-12"
          aria-label="فهرست مجموعه‌های ستادی"
        >
          <h1 className="mb-4 text-2xl font-extrabold text-[#173F30] sm:text-3xl">
            مدیران ستادی
          </h1>

          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2 lg:gap-5">
            {unitGroups.map((group) => (
              <details
                key={group.title}
                className="
                  group overflow-hidden rounded-[24px]
                  border border-[#E4EBE5] bg-white
                  shadow-[0_8px_30px_rgba(17,61,45,0.045)]
                  transition-[border-color,box-shadow]
                  duration-220
                  hover:border-[#BFD8C8]
                  open:border-[#BFD8C8]
                  open:shadow-[0_16px_45px_rgba(17,61,45,0.09)]
                  [interpolate-size:allow-keywords]
                  [&::details-content]:h-0
                  [&::details-content]:overflow-hidden
                  [&::details-content]:opacity-0
                  [&::details-content]:transition-[height,opacity,content-visibility]
                  [&::details-content]:duration-500
                  [&::details-content]:ease-[cubic-bezier(0.22,1,0.36,1)]
                  [&::details-content]:[transition-behavior:allow-discrete]
                  [&[open]::details-content]:h-auto
                  [&[open]::details-content]:opacity-100
                  motion-reduce:[&::details-content]:transition-none
                "
              >
                <summary
                  className="
                    flex cursor-pointer list-none items-center
                    gap-4 px-5 py-6 marker:hidden sm:px-6
                    focus-visible:outline-2
                    focus-visible:outline-offset-[-3px]
                    focus-visible:outline-[#087C51]
                    [&::-webkit-details-marker]:hidden
                  "
                >
                  <span
                    className="
                      flex size-12 shrink-0 items-center
                      justify-center rounded-2xl
                      bg-[#EAF5EE] text-[#16784E]
                      transition-colors duration-500
                      group-open:bg-[#087C51]
                      group-open:text-white
                    "
                  >
                    <Building2
                      size={22}
                      aria-hidden="true"
                      className="
                        transition-transform duration-500
                        group-open:scale-110
                        motion-reduce:transition-none
                      "
                    />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-bold leading-7 text-[#173F30] sm:text-lg">
                      {group.title}
                    </span>

                    <span className="mt-1 block text-xs text-[#78877D]">
                      {group.departments.length.toLocaleString("fa-IR")} واحد
                      زیرمجموعه
                    </span>
                  </span>

                  <span
                    className="
                      flex size-9 shrink-0 items-center
                      justify-center rounded-full
                      bg-[#F3F6F3] text-[#48715A]
                      transition-[transform,background-color,color]
                      duration-500
                      ease-[cubic-bezier(0.22,1,0.36,1)]
                      group-open:rotate-180
                      group-open:bg-[#EAF5EE]
                      group-open:text-[#087C51]
                      motion-reduce:transition-none
                    "
                  >
                    <ChevronDown size={18} aria-hidden="true" />
                  </span>
                </summary>

                <div
                  className="
                    -translate-y-2
                    border-t border-[#EDF1ED]
                    px-4 pb-4 pt-3 sm:px-5 sm:pb-5
                    transition-transform duration-500
                    ease-[cubic-bezier(0.22,1,0.36,1)]
                    group-open:translate-y-0
                    motion-reduce:transition-none
                  "
                >
                  <ul className="space-y-2">
                    {group.departments.map((department) => (
                      <li key={department.slug}>
                        <Link
                          href={`/about/staff-managers/${department.slug}`}
                          className="
                            flex items-center justify-between
                            gap-3 rounded-xl px-3 py-3
                            text-sm leading-7 text-[#42594A]
                            transition-colors duration-220
                            hover:bg-[#F1F7F2]
                            hover:text-[#087C51]
                            focus-visible:bg-[#F1F7F2]
                            focus-visible:outline-2
                            focus-visible:outline-[#087C51]
                          "
                        >
                          <span>{department.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            ))}
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
