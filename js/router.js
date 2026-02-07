/**
 * Vanilla JavaScript SPA Router using History API
 * Handles view switching without page reloads
 */

// Route map: maps URL paths to view element IDs
const routes = {
    '/': 'view-landing',
    '/transition': 'view-transition',
    '/collage': 'view-collage'
};

/**
 * Navigate to a new view programmatically
 * @param {string} path - The route path to navigate to
 */
function navigate(path) {
    // Update browser history
    history.pushState({ path }, '', path);

    // Render the new view
    renderView(path);
}

/**
 * Render the view corresponding to the given path
 * @param {string} path - The route path to render
 */
function renderView(path) {
    // Look up the view ID from the routes map
    const viewId = routes[path] || 'view-landing';

    // Hide all views
    const allViews = document.querySelectorAll('.view');
    allViews.forEach(view => {
        view.classList.remove('active');
    });

    // Show the target view
    const targetView = document.getElementById(viewId);
    if (targetView) {
        targetView.classList.add('active');
    }

    // Scroll to top of page
    window.scrollTo(0, 0);
}

/**
 * Handle browser back/forward button navigation
 * Uses setTimeout to avoid stale state issues (critical for correct behavior)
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
    // Always replace current state with landing page
    // This ensures every fresh visit starts at the landing view
    history.replaceState({ path: '/' }, '', '/');
})();

// Export navigate to window for use in onclick handlers
window.navigate = navigate;
