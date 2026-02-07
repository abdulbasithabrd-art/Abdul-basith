/**
 * Landing page interactions
 * - No button dodge mechanics
 * - Yes button celebration + navigation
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

            // Run celebration, then navigate regardless of confetti errors
            try {
                await celebrate();
            } catch (err) {
                console.warn('Confetti error (non-blocking):', err);
            }

            // Brief pause before transition
            await new Promise(resolve => setTimeout(resolve, 100));

            // Navigate to transition view — with fallback for file:// protocol
            try {
                navigate('/transition');
            } catch (e) {
                // Direct DOM switch if pushState fails (file:// URLs)
                document.querySelectorAll('.view').forEach(function(v) { v.classList.remove('active'); });
                document.getElementById('view-transition').classList.add('active');
            }
        });
    }

    async function celebrate() {
        // Try emoji heart shape, fall back to circle if not supported
        var heart;
        try {
            heart = confetti.shapeFromText({ text: '❤️' });
        } catch (e) {
            heart = 'circle';
        }

        // Main confetti burst from center
        var burst1 = confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            ticks: 50,
            colors: ['#FF69B4', '#FFB6C1', '#FF1493', '#FFC0CB', '#FF85B3']
        });

        // Left side burst
        var burst2 = confetti({
            particleCount: 50,
            angle: 60,
            spread: 55,
            origin: { x: 0, y: 0.7 },
            ticks: 50,
            colors: ['#FF69B4', '#FFB6C1', '#FF1493']
        });

        // Right side burst
        var burst3 = confetti({
            particleCount: 50,
            angle: 120,
            spread: 55,
            origin: { x: 1, y: 0.7 },
            ticks: 50,
            colors: ['#FF69B4', '#FFB6C1', '#FF1493']
        });

        // Hearts explosion
        var hearts = confetti({
            particleCount: 30,
            spread: 360,
            shapes: [heart],
            scalar: 2,
            gravity: 0.8,
            ticks: 50,
            origin: { y: 0.5 }
        });

        // Wait for all animations to complete (~1.5 seconds)
        await Promise.all([burst1, burst2, burst3, hearts]);
    }

    function initLanding() {
        var noButton = document.getElementById('btn-no');
        if (noButton) initDodgeButton(noButton);

        initYesButton();
    }

    function initDodgeButton(button) {
        // Snapshot natural position, then fix it shifted right to avoid heart overlap
        var rect = button.getBoundingClientRect();
        var baseX = rect.left + 152;
        var baseY = rect.top - 77;
        var offsetX = 0;
        var offsetY = 0;

        button.style.position = 'fixed';
        button.style.left = baseX + 'px';
        button.style.top = baseY + 'px';
        button.style.zIndex = '1000';
        button.style.margin = '0';

        document.addEventListener('pointermove', function(e) {
            var btnRect = button.getBoundingClientRect();
            var btnCenterX = btnRect.left + btnRect.width / 2;
            var btnCenterY = btnRect.top + btnRect.height / 2;

            var deltaX = e.clientX - btnCenterX;
            var deltaY = e.clientY - btnCenterY;
            var distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

            if (distance < DODGE_THRESHOLD) {
                // Move opposite direction from pointer
                var angle = Math.atan2(deltaY, deltaX);
                var moveX = -Math.cos(angle) * DODGE_DISTANCE;
                var moveY = -Math.sin(angle) * DODGE_DISTANCE;

                // Calculate new offset and clamp to viewport bounds
                var maxX = window.innerWidth - btnRect.width;
                var maxY = window.innerHeight - btnRect.height;
                var newAbsX = Math.max(0, Math.min(maxX, btnRect.left + moveX));
                var newAbsY = Math.max(0, Math.min(maxY, btnRect.top + moveY));

                offsetX = newAbsX - baseX;
                offsetY = newAbsY - baseY;

                // Use transform for GPU-accelerated smooth movement
                button.style.transform = 'translate(' + offsetX + 'px, ' + offsetY + 'px)';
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
