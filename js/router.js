/**
 * Vanilla JavaScript SPA Router using History API
 * Handles view switching without page reloads
 * Base-path aware for GitHub Pages subdirectory deployment
 */

// Auto-detect base path from current URL (e.g., /BeMyValentine/)
const BASE_PATH = location.pathname.replace(/\/$/, '') || '';

// Route map: maps logical paths to view element IDs
const routes = {
    '/': 'view-landing',
    '/transition': 'view-transition',
    '/collage': 'view-collage'
};

/**
 * Navigate to a new view programmatically
 * @param {string} path - The logical route path (e.g., '/transition')
 */
function navigate(path) {
    try {
        history.pushState({ path }, '', BASE_PATH + path);
    } catch (e) {
        // pushState may fail on file:// protocol — navigation still works via renderView
    }
    renderView(path);
}

/**
 * Render the view corresponding to the given path
 * @param {string} path - The logical route path
 */
function renderView(path) {
    const viewId = routes[path] || 'view-landing';

    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });

    const targetView = document.getElementById(viewId);
    if (targetView) {
        targetView.classList.add('active');
    }

    window.scrollTo(0, 0);
}

/**
 * Handle browser back/forward button navigation
 * Uses setTimeout to avoid stale state issues
 */
window.addEventListener('popstate', (event) => {
    setTimeout(() => {
        const path = event.state?.path || '/';
        renderView(path);
    }, 0);
});

/**
 * Initialize router on page load
 * DEPLOY-02: Always start at landing page for shareable link
 */
(function initRouter() {
    history.replaceState({ path: '/' }, '', BASE_PATH + '/');
})();

window.navigate = navigate;
