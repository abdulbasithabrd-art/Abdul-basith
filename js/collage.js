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

        // Photos that need custom object-position (show face/top)
        const topPositionPhotos = ['PHOTO-2026-02-06-17-15-32_1.jpg'];

        // Fit all photos in viewport with no overlap
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        const gap = 4; // small gap between cards

        // Find best grid: try column counts, pick the one that fills viewport best
        let bestCols = 7;
        let bestRows = Math.ceil(PHOTO_FILENAMES.length / bestCols);
        for (let c = 5; c <= 10; c++) {
            const r = Math.ceil(PHOTO_FILENAMES.length / c);
            const cardW = (viewportWidth - gap * (c + 1)) / c;
            const cardH = (viewportHeight - gap * (r + 1)) / r;
            const bestCardW = (viewportWidth - gap * (bestCols + 1)) / bestCols;
            const bestCardH = (viewportHeight - gap * (bestRows + 1)) / bestRows;
            // Pick the layout where cards are largest while maintaining reasonable aspect ratio
            if (Math.min(cardW, cardH * 0.8) > Math.min(bestCardW, bestCardH * 0.8)) {
                bestCols = c;
                bestRows = r;
            }
        }

        const columns = bestCols;
        const rows = bestRows;

        // Card dimensions fill their cell (minus gaps)
        const cardWidth = (viewportWidth - gap * (columns + 1)) / columns;
        const cardHeight = (viewportHeight - gap * (rows + 1)) / rows;

        // Create photo cards in a tight grid filling the viewport
        PHOTO_FILENAMES.forEach((filename, index) => {
            const col = index % columns;
            const row = Math.floor(index / columns);

            // Position: gap + col * (cardWidth + gap)
            const finalX = gap + col * (cardWidth + gap);
            const finalY = gap + row * (cardHeight + gap);

            // Create photo card element
            const card = document.createElement('div');
            card.className = 'photo-card';

            // Position and size the card to fill its grid cell
            card.style.left = finalX + 'px';
            card.style.top = finalY + 'px';
            card.style.width = cardWidth + 'px';
            card.style.height = cardHeight + 'px';

            // Staggered entrance delay
            card.style.setProperty('--delay', index);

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
