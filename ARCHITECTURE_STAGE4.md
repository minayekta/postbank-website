# Stage 4 — Layout/component separation

The original `SiteShell` now owns only header, main, and footer. All previously co-located components have been moved to dedicated modules; imports across pages and the catalog filter are updated. Existing markup and CSS class names are preserved, so this is a structural refactor rather than a visual redesign.

## Component destinations

- `Eyebrow` → `components/shared/eyebrow.tsx`
- `SectionHeading` → `components/shared/legacy-section-heading.tsx`
- `Breadcrumb` → `components/shared/app-breadcrumb.tsx`
- `PageIntro` → `components/shared/legacy-page-intro.tsx`
- `ServiceCard` → `features/services/components/service-card.tsx`
- `ProductCard` → `features/products/components/product-card.tsx`
- `NewsCard` → `features/news/components/home-news-card.tsx`
- `DemoNote` → `components/shared/demo-note.tsx`

The existing stage-3 `components/shared/section-heading.tsx` remains the new design-system heading. The former `SectionHeading` was moved to `legacy-section-heading.tsx` to avoid a duplicate export and preserve existing homepage styling until the later visual migration. Likewise `PageIntro` is explicitly marked legacy.

## Validation

Run `npm ci`, `npx tsc --noEmit`, `npm run lint`, `npm run build` in a Node >=22.13 environment. Stage 4 does not attempt to fix unrelated pre-existing dependency/type errors.
