# BeMyValentine

## What This Is

A romantic Valentine's Day website for Bubu — a 3-page experience that asks "Will you be my Valentine?", celebrates with a heartfelt animated message, and finishes with a scattered photo collage of the couple. Hosted for free online so she can access it via a shared link.

## Core Value

The moment she clicks "Yes" and sees the celebration — that surprise and delight is everything.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Landing page with "Will you be my Valentine Bubu?" question
- [ ] Yes button as a heart that beats/glows pink on hover
- [ ] No button that dodges the cursor (can't be clicked)
- [ ] Hearts/confetti celebration explosion on Yes click before transitioning
- [ ] Transition page with animated "Happy Valentine's day Bubuuuuuuuu" text
- [ ] Transition page auto-advances to final page after 6 seconds
- [ ] Final page with 28 photos scattered as floating cards (rounded corners, soft shadows, gentle bobbing)
- [ ] Pink center box on final page with "I LOVE YOUUUUUU :** :))"
- [ ] Handle mixed aspect ratio photos gracefully
- [ ] Soft romantic background music throughout all pages
- [ ] Pink/romantic color theme on all pages
- [ ] Beautiful, polished UI with smooth animations
- [ ] Free hosting with shareable link (GitHub Pages or Netlify)
- [ ] Every link visit starts fresh at landing page

### Out of Scope

- Mobile app — web-only, accessed via link
- Backend/database — pure static site, no server needed
- User accounts/login — public link, no auth
- Video content — photos only

## Context

- 28 JPG photos in `Documents/` folder, various aspect ratios
- This is a personal gift, not a product — polish matters more than scalability
- Only two people will use it (him and her)
- Valentine's Day 2026 timing — needs to be ready soon
- Static site (HTML/CSS/JS) — no framework needed, keeps hosting simple and free

## Constraints

- **Hosting**: Must be free — GitHub Pages or Netlify
- **Tech**: Pure HTML/CSS/JS — no build step, no dependencies, instant deploy
- **Images**: 28 photos must load reasonably fast — may need optimization
- **Audio**: Background music needs a royalty-free romantic track (or CSS-only approach)
- **Browser**: Should work on both desktop and mobile (she might open on phone)

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Pure HTML/CSS/JS (no framework) | Simplest deploy, no build step, free hosting anywhere | -- Pending |
| GitHub Pages for hosting | Free, simple, just push and it's live | -- Pending |
| Floating card style for photos | User chose this over polaroid or raw scattered | -- Pending |
| Confetti celebration on Yes click | User wants a moment of delight before transition | -- Pending |
| Soft romantic background music | User wants audio atmosphere throughout | -- Pending |

---
*Last updated: 2026-02-07 after initialization*
