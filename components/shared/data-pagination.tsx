import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Pagination, PaginationContent, PaginationItem } from "@/components/ui/pagination";
import { buttonVariants } from "@/components/ui/button";

export type DataPaginationProps = {
  page: number;
  totalPages: number;
  hrefForPage: (page: number) => string;
  siblingCount?: number;
  className?: string;
};

/** Server-safe RTL pagination using the existing UI pagination primitives. */
export function DataPagination({ page, totalPages, hrefForPage, siblingCount = 1, className }: DataPaginationProps) {
  if (totalPages <= 1) return null;
  const current = Math.min(Math.max(1, page), totalPages);
  const count = Math.max(0, Math.floor(siblingCount));
  const visible = new Set([1, totalPages]);
  for (let i = Math.max(1, current - count); i <= Math.min(totalPages, current + count); i++) visible.add(i);
  const pages = [...visible].sort((a, b) => a - b);
  const linkStyle = buttonVariants({ variant: "outline", size: "icon" });
  return <Pagination dir="rtl" aria-label="صفحه‌بندی" className={cn("mt-10", className)}>
    <PaginationContent className="flex-wrap gap-2">
      {current > 1 && <PaginationItem><Link href={hrefForPage(current - 1)} aria-label="صفحه قبلی" className={linkStyle}><ChevronRight className="size-4" /></Link></PaginationItem>}
      {pages.map((number, index) => <PaginationItem key={number}>
        {index > 0 && number - pages[index - 1] > 1 && <span aria-hidden="true" className="px-1 text-muted-foreground">…</span>}
        <Link href={hrefForPage(number)} aria-current={number === current ? "page" : undefined} aria-label={`صفحه ${number.toLocaleString("fa-IR")}`} className={cn(linkStyle, number === current && "border-primary bg-primary text-primary-foreground hover:bg-brand-hover")}>{number.toLocaleString("fa-IR")}</Link>
      </PaginationItem>)}
      {current < totalPages && <PaginationItem><Link href={hrefForPage(current + 1)} aria-label="صفحه بعدی" className={linkStyle}><ChevronLeft className="size-4" /></Link></PaginationItem>}
    </PaginationContent>
  </Pagination>;
}
