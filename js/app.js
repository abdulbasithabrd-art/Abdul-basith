/**
 * Application initialization and global setup
 */

/**
 * Fade in audio volume smoothly over duration
 * @param {HTMLAudioElement} audioElement - The audio element
 * @param {number} duration - Fade duration in milliseconds (default 2000)
 * @param {number} maxVolume - Target volume 0.0-1.0 (default 0.5)
 */
function fadeInAudio(audioElement, duration, maxVolume) {
    duration = duration || 2000;
    maxVolume = maxVolume || 0.5;

    audioElement.volume = 0;
    audioElement.play().catch(function(error) {
        console.log('Audio playback prevented:', error);
    });

    var steps = 40;
    var stepDuration = duration / steps;
    var volumeIncrement = maxVolume / steps;
    var currentStep = 0;

    var interval = setInterval(function() {
        currentStep++;
        audioElement.volume = Math.min(maxVolume, currentStep * volumeIncrement);

        if (currentStep >= steps) {
            clearInterval(interval);
        }
    }, stepDuration);
}

/**
 * Initialize background music with user-interaction trigger
 * Music starts on first click (Yes button or any click) and plays continuously
 * across all SPA view transitions thanks to single-page architecture.
 */
function initBackgroundMusic() {
    var bgMusic = document.getElementById('bgMusic');
    if (!bgMusic) {
        console.warn('Background music element not found');
        return;
    }

    var audioStarted = false;

    var playAudioOnInteraction = function() {
        if (audioStarted) return;
        audioStarted = true;

        // Fade in over 2 seconds to max volume 0.5 (soft, not overwhelming)
        fadeInAudio(bgMusic, 2000, 0.5);

        // Remove all interaction listeners after first trigger
        document.removeEventListener('click', playAudioOnInteraction);
        document.removeEventListener('keydown', playAudioOnInteraction);
        document.removeEventListener('touchstart', playAudioOnInteraction);
    };

    // Listen for any user interaction to start audio
    document.addEventListener('click', playAudioOnInteraction);
    document.addEventListener('keydown', playAudioOnInteraction);
    document.addEventListener('touchstart', playAudioOnInteraction);

    // Log audio load errors
    bgMusic.addEventListener('error', function() {
        console.error('Audio failed to load. Check that assets/audio/romantic-music.mp3 exists.');
    });
}

/**
 * Initialize the application when DOM is ready
 */
document.addEventListener('DOMContentLoaded', function() {
    // Initialize background music (waits for user interaction)
    initBackgroundMusic();

    // Render initial view (landing page)
    renderView('/');

    // Log initialization complete
    console.log('BeMyValentine app initialized');
});
