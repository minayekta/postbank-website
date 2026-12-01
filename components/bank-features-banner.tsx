"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Leaf, Network, ShieldCheck, UsersRound } from "lucide-react";

const features = [
  {
    title: "دسترسی گسترده",
    description: "در سراسر کشور",
    icon: UsersRound,
  },
  {
    title: "خدمات بانکی",
    description: "نوین و دیجیتال",
    icon: Network,
  },
  {
    title: "حمایت از",
    description: "توسعه مناطق روستایی",
    icon: Leaf,
  },
  {
    title: "امنیت و",
    description: "اعتماد",
    icon: ShieldCheck,
  },
];

export default function BankFeaturesBanner() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      dir="rtl"
      aria-label="ویژگی‌های پست بانک ایران"
      className="relative isolate w-full overflow-hidden bg-[#fff7f1] from-[#fff7f1] via-[#fff7f1]"
    >
      {/* پس‌زمینه موج‌دار بنر */}
      <svg
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient
            id="features-main-green"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#007744" />
            <stop offset="40%" stopColor="#00542f" />
            <stop offset="75%" stopColor="#00633a" />
            <stop offset="100%" stopColor="#00834a" />
          </linearGradient>

          <linearGradient
            id="features-bottom-green"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#03a65a" />
            <stop offset="50%" stopColor="#00da77" />
            <stop offset="100%" stopColor="#009a52" />
          </linearGradient>

          <linearGradient id="features-red" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff3d59" />
            <stop offset="55%" stopColor="#df1436" />
            <stop offset="100%" stopColor="#f52948" />
          </linearGradient>

          <filter
            id="features-soft-glow"
            x="-20%"
            y="-100%"
            width="140%"
            height="300%"
          >
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        {/* بدنه اصلی سبز */}
        <path
          d="
        M0 38
        C180 5 300 35 460 55
        C690 85 890 85 1100 65
        C1260 50 1360 60 1440 75
        L1440 295
        C1250 285 1130 345 940 330
        C720 315 620 275 460 295
        C280 315 150 275 0 290
        Z"
          fill="url(#features-main-green)"
        />
        {/* نور ظریف لبه بالایی */}
        <path
          d="
            M0 48
            C180 5 300 40 460 65
            C690 100 890 100 1100 78
            C1260 62 1360 70 1440 87
          "
          fill="none"
          stroke="#6cffbd"
          strokeOpacity="0.55"
          strokeWidth="3"
          filter="url(#features-soft-glow)"
        />

        <path
          d="
    M0 290
    C150 275 280 315 460 295
    C620 275 720 315 940 330
    C1130 345 1250 285 1440 295
    L1440 308
    C1250 298 1130 358 940 343
    C720 328 620 288 460 308
    C280 328 150 288 0 303
    Z
  "
          fill="url(#features-bottom-green)"
        />

        {/* خط سفید */}
        <path
          d="
    M0 303
    C150 288 280 328 460 308
    C620 288 720 328 940 343
    C1130 358 1250 298 1440 308
  "
          fill="none"
          stroke="#ffffff"
          strokeWidth="5"
        />

        {/* نوار قرمز کوتاه */}
        <path
          d="
    M0 321
    C125 291 225 341 330 329
    C390 321 430 318 460 321
    C335 345 245 356 135 332
    C80 319 45 315 0 331
    Z
  "
          fill="url(#features-red)"
        />
      </svg>

      {/* نورپردازی روی بنر */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[5%] top-1/2 h-24 w-56 -translate-y-1/2 rounded-full bg-emerald-300/10 blur-[55px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-1/2 h-24 w-60 -translate-y-1/2 rounded-full bg-green-300/10 blur-[60px]"
      />

      {/* محتوای بنر */}
      <div className="relative z-10 mx-auto w-[min(1200px,calc(100%-32px))] py-[86px] sm:py-[92px] md:py-[90px]">
        <div className="grid grid-cols-2 gap-x-2 gap-y-7 md:grid-cols-4 md:gap-y-0">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.3,
                }}
                transition={{
                  duration: 0.55,
                  delay: reducedMotion ? 0 : index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative flex min-h-[92px] flex-col items-center justify-center gap-2 px-2 text-center text-white sm:min-h-[100px]"
              >
                <Icon
                  size={32}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="shrink-0 drop-shadow-[0_0_8px_rgba(255,255,255,0.15)] md:h-9 md:w-9"
                />

                <div className="flex flex-col items-center leading-6 sm:leading-7">
                  <span className="text-[12px] font-bold sm:text-[14px] md:text-[16px]">
                    {item.title}
                  </span>
                  <span className="text-[12px] font-bold sm:text-[14px] md:text-[16px]">
                    {item.description}
                  </span>
                </div>

                {/* خط جداکننده دسکتاپ */}
                {index < features.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1/2 hidden h-[72px] w-px -translate-y-1/2 bg-white/60 md:block"
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
