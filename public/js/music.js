
/* ========================================
   BACKGROUND MUSIC
======================================== */

const Music = (() => {

    let audio;
    let musicEnabled = true;

    const MUSIC_PATH = "assets/audio/background-music.mp3";

    // Initialise background music
    function init() {

        console.log("Music module initialised.");

        audio = new Audio(MUSIC_PATH);

        audio.loop = true;
        audio.volume = 0;

        attemptAutoplay();

    }

    // Attempt to start music automatically
    async function attemptAutoplay() {

        if (!audio || !musicEnabled) return;

        try {

            await audio.play();

            fadeIn();

            console.log("Background music started.");

        } catch (error) {

            console.log("Autoplay requires user interaction.");

        }

    }

    // Start music after user interaction
    async function play() {

        if (!audio) return;

        try {

            await audio.play();

            musicEnabled = true;

            fadeIn();

        } catch (error) {

            console.error("Unable to play background music.", error);

        }

    }

    // Gradually increase volume
    function fadeIn() {

        if (!audio) return;

        audio.volume = 0;

        const targetVolume = 0.4;

        const interval = setInterval(() => {

            if (audio.volume < targetVolume) {

                audio.volume = Math.min(
                    audio.volume + 0.02,
                    targetVolume
                );

            } else {

                clearInterval(interval);

            }

        }, 100);

    }

    // Gradually decrease volume
    function fadeOut() {

        if (!audio) return;

        const interval = setInterval(() => {

            if (audio.volume > 0.02) {

                audio.volume = Math.max(
                    audio.volume - 0.02,
                    0
                );

            } else {

                audio.volume = 0;
                audio.pause();

                clearInterval(interval);

            }

        }, 100);

    }

    // Toggle music
    function toggle() {

        musicEnabled = !musicEnabled;

        if (musicEnabled) {
            play();
        } else {
            fadeOut();
        }

    }

    // Change volume
    function setVolume(volume) {

        if (!audio) return;

        audio.volume = Math.max(0, Math.min(1, volume));

    }

    return {
        init,
        play,
        toggle,
        fadeIn,
        fadeOut,
        setVolume
    };

})();

document.addEventListener("DOMContentLoaded", Music.init);
