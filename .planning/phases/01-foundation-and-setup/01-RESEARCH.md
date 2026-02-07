# Phase 1: Foundation & Setup - Research

**Researched:** 2026-02-07
**Domain:** Static HTML/CSS/JS Website Architecture & GitHub Pages Deployment
**Confidence:** HIGH

## Summary

This research investigates the architectural decision between multi-page and single-page approaches for a pure HTML/CSS/JS Valentine's Day website deployed to GitHub Pages. The primary constraint is maintaining audio continuity across page transitions and avoiding build tooling complexity.

**Key Finding:** Single-page application (SPA) architecture is strongly recommended for this project. Audio continuity is trivial in SPAs (no page reloads), while multi-page implementations require complex state management or compromise user experience. Modern vanilla JavaScript provides all necessary routing capabilities through the History API, and the View Transitions API (2025+) enables smooth animations without frameworks.

**Primary recommendation:** Use single-page architecture with vanilla JavaScript routing (History API + popstate events), store view templates in hidden divs or template tags, and deploy to GitHub Pages via simple branch-based deployment.

## Standard Stack

### Core Technologies
| Library/Tool | Version | Purpose | Why Standard |
|--------------|---------|---------|--------------|
| Pure HTML5 | N/A | Markup structure | No framework constraint, zero build step required |
| CSS3 Custom Properties | N/A | Theming/styling | Native browser support, JavaScript-accessible theming |
| History API | Native | Client-side routing | Standard browser API for SPAs, no library needed |
| GitHub Pages | N/A | Free static hosting | Zero-config deployment, free SSL, reliable hosting |

