import {
  FileDown,
  Mail,
  MapPin,
  Phone,
  Printer,
  UserRound,
} from "lucide-react";
import type { Manager } from "../data";

type Props = { manager: Manager; featured?: boolean };

export function ManagerCard({ manager }: Props) {
  return (
    <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-[20px] border border-[#e5eae7] bg-white shadow-[0_6px_24px_rgba(23,55,41,0.045)] transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(23,55,41,0.09)]">
      <div className="relative h-[240px] w-full shrink-0 overflow-hidden bg-[#edf3ef] sm:h-[270px]">
        {manager.image ? (
          <img
            src={manager.image}
            alt={`تصویر ${manager.name}`}
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div
            className="flex h-full items-center justify-center"
            aria-label="تصویر موجود نیست"
          >
            <UserRound className="h-20 w-20 text-[#a1b8a8]" strokeWidth={1} />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h2 className="text-lg font-bold leading-8 text-[#103f30]">
          {manager.name}
        </h2>
        <p className="mt-1 min-h-[3.5rem] text-sm leading-7 text-[#68736d]">
          {manager.role}
        </p>
        <div className="mt-4 space-y-3 border-t border-[#e8eee9] pt-4 text-sm text-[#466354]">
          {manager.phone && (
            <a
              className="flex items-center gap-2 hover:text-[#087c51]"
              href={`tel:${manager.phone.replace(/[^\d+]/g, "")}`}
            >
              <Phone size={16} className="shrink-0" />
              <span dir="ltr">{manager.phone}</span>
            </a>
          )}
          {manager.fax && (
            <div className="flex items-center gap-2">
              <Printer size={16} className="shrink-0" />
              <span>
                نمابر: <bdi>{manager.fax}</bdi>
              </span>
            </div>
          )}
          {manager.email && (
            <a
              className="flex items-start gap-2 break-all hover:text-[#087c51]"
              href={`mailto:${manager.email}`}
            >
              <Mail size={16} className="mt-0.5 shrink-0" />
              <span dir="ltr">{manager.email}</span>
            </a>
          )}
          {manager.address && (
            <p className="flex items-start gap-2 leading-7 text-[#68736d]">
              <MapPin size={16} className="mt-1 shrink-0" />
              <span>{manager.address}</span>
            </p>
          )}
        </div>
        {manager.resumeUrl && (
          <a
            href={manager.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex w-fit items-center gap-2 pt-5 text-sm font-semibold text-[#075e40] hover:text-[#087c51]"
          >
            <FileDown size={16} /> مشاهده سوابق
          </a>
        )}
      </div>
    </article>
  );
}
