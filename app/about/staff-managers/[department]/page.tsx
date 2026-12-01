import { SiteShell } from "@/components/site-shell";
import { ManagerCard } from "@/features/staff-managers/components/ManagerCard";
import {
  findDepartment,
  getDepartmentContent,
  unitGroups,
} from "@/features/staff-managers/data";
import { ChevronLeft, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ department: string }> };

export function generateStaticParams() {
  return unitGroups.flatMap((group) =>
    group.departments.map((department) => ({ department: department.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const department = findDepartment((await params).department);
  return {
    title: department
      ? `${department.name} | پست بانک ایران`
      : "مدیران ستادی | پست بانک ایران",
  };
}

export default async function DepartmentPage({ params }: Props) {
  const { department: slug } = await params;
  const department = findDepartment(slug);
  if (!department) notFound();

  const { managers } = getDepartmentContent(slug);

  return (
    <SiteShell>
      <main dir="rtl" className="min-h-screen bg-[#fafbf9]">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-8 lg:px-12">
          <nav
            aria-label="مسیر صفحه"
            className="mb-7 flex flex-wrap items-center gap-2 text-xs text-[#718177]"
          >
            <Link href="/" className="hover:text-[#087c51]">
              صفحه اصلی
            </Link>
            <ChevronLeft size={13} aria-hidden="true" />
            <Link href="/about/staff-managers" className="hover:text-[#087c51]">
              مدیران ستادی
            </Link>
            <ChevronLeft size={13} aria-hidden="true" />
            <span aria-current="page">{department.name}</span>
          </nav>

          <header className="mb-8 border-b border-[#e5eae7] pb-5">
            <h1 className="text-2xl font-extrabold leading-relaxed text-[#173f30] sm:text-3xl">
              {department.name}
            </h1>
          </header>

          {managers.length > 0 ? (
            <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {managers.map((manager, index) => (
                <ManagerCard
                  key={`${slug}-${manager.name}-${index}`}
                  manager={manager}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-[20px] border border-[#e5eae7] bg-white p-6 text-sm leading-8 text-[#68736d]">
              <p>اطلاعات مدیران این واحد هنوز ثبت نشده است.</p>
              {department.legacyUrl && (
                <a
                  href={department.legacyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 font-semibold text-[#075e40] hover:text-[#087c51]"
                >
                  مشاهده صفحه رسمی واحد <ExternalLink size={15} />
                </a>
              )}
            </div>
          )}
        </div>
      </main>
    </SiteShell>
  );
}
