/**
 * Landing page interactions
 * - No button dodge mechanics
 */

(function() {
    'use strict';

    const DODGE_DISTANCE = 100;   // pixels to move away
    const DODGE_THRESHOLD = 150;  // start dodging when pointer within this distance

    function initYesButton() {
        const yesButton = document.getElementById('btn-yes');
        const noButton = document.getElementById('btn-no');
        if (!yesButton) return;

        yesButton.addEventListener('click', async () => {
            // Disable both buttons during celebration
            yesButton.disabled = true;
            yesButton.style.pointerEvents = 'none';
            if (noButton) noButton.style.display = 'none';

            // Run celebration
            await celebrate();

            // Small pause after celebration before transition
            await new Promise(resolve => setTimeout(resolve, 300));

            // Navigate to transition view (router handles class switching)
            navigate('/transition');
        });
    }

    async function celebrate() {
        // Create heart shape from emoji
        const heart = confetti.shapeFromText({ text: '❤️' });

        // Main confetti burst from center
        const burst1 = confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#FF69B4', '#FFB6C1', '#FF1493', '#FFC0CB', '#FF85B3']
        });

        // Left side burst
        const burst2 = confetti({
            particleCount: 50,
            angle: 60,
            spread: 55,
            origin: { x: 0, y: 0.7 },
            colors: ['#FF69B4', '#FFB6C1', '#FF1493']
        });

        // Right side burst
        const burst3 = confetti({
            particleCount: 50,
            angle: 120,
            spread: 55,
            origin: { x: 1, y: 0.7 },
            colors: ['#FF69B4', '#FFB6C1', '#FF1493']
        });

        // Hearts explosion
        const hearts = confetti({
            particleCount: 30,
            spread: 360,
            shapes: [heart],
            scalar: 2,
            gravity: 0.8,
            ticks: 100,
            origin: { y: 0.5 }
        });

        // Wait for all animations to complete (~3-4 seconds)
        await Promise.all([burst1, burst2, burst3, hearts]);
    }

    function initLanding() {
        const noButton = document.getElementById('btn-no');
        if (noButton) initDodgeButton(noButton);

        initYesButton();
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
