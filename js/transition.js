/**
 * Transition page interactions
 * - Auto-advance to collage after 4 seconds
 * - Timer cleanup on manual continue or view deactivation
 */

(function() {
    'use strict';

    const AUTO_ADVANCE_DELAY = 4000; // 4 seconds

    let autoAdvanceTimer = null;

    function startAutoAdvance() {
        cleanupAutoAdvance(); // Prevent timer stacking
        autoAdvanceTimer = setTimeout(() => {
            navigate('/collage');
            autoAdvanceTimer = null;
        }, AUTO_ADVANCE_DELAY);
    }

    function cleanupAutoAdvance() {
        if (autoAdvanceTimer !== null) {
            clearTimeout(autoAdvanceTimer);
            autoAdvanceTimer = null;
        }
    }

    function initTransition() {
        const transitionView = document.getElementById('view-transition');
        const continueButton = document.getElementById('btn-continue');

        if (!transitionView) return;

        // Set up manual continue button
        if (continueButton) {
            continueButton.addEventListener('click', () => {
                cleanupAutoAdvance(); // Prevent double-navigation
                navigate('/collage');
            });
        }

        // Watch for active class changes to manage timer lifecycle
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                    if (transitionView.classList.contains('active')) {
                        // View activated - start auto-advance timer
                        startAutoAdvance();
                    } else {
                        // View deactivated - clean up timer
                        cleanupAutoAdvance();
                    }
                }
            });
        });

        observer.observe(transitionView, {
            attributes: true,
            attributeFilter: ['class']
        });
    }

    // Cleanup on page unload
    window.addEventListener('beforeunload', cleanupAutoAdvance);

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTransition);
    } else {
        initTransition();
    }
})();
