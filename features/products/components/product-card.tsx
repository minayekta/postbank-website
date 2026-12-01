import type { Product } from "@/lib/content";
import { productDestinations } from "@/lib/official-links";
import { ContentIcon } from "@/components/icons";

export function ProductCard({ item, index }: { item: Product; index: number }) {
  return (
    <a
      href={productDestinations[item.slug]}
      target="_blank"
      rel="noopener noreferrer"
      className={`product-card product-${index} tone-${item.tone}`}
      aria-label={`ورود به سامانه ${item.title}`}
    >
      <div className="product-card-top">
        <span>{item.eyebrow}</span>
      </div>

      <div className="product-card-art" aria-hidden="true">
        <span className="art-glow" />
        <span className="art-orbit orbit-one" />
        <span className="art-orbit orbit-two" />

        <span className="art-device">
          <ContentIcon name={item.icon} size={42} />
        </span>
      </div>

      <div className="product-card-bottom text-center">
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
      </div>
    </a>
  );
}
