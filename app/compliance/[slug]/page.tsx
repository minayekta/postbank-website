import Link from "next/link";

const pages: Record<string,{title:string;note:string}> = {
  "electronic-services-strategy": {title:"راهبرد دستگاه در حوزه توسعه خدمات الکترونیکی",note:"متن رسمی این راهبرد باید توسط واحد مسئول بانک تصویب و منتشر شود."},
  "service-level-agreement": {title:"بیانیه توافق‌نامه سطح خدمات",note:"سند رسمی سطح خدمات پس از تأیید واحد حقوقی و فناوری اطلاعات منتشر می‌شود."},
  "privacy-policy": {title:"بیانیه حریم خصوصی کاربران",note:"این صفحه نیازمند متن مصوب حریم خصوصی و سیاست نگهداری داده‌ها است."},
  "public-participation-strategy": {title:"بیانیه راهبرد مشارکت دستگاه با مردم",note:"اطلاعات مصوب مشارکت عمومی بانک باید در این بخش بارگذاری شود."},
  "portal-update-guideline": {title:"دستورالعمل بروزرسانی پرتال",note:"فرایند رسمی بروزرسانی محتوا پس از تأیید مدیریت مربوط منتشر می‌شود."},
  "visitor-statistics": {title:"آمار بازدیدکنندگان پرتال",note:"شمارنده کل، امروز و کاربران آنلاین فقط پس از اتصال سامانه آمارگیری واقعی قابل نمایش است."},
  "site-last-updated": {title:"تاریخ بروزرسانی سایت",note:"تاریخ تأییدشده آخرین بروزرسانی محتوایی سایت باید از سامانه مدیریت محتوا استخراج شود."},
  "visitor-info": {title:"اطلاعات بازدید شما",note:"به دلیل حفظ حریم خصوصی، آدرس IP و کشور بازدیدکننده از حدس یا داده ساختگی تولید نمی‌شود."}
};
export function generateStaticParams(){return Object.keys(pages).map(slug=>({slug}));}
export default async function CompliancePage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const item=pages[slug];
 if(!item)return <main className="mx-auto max-w-4xl px-5 py-20" dir="rtl"><h1>صفحه پیدا نشد</h1><Link href="/">بازگشت به خانه</Link></main>;
 return <main className="mx-auto max-w-4xl px-5 py-16" dir="rtl">
  <Link href="/" className="text-sm text-emerald-800">خانه / اطلاعات پرتال</Link>
  <h1 className="mt-8 text-3xl font-black text-slate-800">{item.title}</h1>
  <p className="mt-7 rounded-2xl border border-amber-200 bg-amber-50 p-6 leading-9 text-slate-700">{item.note}</p>
  <Link href="/contact" className="mt-8 inline-block text-emerald-800 underline">ارتباط با بانک</Link>
 </main>;
}
