
/* ========================================
   GRAND FINALE
======================================== */

const Finale = (() => {

    let finaleScreen;
    let finalMessage;

    // Final message for Mama Chica
    const message = `Para ti, Mama Chica... ❤️

Que a vida te volte a sorrir todos os dias.

Que nunca te faltem amor, esperança, saúde e motivos para sorrir.

Com muito amor,
A tua Fina. 🌷`;

    // Initialise finale chapter
    function init() {

        console.log("Finale module initialised.");

        finaleScreen = document.getElementById("finale-screen");
        finalMessage = document.getElementById("final-message");

        if (!finaleScreen || !finalMessage) {
            console.warn("Finale elements are not available yet.");
            return;
        }

    }

    // Display the finale
    function show() {

        if (!finaleScreen || !finalMessage) return;

        finaleScreen.classList.add("active");
        finalMessage.textContent = message;

        console.log("Presenting the final surprise.");

    }

    // Start the bouquet animation
    function presentBouquet() {

        if (!finaleScreen) return;

        finaleScreen.classList.add("bouquet-presented");

        console.log("Bouquet presentation started.");

    }

    // Restart the experience
    function restart() {

        window.MamaChicaApp.navigateToChapter("entrance");

        console.log("Restarting the garden experience.");

    }

    return {
        init,
        show,
        presentBouquet,
        restart
    };

})();

document.addEventListener("DOMContentLoaded", Finale.init);
