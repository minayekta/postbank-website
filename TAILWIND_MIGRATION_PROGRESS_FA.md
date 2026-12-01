# گزارش مهاجرت Tailwind (گام عملی اول)

مبنای تغییر: v555-tailwind-audit-full.zip.

## تغییر واقعی
- کامپوننت `components/ProvinceGallery.tsx` از CSS Modules به utilityهای Tailwind CSS 4 مهاجرت داده شد.
- فایل `components/ProvinceGallery.module.css` حذف شد و import آن نیز حذف گردید.
- نسبت ابعاد کارت‌ها، تعداد ستون‌ها در breakpointهای 1250/800/540، پس‌زمینه، حالت hover، focus-visible، pagination و reduced-motion در کلاس‌های Tailwind نگهداری شده‌اند.
- منطق جستجو، داده‌ها و صفحه‌بندی تغییر نکرده است.

## وضعیت
این **مهاجرت کامل پروژه نیست**. هنوز 20 فایل CSS باقی است و بسیاری از selectorهای قدیمی در globals.css و سایر فایل‌ها فعال‌اند. فایل‌های CSS فعال عمداً بدون انتقال کامل حذف نشده‌اند.

## اعتبارسنجی لازم
`npm install && npx tsc --noEmit && npm run lint && npm run build`

مقایسه تصویری قبل و بعد در دسکتاپ/موبایل انجام نشده است. در این محیط node_modules وجود نداشت و build/typecheck اجرا نشد. بنابراین ادعای برابری پیکسلی یا build موفق نداریم.
