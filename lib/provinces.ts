
export type Province = {
  slug: string;
  name: string;
  city: string;
  oldUrl?: string;
};

export const provinces: Province[] = [
  { slug: "east-azerbaijan", name: "آذربایجان شرقی", city: "تبریز", oldUrl: "/tabriz" },
  { slug: "west-azerbaijan", name: "آذربایجان غربی", city: "ارومیه", oldUrl: "/azarbayejan" },
  { slug: "ardabil", name: "اردبیل", city: "اردبیل", oldUrl: "/ardebil" },
  { slug: "alborz", name: "البرز", city: "کرج", oldUrl: "/alborz" },
  { slug: "isfahan", name: "اصفهان", city: "اصفهان", oldUrl: "/isfahan" },
  { slug: "ilam", name: "ایلام", city: "ایلام", oldUrl: "/ilam" },
  { slug: "bushehr", name: "بوشهر", city: "بوشهر", oldUrl: "/boshehr" },
  { slug: "tehran-east", name: "تهران شرق", city: "تهران", oldUrl: "/tehransh" },
  { slug: "tehran-west", name: "تهران غرب", city: "تهران", oldUrl: "/tehran" },
  { slug: "chaharmahal", name: "چهارمحال و بختیاری", city: "شهرکرد", oldUrl: "/charmahaal" },
  { slug: "south-khorasan", name: "خراسان جنوبی", city: "بیرجند", oldUrl: "/khorasanj" },
  { slug: "razavi-khorasan", name: "خراسان رضوی", city: "مشهد", oldUrl: "/mashhad" },
  { slug: "north-khorasan", name: "خراسان شمالی", city: "بجنورد", oldUrl: "/khorasann" },
  { slug: "khuzestan", name: "خوزستان", city: "اهواز", oldUrl: "/khozestan" },
  { slug: "zanjan", name: "زنجان", city: "زنجان", oldUrl: "/zanjan" },
  { slug: "semnan", name: "سمنان", city: "سمنان", oldUrl: "/semnan" },
  { slug: "sistan-baluchestan", name: "سیستان و بلوچستان", city: "زاهدان", oldUrl: "/sistan" },
  { slug: "fars", name: "فارس", city: "شیراز", oldUrl: "/fars" },
  { slug: "qazvin", name: "قزوین", city: "قزوین", oldUrl: "/qazvin" },
  { slug: "qom", name: "قم", city: "قم", oldUrl: "/qom" },
  { slug: "kurdistan", name: "کردستان", city: "سنندج", oldUrl: "/kordestan" },
  { slug: "kerman", name: "کرمان", city: "کرمان", oldUrl: "/kerman" },
  { slug: "kermanshah", name: "کرمانشاه", city: "کرمانشاه", oldUrl: "/kermanshah" },
  { slug: "kohgiluyeh", name: "کهگیلویه و بویراحمد", city: "یاسوج", oldUrl: "/kohkiloye" },
  { slug: "golestan", name: "گلستان", city: "گرگان", oldUrl: "/golestan" },
  { slug: "gilan", name: "گیلان", city: "رشت", oldUrl: "/gilan" },
  { slug: "lorestan", name: "لرستان", city: "خرم‌آباد", oldUrl: "/lorestan" },
  { slug: "mazandaran", name: "مازندران", city: "ساری", oldUrl: "/mazandaran" },
  { slug: "markazi", name: "مرکزی", city: "اراک" },
  { slug: "hormozgan", name: "هرمزگان", city: "بندرعباس" },
  { slug: "hamedan", name: "همدان", city: "همدان" },
  { slug: "yazd", name: "یزد", city: "یزد" },
];

export function getProvince(slug: string) {
  return provinces.find((item) => item.slug === slug);
}
