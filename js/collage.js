/**
 * Photo Collage - Scrolling Banner Rows
 * - 3 rows of photos scrolling in alternating directions
 * - Center text gap between row 1 and rows 2-3
 * - Photos duplicated per row for seamless infinite scroll
 * - MutationObserver lifecycle (init on view activation)
 */

(function() {
    'use strict';

    // All 27 photo filenames from Pictures folder
    const PHOTO_FILENAMES = [
        '007d628a-ccb7-4656-a1cf-ba052fb490dd.JPG',
        '0968d463-4fbf-4427-a8e3-6d481a345db2.JPG',
        '1c626cba-d085-4a5b-bd12-d544c8f4c73c.JPG',
        '2d587bb9-7a38-4ab0-b67f-a7744f1160b0.JPG',
        '26484cfe-e49e-49be-865c-69a4b011aaaa.JPG',
        '3d5508e8-caa8-4470-8d52-f366b62cdafe.JPG',
        '586e6d3e-7748-4857-b6fb-3d00edf1d7da.JPG',
        '59413eae-1900-483c-9012-b0413cdb4a7b.JPG',
        '5fa1a207-7aba-441a-88a8-2b5d7ce1806a.JPG',
        '7b18315a-76ee-43f5-8c6d-01fa2c238753.JPG',
        '7d81b2e9-4ff9-4ae5-a662-278e4b57392f.JPG',
        '7f00610f-c76a-4f15-8211-caa4099095fa.JPG',
        '8510821a-bc8d-4250-94c1-75b84eae8ee5.JPG',
        '8974606c-34c4-44f4-9259-7d38289f157c.JPG',
        '8efe2349-a57e-40e1-962f-52305878d3e0.JPG',
        '95c8c3e3-538b-4e44-bffd-c70f5df8ff0e.JPG',
        '9f5db95e-c110-4edf-b5f1-2977ef104273.JPG',
        'a445ab0a-9cfc-4b5f-aeb1-032d67a2cce1.JPG',
        'a887a517-0255-4a74-9a7c-90d5f96558c4.JPG',
        'b63552c2-c272-4a8e-8f56-e6e991a0cd7c.JPG',
        'c73fab3f-32a0-48d4-b4d0-c59002d3258b.JPG',
        'ca12fcde-80b5-41cc-874f-5b3624f2a969.JPG',
        'd79083b9-ce8a-47e6-90e8-363ee0ae044b.JPG',
        'eb910910-0759-496b-92dd-e1ae5c5cb172.JPG',
        'f674b51c-3e67-42bc-b09b-afa9a7a02639.JPG',
        'f6ccc3e7-7b9b-441c-8c8f-d549ea44fdec.JPG',
        'ffa1707d-5ffa-4fb0-b298-d7b945b9c14f.JPG'
    ];

    /**
     * Create a single photo card element
     */
    function createPhotoCard(filename) {
        var card = document.createElement('div');
        card.className = 'photo-card';

        var img = document.createElement('img');
        img.src = 'Pictures/' + filename;
        img.alt = 'Memory photo';
        img.loading = 'eager';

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

        // Split 27 photos into 3 rows: 9, 9, 9
        var rows = [
            PHOTO_FILENAMES.slice(0, 9),
            PHOTO_FILENAMES.slice(9, 18),
            PHOTO_FILENAMES.slice(18, 27)
        ];

        // Directions: right, left, right
        var directions = ['right', 'left', 'right'];

        // All 3 banner rows
        container.appendChild(createBannerRow(rows[0], directions[0]));
        container.appendChild(createBannerRow(rows[1], directions[1]));
        container.appendChild(createBannerRow(rows[2], directions[2]));

        // Center message overlay (floats on top of photos)
        var message = document.createElement('div');
        message.className = 'center-message';
        message.innerHTML = '<p>I LOVE YOUUUUUU :** :))</p>';
        container.appendChild(message);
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
