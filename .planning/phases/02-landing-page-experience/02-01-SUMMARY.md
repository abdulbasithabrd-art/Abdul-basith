---
phase: 02-landing-page-experience
plan: 01
subsystem: ui-interaction
completed: 2026-02-07
duration: 1.5 min
tags: [css-animations, pointer-events, heart-button, dodge-mechanics]

requires:
  - 01-01: SPA scaffold with view structure
  - 01-02: GitHub Pages deployment

provides:
  - Heart-shaped Yes button with CSS pseudo-elements technique
  - Heartbeat pulse animation with hover glow effect
  - No button dodge mechanics using pointer events
  - Viewport boundary clamping for button movement

affects:
  - 02-02: Yes button click handler will wire to this heart button
  - 02-03: Confetti will overlay the heart button on click

tech-stack:
  added:
    - CSS pseudo-elements for heart shape (::before, ::after)
    - CSS keyframe animations (heartbeat, pulse-glow)
    - Pointer Events API (pointermove with passive listener)
  patterns:
    - IIFE pattern for JS module encapsulation
    - Progressive enhancement (button works without JS)
    - GPU-accelerated animations (will-change: transform)

key-files:
  created:
    - css/landing.css: Heart button styles, animations, responsive design
    - js/landing.js: No button dodge mechanics with pointer events
  modified:
    - index.html: Added landing.css link, heart button markup, landing.js script

decisions:
  - decision: Use CSS pseudo-elements for heart shape instead of SVG
    rationale: Simpler implementation, animates cleanly with CSS transforms
    impact: Heart button is fully styled with CSS, no external assets needed

  - decision: Use pointermove instead of mousemove
    rationale: Unified support for mouse, touch, and stylus input
    impact: Works on mobile devices and tablets with touch screens

  - decision: Switch to position:fixed only on first dodge
    rationale: Avoid layout thrash by keeping relative positioning until dodge starts
    impact: Better initial rendering performance, cleaner layout

  - decision: Clamp button position to viewport bounds
    rationale: Prevent button from disappearing off screen and becoming unreachable
    impact: Button always stays visible and accessible (though uncatchable)
---

# Phase 2 Plan 01: Interactive Landing Buttons Summary

**One-liner:** Heart-shaped Yes button with heartbeat pulse/glow and No button that dodges pointer via CSS pseudo-elements + pointer events API.

## What Was Built

Built the core interactive elements of the landing page: a visually striking heart-shaped "Yes" button with continuous heartbeat animation and hover glow effects, and a playful "No" button that dodges away from the cursor using pointer event mechanics.

### Task 1: Heart-shaped Yes button and No button HTML/CSS

**Completed:** 2026-02-07
**Commit:** e811ef9

Created `css/landing.css` with:
- Heart shape using CSS pseudo-elements technique (rotated square + two circles)
- Heartbeat animation with 1.5s cycle (scale variations at 0%, 25%, 50%, 75%, 100%)
- Hover glow effect with pulse-glow keyframes (pink box-shadow oscillation)
- Counter-rotated text content so "Yes!" reads correctly inside the heart
- No button styles with 0.3s transition for smooth dodge movement
- Responsive design reducing heart from 100px to 80px on mobile

Updated `index.html`:
- Added `landing.css` link in head after styles.css
- Replaced simple Yes button with heart button markup (span for content)
- Added No button alongside in `.landing-buttons` flex container
- Added `landing.js` script tag after app.js

**Key technique:** CSS transform rotate(45deg) on container + two border-radius 50% pseudo-elements positioned to form heart lobes.

### Task 2: No button dodge mechanics with pointer events

**Completed:** 2026-02-07
**Commit:** b15e3fa

Created `js/landing.js` with:
- `pointermove` event listener (not mousemove) for unified input support
- Distance calculation from pointer to button center using Pythagorean theorem
- Dodge trigger when distance < 150px threshold
- Movement opposite to pointer direction (angle calculation with atan2)
- Viewport boundary clamping with Math.max/min to prevent off-screen escape
- Switch to position:fixed on first dodge to avoid layout thrash
- Passive event listener flag for scroll performance

**Key mechanic:** Button calculates angle to pointer, moves 100px in opposite direction, clamped to viewport bounds. CSS transition makes movement smooth rather than instant.

## Deviations from Plan

None - plan executed exactly as written.

## Technical Highlights

**Heart button CSS architecture:**
- Container: 100x100px square rotated 45deg (becomes diamond)
- ::before pseudo: 100x100px circle at bottom-left
- ::after pseudo: 100x100px circle at top-right
- Result: Two circles + rotated square = perfect heart shape
- Content span: counter-rotated -45deg to make text readable

**Dodge mechanics optimization:**
- `pointermove` instead of `mousemove` → works on touch devices
- `passive: true` listener → doesn't block scrolling
- `will-change: transform` on heart → GPU acceleration
- Position switch on first dodge only → no layout thrash on load
- `transition: all 0.3s ease-out` → smooth movement without JavaScript animation

**Responsive approach:**
- Heart scales down to 80px on mobile (pseudo-elements scale proportionally)
- Button container uses flex-wrap for small screens
- Font sizes reduce proportionally to maintain readability

## Next Phase Readiness

**Ready to proceed with Phase 2, Plan 02 (Yes button wiring + confetti):**
- Heart button markup is in place with id="btn-yes"
- No click handler attached yet (as planned)
- Canvas-confetti CDN not added yet (as planned)
- Button is visually complete and animating

**No blockers.** Plan 02 can wire the click handler and add confetti overlay.

## Performance Notes

- Heartbeat animation uses GPU-accelerated transform (not width/height)
- Pointer event listener is passive → no scroll blocking
- IIFE wrapper prevents global scope pollution
- DOM-ready check avoids running before elements exist

## Browser Compatibility

**Modern browsers only (2020+):**
- CSS custom properties (already in use from Phase 1)
- CSS keyframe animations (widely supported)
- Pointer Events API (supported in all modern browsers, iOS Safari 13+)
- getBoundingClientRect (universal support)

**No polyfills needed** for target audience (modern mobile/desktop).

## Metrics

- Files created: 2 (landing.css, landing.js)
- Files modified: 1 (index.html)
- Lines of code: ~150 CSS, ~65 JS
- Commits: 2 atomic commits
- Duration: ~1.5 min

## Testing Notes

**Visual verification needed:**
1. Heart button appears as heart shape (not rectangle)
2. Heartbeat animation runs continuously
3. Hover triggers glow and faster pulse
4. No button dodges when cursor approaches
5. No button stays on screen (doesn't escape viewport)
6. Layout is centered and responsive on mobile

**Manual test:** Try to click the No button. It should be effectively impossible because it moves away before the click lands.
