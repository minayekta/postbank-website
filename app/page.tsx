import BankFeaturesBanner from "@/components/bank-features-banner";
import { HomeHeroSlider } from "@/components/home-hero-slider";
import { HomeQuickAccess } from "@/components/home-quick-access";
import { NewsCard } from "@/features/news/components/home-news-card";
import { ProductCard } from "@/features/products/components/product-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { SiteShell } from "@/components/site-shell";
import { SplitChartSection } from "@/components/split-chart-section";
import { SystemsPerspective } from "@/components/systems-perspective";
import { news, products } from "@/lib/content";
import Link from "next/link";

export default function Home() {
  return (
    <SiteShell>
      <HomeHeroSlider />
      <HomeQuickAccess />{" "}
      <section className="section news-section" id="news">
        <div className="container">
          <SectionHeading
            appearance="legacy"
            eyebrow="۰۵ / اتاق خبر"
            title="تازه‌ترین روایت‌ها از پست بانک"
            description=""
            href="/news"
            linkLabel="آرشیو اخبار"
          />
          <div className="news-home-grid">
            <NewsCard item={news[0]} featured />
            <div className="news-home-side">
              <div className="news-side-label">تازه‌ترین مطالب</div>
              {news.slice(1, 4).map((item) => (
                <Link
                  href={`/news/${item.slug}`}
                  className="news-side-row"
                  key={item.slug}
                >
                  <span>
                    <small>
                      {item.category} / {item.date}
                    </small>
                    <strong>{item.title}</strong>
                  </span>
                </Link>
              ))}
              <Link href="/tenders" className="tender-strip">
                <span>
                  <strong>مزایده‌ها و مناقصه‌ها</strong>
                  <small>دسترسی مستقیم به آرشیو آگهی‌ها</small>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <SystemsPerspective /> <SplitChartSection />
      <section className="section products-section" id="products">
        <div className="container">
          <SectionHeading
            appearance="legacy"
            eyebrow="۰۳ / محصولات و تجربه دیجیتال"
            title="چند راه، برای نزدیک‌تر بودن"
            description=""
            href="/products"
            linkLabel="همه محصولات"
          />
          <div className="product-grid">
            {products.map((product, index) => (
              <ProductCard item={product} index={index} key={product.slug} />
            ))}
          </div>
        </div>
      </section>
      {/* <ServiceDeliverySection /> */}
      <BankFeaturesBanner />
      {/* <section className="section legacy-home-institutional">
        <div className="container">
          <SectionHeading
            appearance="legacy"
            eyebrow="بانکداری پاسخگو"
            title="خدمات سازمانی، شفاف و در دسترس"
            description="از درخواست‌های عمومی تا امور سهامداران و شفافیت، هر مسیر جای مشخص خودش را دارد."
          />
          <InstitutionalLinks />
        </div>
      </section> */}
      {/* <div className="container">
        <DemoNote />
      </div> */}
    </SiteShell>
  );
}
