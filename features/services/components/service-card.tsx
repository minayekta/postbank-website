import type { Service } from "@/lib/content";
import Link from "next/link";
import { ContentIcon } from "@/components/icons";

export function ServiceCard({
  item,
  index,
}: {
  item: Service;
  index?: number;
}) {
  return (
    <Link
      className={`service-card tone-${item.tone}`}
      href={`/services/${item.slug}`}
    >
      <span className="service-icon">
        <ContentIcon name={item.icon} />
      </span>

      <span className="service-index">
        {String((index ?? 0) + 1).padStart(2, "0")}
      </span>

      <span className="service-card-body">
        <small>{item.category}</small>
        <strong>{item.title}</strong>
        <span>{item.summary}</span>
      </span>
    </Link>
  );
}
