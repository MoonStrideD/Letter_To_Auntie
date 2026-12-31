
/* ========================================
   FLOWER GARDEN
======================================== */

const Garden = (() => {

    let gardenScreen;
    let flowers = [];

    // Messages revealed by interacting with flowers
    const flowerMessages = [
        "És muito especial, Mama Chica. 🌷",
        "Que nunca te faltem motivos para sorrir. 💗",
        "Mereces todo o amor e carinho do mundo. 🌸",
        "Que cada novo dia te traga esperança. 🌼",
        "Nunca te esqueças de quanto és amada. ❤️",
        "Um pequeno abraço em forma de flor. 🌺"
    ];

    // Initialise the garden
    function init() {

        console.log("Flower garden initialised 🌻");

        gardenScreen = document.getElementById("garden-screen");

        if (!gardenScreen) {
            console.warn("Garden screen is not available yet.");
            return;
        }

        flowers = gardenScreen.querySelectorAll(".flower--interactive");

        bindFlowerEvents();

    }

    // Register flower interactions
    function bindFlowerEvents() {

        flowers.forEach((flower, index) => {

            flower.addEventListener("click", () => {
                revealFlowerMessage(index);
            });

            flower.addEventListener("keydown", (event) => {

                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    revealFlowerMessage(index);
                }

            });

        });

    }

    // Reveal a message when a flower is touched
    function revealFlowerMessage(index) {

        const message = flowerMessages[index % flowerMessages.length];

        console.log(message);

        const messageDisplay = document.getElementById("flower-message");

        if (messageDisplay) {
            messageDisplay.textContent = message;
            messageDisplay.hidden = false;
        }

    }

    // Display the garden chapter
    function show() {

        if (!gardenScreen) return;

        gardenScreen.classList.add("active");
        gardenScreen.classList.add("animate-fade-in");

        console.log("Welcome to your garden, Mama Chica! 🌷");

    }

    // Continue to the letter chapter
    function continueToLetter() {

        window.MamaChicaApp.navigateToChapter("letter");

    }

    return {
        init,
        show,
        revealFlowerMessage,
        continueToLetter
    };

})();

document.addEventListener("DOMContentLoaded", Garden.init);
