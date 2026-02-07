/**
 * Landing page interactions
 * - No button dodge mechanics
 */

(function() {
    'use strict';

    const DODGE_DISTANCE = 100;   // pixels to move away
    const DODGE_THRESHOLD = 150;  // start dodging when pointer within this distance

    function initLanding() {
        const noButton = document.getElementById('btn-no');
        if (!noButton) return;

        initDodgeButton(noButton);
    }

    function initDodgeButton(button) {
        let isDodging = false;

        document.addEventListener('pointermove', (e) => {
            const rect = button.getBoundingClientRect();
            const btnCenterX = rect.left + rect.width / 2;
            const btnCenterY = rect.top + rect.height / 2;

            const deltaX = e.clientX - btnCenterX;
            const deltaY = e.clientY - btnCenterY;
            const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

            if (distance < DODGE_THRESHOLD) {
                if (!isDodging) {
                    // Switch to fixed positioning on first dodge
                    const currentRect = button.getBoundingClientRect();
                    button.style.position = 'fixed';
                    button.style.left = currentRect.left + 'px';
                    button.style.top = currentRect.top + 'px';
                    button.style.zIndex = '1000';
                    isDodging = true;
                }

                // Move opposite direction from pointer
                const angle = Math.atan2(deltaY, deltaX);
                const moveX = -Math.cos(angle) * DODGE_DISTANCE;
                const moveY = -Math.sin(angle) * DODGE_DISTANCE;

                // Clamp to viewport bounds
                const maxX = window.innerWidth - rect.width;
                const maxY = window.innerHeight - rect.height;
                const newX = Math.max(0, Math.min(maxX, rect.left + moveX));
                const newY = Math.max(0, Math.min(maxY, rect.top + moveY));

                button.style.left = newX + 'px';
                button.style.top = newY + 'px';
            }
        }, { passive: true });
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initLanding);
    } else {
        initLanding();
    }
})();
