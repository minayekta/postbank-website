# Stage 3 — Shared UI API (Tailwind CSS v4)

This stage adds shared compositions without replacing the pre-existing shadcn/Radix UI primitives or migrating pages yet. The stage-2 archive is the source of truth.

## Components and contracts

| Import | Purpose | Public options |
|---|---|---|
| `@/components/ui/button` | Single button primitive | `variant`: default, destructive, outline, secondary, ghost, link, brand, subtle; `size`: existing sizes; `asChild` |
| `@/components/ui/badge` | Single badge primitive | existing variants plus `brand`; `asChild` |
| `@/components/shared/section-heading` | Shared section title | `level`: 1/2/3, `size`: sm/md/lg, `align`: start/center, eyebrow, description, href/actionLabel |
| `@/components/shared/page-header` | Page heading, always h1 | SectionHeading props except level; defaults to lg |
| `@/components/shared/content-card` | Semantic article card | `appearance`: default/flat/elevated, `interactive`: boolean |
| `CardMedia` | Aspect ratio media | `ratio`: video/square/wide |
| `ClampText` | Line clamp | `lines`: 1/2/3/4, `as`: p/span |
| `@/components/shared/empty-state` | Empty UI composed from ui/empty | title, description, icon, action |
| `@/components/shared/data-pagination` | Accessible RTL URL pagination | page, totalPages, hrefForPage, siblingCount |
| `@/components/shared/field-control` | Accessible form field wrapper | id, label, hint, error, required, children |

## Architecture rules

1. Reuse `components/ui` for primitive controls. Do not create a second Button, Input, Select, Card, Badge, or Pagination primitive.
2. `components/shared` may compose `components/ui`; never import business data/services into shared components.
3. `features/*` owns business-specific cards, queries and transformations; route files handle page composition.
4. All new UI uses semantic Tailwind classes backed by `styles/tokens.css`.
5. Preserve legacy CSS until each page is migrated and visually regression-tested.
6. A short news excerpt is a presentation clamp, not a data truncation: full article text remains unchanged.

## Examples

```tsx
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { ContentCard, CardMedia, ClampText } from "@/components/shared/content-card";

<SectionHeading title="اخبار" eyebrow="تازه‌ترین رویدادها" size="md" href="/news" />
<ContentCard interactive>
  <CardMedia><img src="/example.jpg" alt="" /></CardMedia>
  <div className="flex flex-1 flex-col gap-3 p-5">
    <ClampText lines={2} className="font-bold">عنوان خبر</ClampText>
    <ClampText lines={3} className="text-muted-foreground">توضیحات خبر</ClampText>
    <Button variant="brand" className="mt-auto">بیشتر</Button>
  </div>
</ContentCard>
```

`FieldControl` supplies labels and messages, but callers must pass matching `id`, `aria-describedby`, and `aria-invalid` to their actual Input/Select/Textarea.

## Migration status

- No route or feature migrated in stage 3.
- Existing imports/props for stage-2 shared components are preserved.
- No CSS files removed.
- Run `npx tsc --noEmit`, `npm run lint`, and `npm run build` in a dependency-installed environment. Pre-existing project errors are not claimed to be resolved.
