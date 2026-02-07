# Summary: 04-01 Scattered Photo Collage

## Result: COMPLETE

## What Was Built

Scrolling banner photo collage page displaying all 28 photos as three continuously scrolling rows with alternating directions and a centered love message overlay.

## Deliverables

- **css/collage.css** — Banner row layout, scrolling strip animations (scroll-right/scroll-left), photo card styling with rounded corners and GPU-accelerated drop shadows, fixed center message overlay, responsive mobile styles, reduced-motion support
- **js/collage.js** — IIFE with photo filename array, banner row creation with duplicated photos for seamless infinite loop, center message overlay, MutationObserver lifecycle matching transition.js pattern
- **index.html** — Updated: added collage.css link, replaced placeholder collage view with photo-collage container, added collage.js script

## Key Decisions

| Decision | Rationale |
|----------|-----------|
| Scrolling banner rows instead of scattered grid | User preferred continuous movement over static layout |
| 3 rows: right, left, right | Alternating directions create visual rhythm |
| Photos duplicated per row | Enables seamless infinite scroll loop via translateX(-50%) |
| Fixed overlay for center message | Floats on top of scrolling photos, no gap needed |
| object-position: top for face photo | PHOTO-2026-02-06-17-15-32_1.jpg shows upper part (face) |
| aspect-ratio: 4/5 for cards | Consistent card shape, object-fit: cover handles mixed aspect ratios |

## Commits

| Commit | Description |
|--------|-------------|
| 1bb888b | CSS with floating animations |
| 1fea9a6 | JS collage and HTML integration |
| 5e22f31 | Tighter scatter + face crop fix |
| 96a1083 | Pink background, viewport fit |
| b3d645f | Tight grid, no overlap |
| 0787e93 | Scrolling banner rows redesign |
| 0d87b08 | Center text overlay, remove gap |

## Deviations

- **Layout changed from scattered grid to scrolling banners** — User iteratively refined from random scatter → tight grid → scrolling banner rows. Final design has 3 continuously scrolling rows with alternating directions.
- **Removed bobbing animation** — Replaced by continuous horizontal scroll which provides the motion effect.
- **Center message changed from gap-separated to overlay** — User preferred text floating on top of photos rather than in a dedicated gap.
