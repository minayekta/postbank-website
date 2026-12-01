import { ChevronLeft } from "lucide-react";
import Link from "next/link";

export function Breadcrumb({
  items,
}: {
  items: {
    label: string;
    href?: string;
  }[];
}) {
  return (
    <nav className="breadcrumbs container" aria-label="مسیر صفحه">
      <Link href="/">خانه</Link>

      {items.map((item, i) => (
        <span key={`${item.label}-${i}`} className="breadcrumb-segment">
          <ChevronLeft size={14} />

          {item.href ? (
            <Link href={item.href}>{item.label}</Link>
          ) : (
            <span aria-current="page">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
