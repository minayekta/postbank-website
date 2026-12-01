"use client";

import {
  Banknote,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Globe2,
  Headset,
  MapPin,
  Monitor,
  Smartphone,
  Wallet,
} from "lucide-react";

import Link from "next/link";
import { useRef } from "react";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

const links = [
  {
    href: "/services",
    label: "همه خدمات",
    icon: Wallet,
    tint: "mint",
  },
  {
    href: "/products/hampa",
    label: "همراه بانک",
    icon: Smartphone,
    tint: "blue",
  },
  {
    href: "/products/internet-bank",
    label: "اینترنت بانک",
    icon: Monitor,
    tint: "violet",
  },
  {
    href: "/branches",
    label: "شعب و باجه‌ها",
    icon: MapPin,
    tint: "rose",
  },
  {
    href: "/services/installments",
    label: "پرداخت اقساط",
    icon: Banknote,
    tint: "sand",
  },
  {
    href: "/services/category/currency",
    label: "خدمات ارزی",
    icon: Globe2,
    tint: "teal",
  },
  {
    href: "/services/bill-payment",
    label: "پرداخت قبوض",
    icon: CreditCard,
    tint: "sky",
  },
  {
    href: "/e-desk",
    label: "میز خدمت",
    icon: Headset,
    tint: "pink",
  },
];

export function HomeQuickAccess() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section
      className="pb-quick-section"
      aria-label="دسترسی سریع به خدمات بانکی"
      dir="rtl"
    >
      <div className="container">
        <div className="pb-quick-slider-wrap">
          <Swiper
            modules={[Autoplay]}
            className="pb-quick-swiper"
            dir="rtl"
            slidesPerView={2}
            spaceBetween={12}
            slidesPerGroup={1}
            speed={350}
            loop={true}
            grabCursor={true}
            allowTouchMove={true}
            simulateTouch={true}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              480: {
                slidesPerView: 2,
                spaceBetween: 14,
              },
              640: {
                slidesPerView: 3,
                spaceBetween: 16,
              },
              768: {
                slidesPerView: 4,
                spaceBetween: 18,
              },
              1024: {
                slidesPerView: 5,
                spaceBetween: 20,
              },
              1280: {
                slidesPerView: 6,
                spaceBetween: 20,
              },
            }}
          >
            {links.map(({ href, label, icon: Icon, tint }) => (
              <SwiperSlide key={href}>
                <Link href={href} className={`pb-quick-card pb-quick-${tint}`}>
                  <span className="pb-quick-icon">
                    <Icon size={28} strokeWidth={1.8} />
                  </span>

                  <strong>{label}</strong>

                  {/* <ArrowLeft className="pb-quick-arrow" size={16} /> */}
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* فلش قبلی - سمت راست */}
          <button
            type="button"
            className="pb-quick-nav pb-quick-nav-prev"
            aria-label="خدمت قبلی"
            onClick={() => swiperRef.current?.slidePrev()}
          >
            <ChevronRight size={21} strokeWidth={2.2} />
          </button>

          {/* فلش بعدی - سمت چپ */}
          <button
            type="button"
            className="pb-quick-nav pb-quick-nav-next"
            aria-label="خدمت بعدی"
            onClick={() => swiperRef.current?.slideNext()}
          >
            <ChevronLeft size={21} strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </section>
  );
}
