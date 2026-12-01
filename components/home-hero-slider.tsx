"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

type HeroSlide = {
  image: string;
  alt: string;
  eyebrow?: string;
  title?: string;
  description?: string;
};

const slides: HeroSlide[] = [
  {
    image: "/images/sliders/interest-rate.jpg",
    alt: "سود",
  },
  // {
  //   image: "/images/sliders/pooyesh-cheshmeh.jpg",
  //   alt: "پویش چشمه ۲ پست بانک ایران",
  // },
  {
    image: "/images/sliders/maliaat.png",
    alt: "  مالیات",
  },
  {
    image: "/images/sliders/fatemieh.png",
    alt: "بنر ایام فاطمیه",
  },
  {
    image: "/images/sliders/vekalati.jpg",
    alt: "وکالتی",
  },
];

export function HomeHeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);
  const next = (offset: number) => {
    setActive((i) => (i + offset + slides.length) % slides.length);
    setAnimationKey((i) => i + 1);
  };
  useEffect(() => {
    if (
      paused ||
      (typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    )
      return;
    const id = window.setInterval(() => next(1), 6800);
    return () => window.clearInterval(id);
  }, [paused]);
  return (
    <section
      className="pb-hero"
      aria-label="اسلایدر اصلی پست بانک ایران"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
    >
      <div className="pb-hero-stage" key={animationKey}>
        {slides.map((slide, idx) => (
          <div
            key={slide.image}
            className={`pb-hero-slide ${idx === active ? "is-active" : ""}`}
            aria-hidden={idx !== active}
          >
            <img
              className="pb-hero-photo"
              src={slide.image}
              alt=""
              fetchPriority={idx === 0 ? "high" : undefined}
              loading={idx === 0 ? "eager" : "lazy"}
            />
            <div className="pb-hero-gradient" />
            <div className="container pb-hero-copy" dir="rtl">
              <span className="pb-hero-eyebrow">{slide?.eyebrow}</span>
              <h1>{slide?.title}</h1>
              <p>{slide?.description}</p>
            </div>
          </div>
        ))}
      </div>
      <button
        className="pb-hero-prev"
        type="button"
        onClick={() => next(-1)}
        aria-label="اسلاید قبلی"
      >
        <ChevronRight size={25} />
      </button>
      <button
        className="pb-hero-next"
        type="button"
        onClick={() => next(1)}
        aria-label="اسلاید بعدی"
      >
        <ChevronLeft size={25} />
      </button>
      <div className="pb-hero-controls" dir="ltr">
        <button
          className="pb-hero-pause"
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "پخش خودکار اسلایدر" : "توقف اسلایدر"}
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              setActive(i);
              setAnimationKey((k) => k + 1);
            }}
            aria-label={`اسلاید ${i + 1}`}
            aria-current={i === active ? "true" : undefined}
            className={`pb-hero-dot ${i === active ? "active" : ""}`}
          />
        ))}
      </div>
    </section>
  );
}
