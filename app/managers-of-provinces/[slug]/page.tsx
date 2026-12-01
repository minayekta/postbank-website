import {
  ArrowRight,
  Building2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  UserRound,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SiteShell } from "@/components/site-shell";
import { getProvince, provinces } from "@/lib/provinces";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return provinces.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const province = getProvince(slug);

  return {
    title: province
      ? `مدیریت شعب ${province.name} | پست بانک ایران`
      : "استان یافت نشد | پست بانک ایران",
  };
}

export default async function ProvinceDetailPage({ params }: Props) {
  const { slug } = await params;
  const province = getProvince(slug);

  if (!province) notFound();

  const officialUrl = province.oldUrl
    ? `https://www.postbank.ir${province.oldUrl}`
    : null;

  return (
    <SiteShell>
      <main dir="rtl" className="min-h-screen bg-[#f7faf8]">
        <section className="relative overflow-hidden bg-gradient-to-l from-[#005d3c] to-[#098559] py-2 text-white">
          <div className="container relative z-10 mx-auto px-4">
            <div className="flex items-center gap-5">
              <div>
                <h1 className="text-xl font-black md:text-2xl">
                  مدیریت شعب {province.name}
                </h1>
                <p className="mt-3 text-green-100">
                  مرکز استان: {province.city}
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-10">
          <Link
            href="/managers-of-provinces"
            className="mb-2 inline-flex items-center gap-2 text-sm font-bold text-[#087647] hover:underline"
          >
            <ArrowRight size={17} />
            بازگشت به فهرست استان‌ها
          </Link>

          <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            <section className="rounded-3xl border border-[#e0eae3] bg-white p-7 shadow-sm">
              <div className="mb-7 flex items-center gap-3">
                <div className="rounded-xl bg-[#e7f5ed] p-3 text-[#087647]">
                  <UserRound size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-[#164d33]">
                    مدیر شعب استان {province.name}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    اطلاعات رسمی مدیریت استان
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-dashed border-[#cbded1] bg-[#f7fbf8] p-8 text-center">
                <UserRound size={42} className="mx-auto mb-4 text-[#8bad99]" />
                <p className="font-bold text-[#345944]">
                  اطلاعات مدیر در حال تکمیل است
                </p>
                <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-slate-500">
                  نام، تصویر و مشخصات مدیر پس از تأیید اطلاعات رسمی پست بانک
                  ایران در این بخش نمایش داده می‌شود.
                </p>
              </div>

              {officialUrl && (
                <a
                  href={officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#087647] px-5 py-3 text-sm font-bold text-white hover:bg-[#005c38]"
                >
                  <ExternalLink size={17} />
                  مشاهده صفحه استان در سایت قبلی بانک
                </a>
              )}
            </section>

            <aside className="space-y-5">
              <div className="rounded-3xl border border-[#e0eae3] bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-extrabold text-[#164d33]">
                  اطلاعات ارتباطی
                </h2>

                <div className="space-y-5">
                  <div className="flex items-center gap-3">
                    <MapPin className="text-[#087647]" size={20} />
                    <div>
                      <p className="text-xs text-slate-500">محدوده مدیریت</p>
                      <p className="mt-1 font-bold text-slate-700">
                        {province.name}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Building2 className="text-[#087647]" size={20} />
                    <div>
                      <p className="text-xs text-slate-500">مرکز استان</p>
                      <p className="mt-1 font-bold text-slate-700">
                        {province.city}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="text-[#087647]" size={20} />
                    <div>
                      <p className="text-xs text-slate-500">
                        شماره تماس مدیریت
                      </p>
                      <p className="mt-1 text-sm text-slate-600">
                        در انتظار تأیید
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail className="text-[#087647]" size={20} />
                    <div>
                      <p className="text-xs text-slate-500">پست الکترونیک</p>
                      <p className="mt-1 text-sm text-slate-600">
                        در انتظار تأیید
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* <Link
                href="/branches"
                className="flex items-center justify-between rounded-2xl bg-[#e6f4eb] p-5 font-bold text-[#087647] hover:bg-[#d8efdf]"
              >
                مشاهده شعب و باجه‌های بانکی
                <ArrowRight size={19} />
              </Link> */}
            </aside>
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
