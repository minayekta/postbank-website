# Tailwind-first migration — initial safety audit

Source: v555-stage5-typescript-fix-full.zip.

This archive is **not** a completed Tailwind-only migration. The existing UI uses a large global cascade with responsive overrides and third-party Swiper styles; replacing it automatically without browser regression tests would risk changing the design.

## Safe cleanup completed
- Deleted `components/site-header-service-pills.css` (empty) and its import in `components/site-header.tsx`.
- Deleted `components/home-quick-access.css` (not imported anywhere; the active quick-access rules are in `app/globals.css`).
- No visual CSS declarations in use were changed.

## Remaining work
- Audit and migrate remaining 21 CSS files (~368 KB), including the ~200 KB `app/globals.css` and CSS modules.
- Inventory and migrate inline `style` props (at least 43 `style={{` occurrences in TSX).
- Resolve selector precedence, media queries, pseudo states, third-party overrides and animations component-by-component.
- Run TypeScript, lint, production build and screenshot comparisons at multiple viewport sizes after dependencies are installed.

## Validation
`npm ci --ignore-scripts --no-audit --no-fund --prefer-offline` did not finish within the execution window. Build, lint and type checks are therefore **not verified**. No pixel-equivalence claim is made.
