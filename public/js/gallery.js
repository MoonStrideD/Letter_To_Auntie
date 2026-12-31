
/* ========================================
   MEMORIES GALLERY
======================================== */

const Gallery = (() => {

    let galleryScreen;
    let memoryItems = [];

    // Initialise memories chapter
    function init() {

        console.log("Memories gallery initialised.");

        galleryScreen = document.getElementById("gallery-screen");

        if (!galleryScreen) {
            console.warn("Gallery screen is not available yet.");
            return;
        }

        memoryItems = galleryScreen.querySelectorAll(".memory-item");

        bindEvents();

    }

    // Register memory interactions
    function bindEvents() {

        memoryItems.forEach((item) => {

            item.addEventListener("click", () => {
                openMemory(item);
            });

        });

    }

    // Open an individual memory
    function openMemory(item) {

        const image = item.querySelector("img");
        const caption = item.querySelector(".memory-caption");

        if (!image) return;

        console.log("Opening a special memory.");

        // Memory viewing experience will be implemented here
        image.classList.toggle("memory-expanded");

        if (caption) {
            caption.classList.toggle("active");
        }

    }

    // Display memories chapter
    function show() {

        if (!galleryScreen) return;

        galleryScreen.classList.add("active");
        galleryScreen.classList.add("animate-fade-in");

        console.log("Showing special memories.");

    }

    // Continue to the final chapter
    function continueToFinale() {

        window.MamaChicaApp.navigateToChapter("finale");

    }

    return {
        init,
        show,
        openMemory,
        continueToFinale
    };

})();

document.addEventListener("DOMContentLoaded", Gallery.init);
