# اصلاحات TypeScript — مرحله پنجم

- افزودن وابستگی‌های ضروری React Three Fiber، Three.js و تایپ‌های Three.js در `package.json`.
- اصلاح نوع داده اسلایدر، IntersectionObserver و پاسخ API.
- حذف وابستگی اجباری Vite به فایل خصوصی `.openai/hosting.json` در محیط محلی.
- فایل‌های CSS و کلاس‌های بصری دست‌نخورده‌اند.

## نکته مهم درباره نصب

به دلیل عدم دسترسی DNS به registry.npmjs.org در محیط تولید پچ، امکان دریافت بسته‌ها، تولید کامل lockfile و اجرای واقعی TypeScript و build وجود نداشت. فقط بخش ریشه lockfile همگام‌سازی شده است و **برای npm ci کافی نیست**. پس از دسترسی به اینترنت در پوشه پروژه ابتدا اجرا کنید:

```bash
npm install
npx tsc --noEmit
npm run build
```

`npm install` باید قبل از `npm ci` اجرا شود تا `package-lock.json` کامل و همگام شود. خطاهای باقیمانده احتمالی، به‌خصوص ناسازگاری API نسخه React Three Fiber، تنها پس از نصب قابل تأیید و رفع هستند. این نسخه را تا موفقیت build آماده انتشار تلقی نکنید.
