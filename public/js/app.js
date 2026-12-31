
/* ========================================
   MAIN APPLICATION
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    console.log("Application initialised.");

    // Application state
    const appState = {
        currentChapter: "entrance",
        isUnlocked: false,
        musicEnabled: true
    };

    const app = document.getElementById("app");

    if (!app) {
        console.error("Application container not found.");
        return;
    }

    // Hide all chapters
    function hideAllChapters() {

        const chapters = app.querySelectorAll(".chapter");

        chapters.forEach((chapter) => {
            chapter.classList.remove("active");
        });

    }

    // Navigate between chapters
    function navigateToChapter(chapterName) {

        console.log(`Navigating to chapter: ${chapterName}`);

        hideAllChapters();

        appState.currentChapter = chapterName;

        // Display the selected chapter
        switch (chapterName) {

            case "entrance":
                document
                    .getElementById("entrance-screen")
                    ?.classList.add("active");
                break;

            case "welcome":
                Welcome.show();
                break;

            case "garden":
                Garden.show();
                break;

            case "letter":
                Letters.show();
                break;

            case "gallery":
                Gallery.show();
                break;

            case "finale":
                Finale.show();
                break;

            default:
                console.error("Unknown chapter:", chapterName);

        }

    }

    // Expose application functions to other modules
    window.MamaChicaApp = {
        state: appState,
        navigateToChapter
    };

    // Start at the entrance chapter
    navigateToChapter("entrance");

});