### Supporting Technologies
| Tool | Purpose | When to Use |
|------|---------|-------------|
| View Transitions API | Smooth page transitions | Chrome/Edge only (graceful degradation for others) |
| CSS Grid/Flexbox | Layout | Responsive photo grid, component positioning |
| HTML5 Audio Element | Background music | Continuous playback across views (SPA advantage) |
| sessionStorage/localStorage | State persistence | Optional - storing user progress or preferences |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Single-page (SPA) | Multi-page (3 HTML files) | Multi-page requires 404.html hack for GitHub Pages routing, breaks audio continuity, adds complexity |
| History API | Hash-based routing (#/page) | Hash routing works but produces ugly URLs (#/transition vs /transition) |
| Vanilla JS | Framework (React/Vue) | Frameworks add build complexity, overkill for 3 views |

**Installation:**
No installation required - pure static files deployed directly to GitHub Pages.

## Architecture Patterns

### Recommended Project Structure
```
BeMyValentine/
├── index.html           # Single HTML file with all views
├── css/
│   └── styles.css       # All styles (or split by view)
├── js/
│   ├── router.js        # History API routing logic
│   └── app.js           # View rendering & initialization
├── assets/
│   ├── images/          # 28 Valentine's photos
│   └── audio/           # Background music file
└── README.md            # Project documentation
```

### Pattern 1: Single-Page Architecture with View Switching
**What:** One index.html file containing all page content in hidden sections/templates, JavaScript shows/hides views based on URL.

**When to use:** When audio continuity matters, smooth transitions required, no build tools allowed.

**Example:**
```html
<!-- index.html structure -->
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Be My Valentine?</title>
    <link rel="stylesheet" href="css/styles.css" />
</head>
<body>
    <!-- Audio plays continuously -->
    <audio id="bgMusic" loop autoplay>
        <source src="assets/audio/romantic-music.mp3" type="audio/mpeg">
    </audio>

    <!-- Landing page view -->
    <div id="view-landing" class="view active">
        <h1>Will you be my Valentine?</h1>
        <button onclick="navigate('/transition')">Yes!</button>
    </div>

    <!-- Transition view -->
    <div id="view-transition" class="view hidden">
        <div class="animated-message">
            <!-- Animated content -->
        </div>
    </div>

    <!-- Collage view -->
    <div id="view-collage" class="view hidden">
        <div class="photo-grid">
            <!-- 28 photos -->
        </div>
    </div>

    <script src="js/router.js"></script>
    <script src="js/app.js"></script>
</body>
</html>
```

### Pattern 2: History API Routing
**What:** Use `history.pushState()` to change URL without page reload, listen for `popstate` events to handle back/forward buttons.

**When to use:** Always in vanilla JS SPAs - provides clean URLs and proper browser history.

**Example:**
```javascript
// js/router.js
// Source: https://developer.mozilla.org/en-US/docs/Web/API/History/pushState

const routes = {
    '/': 'view-landing',
    '/transition': 'view-transition',
    '/collage': 'view-collage'
};

function navigate(path) {
    // Update browser history
    history.pushState({ path }, '', path);
    // Render the view
    renderView(path);
}

function renderView(path) {
    const viewId = routes[path] || routes['/'];

    // Hide all views
    document.querySelectorAll('.view').forEach(v => {
        v.classList.remove('active');
        v.classList.add('hidden');
    });

    // Show target view
    const targetView = document.getElementById(viewId);
    targetView.classList.remove('hidden');
    targetView.classList.add('active');
}

// Handle back/forward buttons
window.addEventListener('popstate', (event) => {
    // CRITICAL: Use setTimeout to ensure DOM is ready
    setTimeout(() => {
        const path = event.state?.path || '/';
        renderView(path);
    }, 0);
});

// Initialize on page load
history.replaceState({ path: location.pathname }, '', location.pathname);
renderView(location.pathname);
```

### Pattern 3: View Transitions API Enhancement
**What:** Modern browser API for smooth animated transitions between DOM states.

**When to use:** As progressive enhancement - Chrome/Edge get animations, other browsers get instant transitions.

**Example:**
```javascript
// Enhanced renderView with View Transitions API
function renderView(path) {
    // Check browser support
    if (document.startViewTransition) {
        document.startViewTransition(() => {
            updateDOM(path);
        });
    } else {
        // Fallback for unsupported browsers
        updateDOM(path);
    }
}

function updateDOM(path) {
    const viewId = routes[path] || routes['/'];
    document.querySelectorAll('.view').forEach(v => {
        v.classList.remove('active');
        v.classList.add('hidden');
    });
    document.getElementById(viewId).classList.remove('hidden');
    document.getElementById(viewId).classList.add('active');
}
```

### Pattern 4: GitHub Pages Deployment
**What:** Branch-based deployment - push to main branch, GitHub serves static files automatically.

**When to use:** Always for simple static sites without build steps.

**Setup:**
1. Repository Settings > Pages
2. Source: "Deploy from a branch"
3. Branch: "main" (or "gh-pages")
4. Folder: "/ (root)"
5. Save

**index.html requirement:** GitHub Pages looks for `index.html` in the root as the entry point.

### Anti-Patterns to Avoid

- **Multi-page without 404.html hack:** GitHub Pages returns 404 for SPA routes like `/transition` on direct access/refresh unless you implement the redirect hack (complex, SEO-negative).

- **Using hash routing (#/page):** Produces ugly URLs and feels less professional. History API is better unless IE11 support is required (not relevant in 2026).

- **Inline styles in HTML:** Keep CSS in separate files for maintainability. Use CSS custom properties for theming.

- **Loading all 28 photos upfront:** Use lazy loading for images below the fold (collage page).

- **Ignoring popstate setTimeout:** Accessing `document.location` immediately in popstate handler can read stale state. Always wrap in `setTimeout(..., 0)`.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Image lazy loading | Custom intersection observer logic | Native `loading="lazy"` attribute | Browser-optimized, zero JavaScript required |
| Audio state management | Custom play/pause/time tracking | HTML5 Audio API | Handles all edge cases, browser controls available |
| Responsive images | JavaScript viewport detection | `<picture>` element + `srcset` | Declarative, browser handles device selection |
| CSS theming | JavaScript color switching | CSS Custom Properties (`--color-primary`) | Cascade-aware, faster, cleaner separation |
| Smooth scrolling | Custom scroll animation | `scroll-behavior: smooth` CSS | Native, accessible, respects user preferences |

**Key insight:** Modern HTML5/CSS3 APIs solve 90% of "simple" problems better than custom JavaScript. The complexity is in edge cases (browser differences, accessibility, performance) that native features already handle.

## Common Pitfalls

### Pitfall 1: GitHub Pages SPA 404 Errors on Refresh
**What goes wrong:** User navigates to `/transition` via SPA routing (works fine), then refreshes browser. GitHub Pages server returns 404 because no `transition.html` file exists.

**Why it happens:** GitHub Pages is a static file server. It doesn't understand SPA routing - it looks for actual files matching the URL path.

**How to avoid:**
- **Option 1 (Recommended for this project):** Keep all URLs at root level (no deep paths). `index.html` serves all content, routing is cosmetic.
- **Option 2:** Implement the 404.html redirect hack (converts `/transition` to `/?/transition`, then JavaScript restores URL). Source: https://github.com/rafgraph/spa-github-pages

**Warning signs:**
- Direct navigation to routes works in development but fails in production
- Refresh/reload on non-root routes shows 404

### Pitfall 2: popstate Event Not Firing or Accessing Stale State
**What goes wrong:** Back/forward buttons don't update the view, or they show wrong content.

**Why it happens:**
1. `pushState()` and `replaceState()` do NOT trigger popstate - only browser navigation does
2. Accessing `document.location` immediately in popstate handler may read stale DOM state

**How to avoid:**
```javascript
// ✓ CORRECT - Manual rendering after pushState
function navigate(path) {
    history.pushState({ path }, '', path);
    renderView(path);  // Must call explicitly!
}

// ✓ CORRECT - setTimeout in popstate
window.addEventListener('popstate', (event) => {
    setTimeout(() => {
        renderView(event.state?.path || '/');
    }, 0);
});
```

**Warning signs:**
- Clicking navigation works, back button doesn't
- Back button shows previous URL but wrong content

### Pitfall 3: Audio Autoplay Blocked by Browser
**What goes wrong:** Background music doesn't play automatically despite `autoplay` attribute.

**Why it happens:** Modern browsers block autoplay until user interacts with the page (prevents annoying auto-playing ads).

**How to avoid:**
```javascript
// Start audio on first user interaction
document.addEventListener('click', () => {
    const audio = document.getElementById('bgMusic');
    if (audio.paused) {
        audio.play().catch(err => {
            console.log('Autoplay prevented:', err);
            // Show "Click to play music" button
        });
    }
}, { once: true });
```

**Warning signs:**
- Audio works in development, fails in production
- Console shows "play() request was interrupted" errors

### Pitfall 4: Missing Viewport Meta Tag
**What goes wrong:** Site looks fine on desktop but broken on mobile (tiny text, horizontal scrolling).

**Why it happens:** Without viewport meta, mobile browsers assume desktop layout and zoom out.

**How to avoid:**
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```

**Warning signs:**
- Text too small to read on mobile
- Layout doesn't respond to screen size

### Pitfall 5: Path Issues with Assets on GitHub Pages
**What goes wrong:** Images/CSS/JS load locally but 404 on GitHub Pages.

**Why it happens:**
- Using absolute paths like `/css/styles.css` works locally but breaks if deployed to `username.github.io/BeMyValentine/` (repo name becomes URL path).
- Relative paths starting with `/` resolve from domain root, not repo root.

**How to avoid:**
- Use relative paths without leading slash: `css/styles.css` (not `/css/styles.css`)
- Or deploy to custom domain where repo is at root
- Or use GitHub Pages custom domain

**Warning signs:**
- Everything works locally (file:// or localhost)
- Production shows broken images/styles

## Code Examples

### Complete Minimal SPA Router
```javascript
// js/router.js
// Source: Based on MDN History API documentation
// https://developer.mozilla.org/en-US/docs/Web/API/History_API

const routes = {
    '/': 'view-landing',
    '/transition': 'view-transition',
    '/collage': 'view-collage'
};

function navigate(path) {
    history.pushState({ path }, '', path);
    renderView(path);
}

function renderView(path) {
    const viewId = routes[path] || routes['/'];

    document.querySelectorAll('.view').forEach(view => {
        view.style.display = 'none';
    });

    const targetView = document.getElementById(viewId);
    targetView.style.display = 'block';
}

window.addEventListener('popstate', (event) => {
    setTimeout(() => {
        const path = event.state?.path || location.pathname;
        renderView(path);
    }, 0);
});

// Initialize
if (!history.state) {
    history.replaceState({ path: location.pathname }, '', location.pathname);
}
renderView(location.pathname);

// Export for inline onclick handlers
window.navigate = navigate;
```

### CSS Custom Properties for Theming
```css
/* css/styles.css */
/* Source: MDN CSS Custom Properties Guide */
/* https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties */

:root {
    /* Color scheme */
    --color-primary: #FF69B4;      /* Hot pink */
    --color-secondary: #FFB6C1;    /* Light pink */
    --color-accent: #FF1493;       /* Deep pink */
    --color-text: #333333;
    --color-background: #FFF0F5;   /* Lavender blush */

    /* Spacing */
    --spacing-sm: 0.5rem;
    --spacing-md: 1rem;
    --spacing-lg: 2rem;

    /* Typography */
    --font-family: 'Georgia', serif;
    --font-size-base: 16px;
}

body {
    background-color: var(--color-background);
    color: var(--color-text);
    font-family: var(--font-family);
    margin: 0;
    padding: 0;
}

/* View switching */
.view {
    display: none;
    min-height: 100vh;
    padding: var(--spacing-lg);
}

.view.active {
    display: block;
}
```

### Essential HTML Meta Tags
```html
<!-- Source: MDN Web Docs -->
<!-- https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta -->
<!DOCTYPE html>
<html lang="en">
<head>
    <!-- REQUIRED: Character encoding -->
    <meta charset="utf-8" />

    <!-- REQUIRED: Mobile responsiveness -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <!-- SEO: Page description -->
    <meta name="description" content="A romantic Valentine's Day website with photos and a special message" />

    <!-- SEO: Search engine instructions -->
    <meta name="robots" content="index, follow" />

    <!-- Theme color for mobile browsers -->
    <meta name="theme-color" content="#FF69B4" />

    <!-- Color scheme support -->
    <meta name="color-scheme" content="light" />

    <title>Be My Valentine? 💖</title>
    <link rel="stylesheet" href="css/styles.css" />
</head>
<body>
    <!-- Content -->
</body>
</html>
```

### Lazy Loading Images
```html
<!-- Native lazy loading - no JavaScript needed -->
<!-- Source: MDN <img> element documentation -->
<div class="photo-grid">
    <img
        src="assets/images/photo-01.jpg"
        alt="Valentine memory 1"
        loading="lazy"
        width="300"
        height="300"
    />
    <!-- Repeat for 28 photos -->
</div>
```

### View Transitions API (Progressive Enhancement)
```javascript
// js/app.js
// Source: MDN View Transitions API
// https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API

function renderViewWithTransition(path) {
    // Check for browser support
    if (document.startViewTransition) {
        document.startViewTransition(() => {
            updateDOM(path);
        });
    } else {
        // Graceful fallback
        updateDOM(path);
    }
}

function updateDOM(path) {
    const viewId = routes[path] || routes['/'];

    document.querySelectorAll('.view').forEach(v => {
        v.classList.remove('active');
    });

    document.getElementById(viewId).classList.add('active');
}
```

```css
/* Customize the transition animation */
/* Source: MDN View Transitions API */
::view-transition-old(root) {
    animation: fade-out 0.3s ease-out;
}

::view-transition-new(root) {
    animation: fade-in 0.3s ease-in;
}

@keyframes fade-out {
    to { opacity: 0; }
}

@keyframes fade-in {
    from { opacity: 0; }
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Hash routing (#/page) | History API (pushState) | 2011 (HTML5) | Clean URLs, better SEO, feels like traditional navigation |
| jQuery for DOM manipulation | Vanilla JS querySelector/classList | 2015+ | Zero dependencies, better performance, modern syntax |
| Manual CSS animations | View Transitions API | 2024-2025 | Smooth cross-fades with ~10 lines of code, browser-optimized |
| Multiple HTML files | Single-page architecture | Ongoing | Better for app-like experiences, continuous audio, no page flash |
| Preprocessors (SASS) for theming | CSS Custom Properties | 2017+ | Runtime themability, JavaScript-accessible, no build step |

**Deprecated/outdated:**
- **Hash routing:** Still works but History API is cleaner for new projects
- **jQuery:** No longer needed - vanilla JS has caught up (querySelector, fetch, classList)
- **Polyfills for CSS Grid/Flexbox:** All modern browsers support natively (2020+)
- **Vendor prefixes for common CSS:** Most features are standardized (-webkit- rarely needed)

## Open Questions

1. **Photo optimization strategy**
   - What we know: 28 photos need to be displayed in a grid
   - What's unclear: Current file sizes, whether they're already web-optimized
   - Recommendation: Check photo sizes during implementation. If >500KB each, recommend compression/resize. Use native `loading="lazy"` for below-fold images.

2. **Audio file format and fallback**
   - What we know: HTML5 audio element supports MP3, OGG, WAV
   - What's unclear: Whether a specific audio file is already chosen
   - Recommendation: Use MP3 (universal browser support). Provide OGG as fallback for older Firefox. Keep file size <5MB for fast loading.

3. **View Transitions API adoption**
   - What we know: Chrome/Edge support is solid, Safari/Firefox partial
   - What's unclear: Whether graceful degradation is acceptable to user
   - Recommendation: Implement as progressive enhancement. Chrome users get smooth animations, others get instant transitions (still functional).

4. **Domain/hosting preference**
   - What we know: GitHub Pages provides `username.github.io/BeMyValentine/`
   - What's unclear: Whether custom domain is desired
   - Recommendation: Start with default GitHub Pages URL. Custom domain can be added later via CNAME if desired (requires domain registration).

## Sources

### Primary (HIGH confidence)
- [MDN History API pushState](https://developer.mozilla.org/en-US/docs/Web/API/History/pushState) - Routing implementation details
- [MDN Window popstate event](https://developer.mozilla.org/en-US/docs/Web/API/Window/popstate_event) - Back/forward button handling
- [MDN View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API) - Smooth transitions between views
- [GitHub Pages Quickstart](https://docs.github.com/en/pages/quickstart) - Deployment setup and requirements
- [MDN <meta> element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta) - Essential meta tags
- [MDN CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties) - CSS variables with JavaScript

### Secondary (MEDIUM confidence)
- [SPA routing with vanilla JavaScript (DEV Community)](https://dev.to/dcodeyt/building-a-single-page-app-without-frameworks-hl9) - Community patterns verified against MDN
- [GitHub Pages SPA 404 workaround](https://github.com/rafgraph/spa-github-pages) - Official solution for SPA routing on GitHub Pages
- [Smooth Page Transitions with View Transitions API](https://dev.to/highflyer910/smooth-page-transitions-with-zero-libraries-the-view-transitions-api-3o0m) - Progressive enhancement patterns

### Tertiary (LOW confidence)
- General WebSearch findings on vanilla JavaScript trends - used for context, not technical specifications

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - All recommendations based on MDN official documentation and GitHub official docs
- Architecture patterns: HIGH - History API and View Transitions API are well-documented with clear browser support
- Pitfalls: HIGH - Based on official GitHub Pages troubleshooting docs and MDN event timing specifications
- Asset management: MEDIUM - Best practices from multiple sources, not official specification

**Research date:** 2026-02-07
**Valid until:** 2026-08-07 (6 months) - HTML/CSS/GitHub Pages are stable technologies. View Transitions API may gain broader browser support in this timeframe.
