/**
 * Photo Collage Interactions
 * - Scattered photo positioning with grid-jitter algorithm
 * - 28 photos with random tilt, float timing, and bobbing variation
 * - Center love message overlay
 * - MutationObserver lifecycle (init on view activation)
 */

(function() {
    'use strict';

    // All 28 photo filenames
    const PHOTO_FILENAMES = [
        'PHOTO-2026-02-06-17-15-32.jpg',
        'PHOTO-2026-02-06-17-15-32_1.jpg',
        'PHOTO-2026-02-06-17-15-32_2.jpg',
        'PHOTO-2026-02-06-17-15-32_3.jpg',
        'PHOTO-2026-02-06-17-15-32_4.jpg',
        'PHOTO-2026-02-06-17-15-32_5.jpg',
        'PHOTO-2026-02-06-17-15-32_6.jpg',
        'PHOTO-2026-02-06-17-15-32_7.jpg',
        'PHOTO-2026-02-06-17-15-32_8.jpg',
        'PHOTO-2026-02-06-17-15-32_9.jpg',
        'PHOTO-2026-02-06-17-19-30.jpg',
        'PHOTO-2026-02-06-17-19-30_1.jpg',
        'PHOTO-2026-02-06-17-19-30_10.jpg',
        'PHOTO-2026-02-06-17-19-30_11.jpg',
        'PHOTO-2026-02-06-17-19-30_12.jpg',
        'PHOTO-2026-02-06-17-19-30_13.jpg',
        'PHOTO-2026-02-06-17-19-30_14.jpg',
        'PHOTO-2026-02-06-17-19-30_15.jpg',
        'PHOTO-2026-02-06-17-19-30_16.jpg',
        'PHOTO-2026-02-06-17-19-30_17.jpg',
        'PHOTO-2026-02-06-17-19-30_2.jpg',
        'PHOTO-2026-02-06-17-19-30_3.jpg',
        'PHOTO-2026-02-06-17-19-30_4.jpg',
        'PHOTO-2026-02-06-17-19-30_5.jpg',
        'PHOTO-2026-02-06-17-19-30_6.jpg',
        'PHOTO-2026-02-06-17-19-30_7.jpg',
        'PHOTO-2026-02-06-17-19-30_8.jpg',
        'PHOTO-2026-02-06-17-19-30_9.jpg'
    ];

    /**
     * Clamp value between min and max
     */
    function clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    /**
     * Initialize photo collage with scattered positioning
     */
    function initializePhotoCollage() {
        const container = document.querySelector('.photo-collage');
        if (!container) return;

        // Guard: only initialize once
        if (container.children.length > 0) return;

        // Determine card dimensions based on viewport
        const isMobile = window.innerWidth <= 768;
        const cardWidth = isMobile ? 140 : 200;
        const cardHeight = isMobile ? 170 : 250;

        // Photos that need custom object-position (show face/top)
        const topPositionPhotos = ['PHOTO-2026-02-06-17-15-32_1.jpg'];

        // Calculate grid-based scatter layout (tight spacing for cluttered look)
        const viewportWidth = window.innerWidth;
        const columns = Math.floor(viewportWidth / (cardWidth * 0.95));
        const rows = Math.ceil(PHOTO_FILENAMES.length / columns);

        // Set container height to accommodate all photos
        const containerHeight = rows * (cardHeight * 0.95) + 100;
        container.style.minHeight = containerHeight + 'px';

        // Create photo cards with grid-jitter positioning
        PHOTO_FILENAMES.forEach((filename, index) => {
            // Grid position
            const col = index % columns;
            const row = Math.floor(index / columns);

            // Base position from grid (tight spacing for cluttered overlap)
            const baseX = col * (viewportWidth / columns) + (cardWidth * 0.1);
            const baseY = row * (cardHeight * 0.95) + (cardHeight * 0.15);

            // Add random jitter for organic scatter
            const jitterX = (Math.random() - 0.5) * cardWidth * 0.8;
            const jitterY = (Math.random() - 0.5) * cardHeight * 0.7;

            // Final clamped position
            const finalX = clamp(baseX + jitterX, 10, viewportWidth - cardWidth - 10);
            const finalY = clamp(baseY + jitterY, 10, containerHeight - cardHeight - 10);

            // Create photo card element
            const card = document.createElement('div');
            card.className = 'photo-card';

            // Position the card
            card.style.left = finalX + 'px';
            card.style.top = finalY + 'px';

            // Set animation variation via CSS custom properties
            card.style.setProperty('--delay', index);
            card.style.setProperty('--float-duration', (2.5 + Math.random()) + 's');
            card.style.setProperty('--base-r', (Math.random() * 10 - 5) + 'deg');
            card.style.setProperty('--float-y', -(10 + Math.random() * 10) + 'px');
            card.style.setProperty('--float-r', (Math.random() * 4 - 2) + 'deg');

            // Create image element
            const img = document.createElement('img');
            img.src = 'Documents/' + filename;
            img.alt = 'Memory photo';
            img.loading = 'eager';

            // Custom object-position for specific photos (show face)
            if (topPositionPhotos.includes(filename)) {
                img.style.objectPosition = 'top';
            }

            card.appendChild(img);
            container.appendChild(card);
        });

        // Create center message overlay
        const centerMessage = document.createElement('div');
        centerMessage.className = 'center-message';
        centerMessage.innerHTML = '<p>I LOVE YOUUUUUU :** :))</p>';
        container.appendChild(centerMessage);
    }

    /**
     * Initialize collage system
     */
    function init() {
        const collageView = document.getElementById('view-collage');
        if (!collageView) return;

        // Watch for active class changes to trigger initialization
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                    if (collageView.classList.contains('active')) {
                        // View activated - initialize collage (runs once due to guard)
                        initializePhotoCollage();
                    }
                }
            });
        });

        observer.observe(collageView, {
            attributes: true,
            attributeFilter: ['class']
        });

        // Initialize immediately if view is already active
        if (collageView.classList.contains('active')) {
            initializePhotoCollage();
        }
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
