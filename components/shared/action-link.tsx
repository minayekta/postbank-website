import Link from "next/link";
import type { ComponentProps } from "react";

/** Link primitive with no default CSS; pass the existing className during migration. */
export function ActionLink(props: ComponentProps<typeof Link>) {
  return <Link {...props} />;
}
