/**
 * Photo Collage - Scrolling Banner Rows
 * - 3 rows of photos scrolling in alternating directions
 * - Center text gap between row 1 and rows 2-3
 * - Photos duplicated per row for seamless infinite scroll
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

    // Photos that need object-position: top (show face)
    const TOP_POSITION_PHOTOS = ['PHOTO-2026-02-06-17-15-32_1.jpg'];

    /**
     * Create a single photo card element
     */
    function createPhotoCard(filename) {
        var card = document.createElement('div');
        card.className = 'photo-card';

        var img = document.createElement('img');
        img.src = 'Documents/' + filename;
        img.alt = 'Memory photo';
        img.loading = 'eager';

        if (TOP_POSITION_PHOTOS.indexOf(filename) !== -1) {
            img.style.objectPosition = 'top';
        }

        card.appendChild(img);
        return card;
    }

    /**
     * Create a scrolling banner row
     */
    function createBannerRow(photos, direction) {
        var row = document.createElement('div');
        row.className = 'photo-row';

        var strip = document.createElement('div');
        strip.className = 'photo-strip scroll-' + direction;

        // Add photos twice for seamless infinite loop
        for (var copy = 0; copy < 2; copy++) {
            photos.forEach(function(filename) {
                strip.appendChild(createPhotoCard(filename));
            });
        }

        row.appendChild(strip);
        return row;
    }

    /**
     * Initialize photo collage with scrolling banner rows
     */
    function initializePhotoCollage() {
        var container = document.querySelector('.photo-collage');
        if (!container) return;

        // Guard: only initialize once
        if (container.children.length > 0) return;

        // Split 28 photos into 3 rows: 10, 9, 9
        var rows = [
            PHOTO_FILENAMES.slice(0, 10),
            PHOTO_FILENAMES.slice(10, 19),
            PHOTO_FILENAMES.slice(19, 28)
        ];

        // Directions: right, left, right
        var directions = ['right', 'left', 'right'];

        // Row 1 - scrolls right
        container.appendChild(createBannerRow(rows[0], directions[0]));

        // Center text area
        var textArea = document.createElement('div');
        textArea.className = 'center-text-area';
        var message = document.createElement('div');
        message.className = 'center-message';
        message.innerHTML = '<p>I LOVE YOUUUUUU :** :))</p>';
        textArea.appendChild(message);
        container.appendChild(textArea);

        // Row 2 - scrolls left
        container.appendChild(createBannerRow(rows[1], directions[1]));

        // Row 3 - scrolls right
        container.appendChild(createBannerRow(rows[2], directions[2]));
    }

    /**
     * Initialize collage system
     */
    function init() {
        var collageView = document.getElementById('view-collage');
        if (!collageView) return;

        // Watch for active class changes to trigger initialization
        var observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                    if (collageView.classList.contains('active')) {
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
