
/* ========================================
   MAIN APPLICATION
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    console.log("Mama Chica's garden is ready 🌷");

    // Application state
    const appState = {
        currentChapter: "entrance",
        isUnlocked: false,
        musicEnabled: true
    };

    // Main application container
    const app = document.getElementById("app");

    // Check that the application container exists
    if (!app) {
        console.error("Application container not found.");
        return;
    }

    // Navigate between website chapters
    function navigateToChapter(chapterName) {

        console.log(`Navigating to: ${chapterName}`);

        appState.currentChapter = chapterName;

        // Chapter rendering will be implemented here
    }

    // Expose application functions to other modules
    window.MamaChicaApp = {
        state: appState,
        navigateToChapter
    };

});
