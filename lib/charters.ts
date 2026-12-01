
export type Charter = {
  slug: string;
  title: string;
  description: string;
  icon: string;
  group: "primary" | "secondary";
  image?: string;
  officialUrl: string;
};

export const charters: Charter[] = [
  {
    slug: "code-of-ethics",
    title: "منشور اخلاقی",
    description: "اصول و ارزش‌های اخلاقی حاکم بر فعالیت‌های بانک",
    icon: "handshake",
    group: "primary",
    image: "/images/charters/code-of-ethics.jpg",
    officialUrl:
      "https://www.postbank.ir/fa/web/guest/code-of-ethics",
  },
  {
    slug: "customer-rights",
    title: "منشور حقوق مشتری",
    description: "حقوق مشتریان و تعهدات پست‌بانک ایران",
    icon: "scale",
    group: "primary",
    image: "/images/charters/customer-rights.jpg",
    officialUrl:
      "https://www.postbank.ir/fa/web/guest/customer-rights-charter",
  },
  {
    slug: "social-responsibility",
    title: "بیانیه مسئولیت اجتماعی",
    description: "رویکرد و تعهدات بانک در قبال جامعه",
    icon: "users",
    group: "primary",
    officialUrl:
      "https://www.postbank.ir/fa/web/guest/social_responsibility",
  },
  {
    slug: "ethical-guidelines",
    title: "منشور اخلاقی عفاف و حجاب",
    description: "ارزش‌ها و الزامات مرتبط با محیط کار",
    icon: "shield",
    group: "secondary",
    officialUrl:
      "https://www.postbank.ir/fa/web/guest/منشور-اخلاقی-عفاف-و-حجاب",
  },
  {
    slug: "professional-ethics",
    title: "منشور اخلاق حرفه‌ای کارگزاران ارتباطات مردمی",
    description: "اصول رفتاری و حرفه‌ای در تعامل با مشتریان",
    icon: "badge",
    group: "secondary",
    officialUrl:
      "https://www.postbank.ir/fa/web/guest/manshoor1403",
  },
  {
    slug: "mission",
    title: "بیانیه مأموریت",
    description: "رسالت و مأموریت اصلی پست‌بانک ایران",
    icon: "flag",
    group: "secondary",
    officialUrl:
      "https://www.postbank.ir/fa/web/guest/بیانیه-ماموریت",
  },
  {
    slug: "vision",
    title: "بیانیه چشم‌انداز",
    description: "تصویر مطلوب و جایگاه آتی پست‌بانک ایران",
    icon: "target",
    group: "secondary",
    officialUrl:
      "https://www.postbank.ir/fa/web/guest/بیانه-چشم-انداز",
  },
];

export function getCharter(slug: string) {
  return charters.find((item) => item.slug === slug);
}
