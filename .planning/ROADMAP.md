# Roadmap: BeMyValentine

## Overview

A 5-phase journey from empty repository to deployed Valentine's Day surprise. Each phase delivers a complete page experience, building sequentially from landing question through celebration to final photo collage. The site deploys to GitHub Pages with a shareable link that starts fresh every visit.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: Foundation & Setup** - Project scaffolding and hosting infrastructure
- [x] **Phase 2: Landing Page Experience** - Question, interactive buttons, celebration
- [x] **Phase 3: Transition Animation** - Animated message and auto-advance
- [x] **Phase 4: Photo Collage** - Final page with scattered floating photos
- [x] **Phase 5: Theme & Music Polish** - Consistent styling and background music

## Phase Details

### Phase 1: Foundation & Setup
**Goal**: Project is scaffolded as a single-page app with 3 views (landing, transition, collage) and deployed to GitHub Pages with shareable link
**Depends on**: Nothing (first phase)
**Requirements**: DEPLOY-01, DEPLOY-02
**Success Criteria** (what must be TRUE):
  1. Three views exist in single index.html (landing, transition, collage)
  2. Site is accessible via GitHub Pages URL
  3. Every visit to the URL starts at the landing page
  4. Basic navigation between views works via JS router
**Plans**: 2 plans

Plans:
- [x] 01-01-PLAN.md — Create SPA scaffold with 3 views, History API router, and base CSS theme
- [x] 01-02-PLAN.md — Deploy to GitHub Pages and verify live site

### Phase 2: Landing Page Experience
**Goal**: User sees the question and can interact with Yes/No buttons with celebration on Yes
**Depends on**: Phase 1
**Requirements**: LAND-01, LAND-02, LAND-03, LAND-04, LAND-05
**Success Criteria** (what must be TRUE):
  1. User sees "Will you be my Valentine Bubu?" as main heading
  2. Heart-shaped Yes button beats and glows pink on hover
  3. No button dodges away from cursor and cannot be clicked
  4. Clicking Yes triggers hearts and confetti explosion
  5. After celebration completes, page smoothly transitions to page 2
**Plans**: 2 plans

Plans:
- [x] 02-01-PLAN.md — Heart-shaped Yes button with heartbeat/glow and dodging No button
- [x] 02-02-PLAN.md — Confetti celebration on Yes click and smooth fade transition to page 2

### Phase 3: Transition Animation
**Goal**: User experiences the animated Valentine's message that auto-advances
**Depends on**: Phase 2
**Requirements**: TRANS-01, TRANS-02, TRANS-03
**Success Criteria** (what must be TRUE):
  1. User sees "Happy Valentine's day Bubuuuuuuuu" text with romantic animated entrance
  2. Page automatically advances to collage page after 4 seconds
  3. Transition between pages is smooth and polished
**Plans**: 1 plan

Plans:
- [x] 03-01-PLAN.md — Romantic animated entrance for image/text + 4-second auto-advance to collage

### Phase 4: Photo Collage
**Goal**: User sees all 28 photos scattered beautifully with love message
**Depends on**: Phase 3
**Requirements**: COLL-01, COLL-02, COLL-03, COLL-04
**Success Criteria** (what must be TRUE):
  1. All 28 photos from Documents/ folder display scattered across the page
  2. Photos appear as floating cards with rounded corners, soft shadows, and gentle bobbing animation
  3. Pink center box displays "I LOVE YOUUUUUU :** :))"
  4. Photos with different aspect ratios (portrait/landscape) all look good
**Plans**: 1 plan

Plans:
- [x] 04-01-PLAN.md — Scattered photo collage with 28 floating cards, bobbing animations, and centered love message

### Phase 5: Theme & Music Polish
**Goal**: Consistent romantic pink theme and music play throughout all three pages
**Depends on**: Phase 4
**Requirements**: THEME-01, THEME-02, THEME-03
**Success Criteria** (what must be TRUE):
  1. All three pages use consistent pink/romantic color scheme
  2. All animations throughout the site are smooth and polished
  3. Soft romantic background music plays continuously across all pages
  4. Music continues playing when transitioning between pages
**Plans**: 2 plans

Plans:
- [x] 05-01-PLAN.md — CSS theme tokens, animation polish, and reduced-motion accessibility
- [x] 05-02-PLAN.md — Background music download, fade-in audio handler, and end-to-end verification

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4 → 5

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation & Setup | 2/2 | Complete | 2026-02-07 |
| 2. Landing Page Experience | 2/2 | Complete | 2026-02-07 |
| 3. Transition Animation | 1/1 | Complete | 2026-02-07 |
| 4. Photo Collage | 1/1 | Complete | 2026-02-07 |
| 5. Theme & Music Polish | 2/2 | Complete | 2026-02-07 |
