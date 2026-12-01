import { SiteShell } from "@/components/site-shell";
import { provinces } from "@/lib/provinces";
import { Building2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "مدیران استان‌ها و مناطق | پست بانک ایران",
  description: "فهرست مدیریت شعب استان‌ها و مناطق پست بانک ایران",
};

export default function ProvinceManagersPage() {
  return (
    <SiteShell>
      <main dir="rtl" className="min-h-screen bg-[#f7faf8]">
        <section className="bg-gradient-to-l from-[#005e3d] to-[#098358] py-3 text-white">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4">
              <div className="rounded-2xl border border-white/20 bg-white/15 p-3">
                <Building2 size={28} aria-hidden="true" />
              </div>
              <h1 className="text-2xl font-black">مدیران استان‌ها و مناطق</h1>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {provinces.map((province) => (
              <Link
                key={province.slug}
                href={`/managers-of-provinces/${province.slug}`}
                aria-label={`مشاهده مدیریت شعب ${province.name}`}
                className="group flex items-center gap-4 rounded-2xl border border-[#e0ebe4] bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#70ba92] hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006b42]"
              >
                <div className="flex h-[102px] w-[102px] shrink-0 items-center justify-center rounded-2xl bg-[#f5faf7] p-1.5 transition-colors group-hover:bg-[#eaf7ef]">
                  <Image
                    src={`/images/provinces/${province.slug}.png`}
                    alt={`نماد تصویری ${province.name}`}
                    width={100}
                    height={108}
                    className="h-full w-full object-contain"
                    sizes="100px"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-extrabold leading-7 text-[#183e2c]">
                    {province.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    مرکز: {province.city}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
