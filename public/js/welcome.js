
/* ========================================
   WELCOME EXPERIENCE
======================================== */

const Welcome = (() => {

    let welcomeScreen;

    // Initialise welcome chapter
    function init() {

        console.log("Welcome experience initialised 🌸");

        welcomeScreen = document.getElementById("welcome-screen");

        if (!welcomeScreen) {
            console.warn("Welcome screen is not available yet.");
            return;
        }

    }

    // Display the welcome chapter
    function show() {

        if (!welcomeScreen) return;

        welcomeScreen.classList.add("active");

        // Start welcome animations
        welcomeScreen.classList.add("animate-fade-in");

        console.log("Welcome, Mama Chica! 💗");

    }

    // Continue to the flower garden
    function continueToGarden() {

        window.MamaChicaApp.navigateToChapter("garden");

    }

    return {
        init,
        show,
        continueToGarden
    };

})();

document.addEventListener("DOMContentLoaded", Welcome.init);
