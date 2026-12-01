"use client";

import { motion, useReducedMotion } from "framer-motion";

const deliveryMethods = [
  {
    id: "web",
    title: "سامانه اینترنتی",
    image: "/images/delivery/web.png",
  },
  {
    id: "mobile",
    title: "اپلیکیشن موبایل",
    image: "/images/delivery/mobile.png",
  },
  {
    id: "email",
    title: "پست الکترونیک",
    image: "/images/delivery/email.png",
  },
  {
    id: "phone",
    title: "تلفن گویا",
    image: "/images/delivery/phone.png",
  },
  {
    id: "sms",
    title: "سامانه پیامکی",
    image: "/images/delivery/sms.png",
  },
  {
    id: "branches",
    title: "دفاتر و شعب",
    image: "/images/delivery/branches.png",
  },
];

export default function ServiceDeliverySection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      dir="rtl"
      aria-labelledby="delivery-heading"
      className="relative isolate w-full overflow-hidden bg-gradient-to-b from-white via-[#f8fcf9] to-[#edf8f1] pt-14 pb-8 sm:pt-16 sm:pb-10 lg:pt-20 lg:pb-9"
    >
      {/* نورهای بسیار ملایم پس‌زمینه */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 h-[350px] w-[350px] rounded-full bg-emerald-100/35 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 bottom-0 h-[300px] w-[300px] rounded-full bg-green-100/30 blur-[100px]"
      />

      <div className="relative z-10 mx-auto w-[min(1200px,calc(100%-32px))]">
        {/* عنوان */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-9 text-center sm:mb-11"
        >
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <span
              aria-hidden="true"
              className="hidden h-[2px] w-10 rounded-full bg-gradient-to-l from-[#008b45] to-transparent sm:block"
            />

            <h2
              id="delivery-heading"
              className="m-0 text-[clamp(24px,3vw,32px)] font-black leading-[1.5] text-[#006339]"
            >
              روش‌های دریافت خدمت
            </h2>

            <span
              aria-hidden="true"
              className="hidden h-[2px] w-10 rounded-full bg-gradient-to-r from-[#008b45] to-transparent sm:block"
            />
          </div>
        </motion.div>

        {/* کارت‌های روش دریافت خدمت */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {deliveryMethods.map((item, index) => (
            <motion.article
              key={item.id}
              initial={
                reducedMotion ? false : { opacity: 0, y: 26, scale: 0.97 }
              }
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              viewport={{
                once: true,
                amount: 0.15,
              }}
              transition={{
                duration: 0.5,
                delay: reducedMotion ? 0 : index * 0.065,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={reducedMotion ? undefined : { y: -5 }}
              className="group flex min-h-[150px] flex-col items-center justify-center gap-4 rounded-[22px] border border-[#e2eae5] bg-white/95 px-3 py-5 text-center shadow-[0_8px_24px_rgba(0,67,38,0.04)] transition-[border-color,box-shadow] duration-300 hover:border-[#b8d9c5] hover:shadow-[0_14px_30px_rgba(0,82,43,0.09)] sm:min-h-[170px] lg:min-h-[185px]"
            >
              <div className="flex h-[78px] w-[78px] shrink-0 items-center justify-center sm:h-[88px] sm:w-[88px]">
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <h3 className="m-0 text-[13px] font-bold leading-6 text-[#075c37] sm:text-[14px] lg:text-[15px]">
                {item.title}
              </h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
