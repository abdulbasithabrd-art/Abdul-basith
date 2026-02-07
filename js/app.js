/**
 * Application initialization and global setup
 */

/**
 * Initialize the application when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    // Render initial view (landing page)
    renderView('/');

    // Audio autoplay workaround for browser policies
    // Most browsers block autoplay until user interaction
    // This sets up a one-time click listener to start audio
    const bgMusic = document.getElementById('bgMusic');

    if (bgMusic) {
        // One-time click listener on document
        const playAudioOnInteraction = () => {
            bgMusic.play().catch(error => {
                console.log('Audio autoplay prevented:', error);
            });

            // Remove listener after first interaction
            document.removeEventListener('click', playAudioOnInteraction);
        };

        document.addEventListener('click', playAudioOnInteraction);
    }

    // Log initialization complete
    console.log('BeMyValentine app initialized');
});
