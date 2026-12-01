# Design System — Stage 2

## Changes
- `styles/tokens.css`: Tailwind 4 CSS-first semantic tokens using `@theme inline`.
- `app/globals.css`: imports tokens after Tailwind and adds a compatibility bridge at the end. Legacy CSS is intentionally preserved.
- `components/ui/button.tsx`: default button uses brand semantic colors and consistent sizing; existing variants remain.
- `components/shared/section-heading.tsx`, `page-header.tsx`, `content-card.tsx`: reusable components for **newly migrated** pages.

## Central edits
Change `--ds-brand`, `--ds-brand-hover`, `--ds-heading`, `--ds-radius`, or `--ds-shadow-card` in `styles/tokens.css` to update new Tailwind components. The legacy bridge also maps the main existing CSS variables to the new colors.

## Examples
```tsx
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { ContentCard, CardMedia, ClampText } from "@/components/shared/content-card";

<SectionHeading title="اخبار و رسانه" description="تازه‌ترین خبرها" href="/news" />
<Button>مشاهده خدمات</Button>
<ContentCard><CardMedia><img src="/images/example.jpg" alt="" /></CardMedia><div className="p-5"><ClampText lines={2}>عنوان نمونه</ClampText></div></ContentCard>
```

## Important migration notes
- Existing `site-shell.tsx` exports and page-specific CSS are **not removed** in this stage. Do not import both legacy and new SectionHeading under the same name in one module.
- Tailwind v4 does not require a `tailwind.config.ts`; CSS-first `@theme inline` is used.
- Existing font loading from `next/font/local` (`--font-ui`) remains the single font source. No font binaries are added.
- Existing `globals.css` contains many legacy selectors and `!important` rules. New tokens do not automatically replace every hardcoded hex color or CSS declaration. That is addressed in later migration stages.
- No runtime build verification was possible without dependencies. Run `npm ci`, `npm run build`, and `npx tsc --noEmit` in your project environment. Existing unrelated build errors may remain.
