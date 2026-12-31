
/* ========================================
   HEARTFELT LETTER 
======================================== */

const Letters = (() => {

    let letterScreen;
    let letterContent;

    // Personal letter for Mama Chica
    const letterMessage = `Minha querida Mama Chica, ❤️

Às vezes, as palavras não são suficientes para expressar o carinho que sentimos por alguém, mas hoje quero tentar dizer-te o quanto és especial para mim.

Quero que saibas que és muito importante na minha vida e que gosto muito, muito de ti.

Sei que nem todos os dias são fáceis, mas desejo, do fundo do meu coração, que cada novo dia te traga mais força, tranquilidade e esperança.

Nunca duvides do teu valor, da tua importância e do quanto és querida. Mesmo nos dias mais difíceis, lembra-te de que não estás sozinha.

Preparei este pequeno cantinho especialmente para ti, para que sempre que o visitares te lembres de uma coisa: és especial, és amada e mereces todo o carinho do mundo.

Gosto muito de ti, Mama Chica. Hoje, amanhã e sempre.

Com todo o meu amor,
A tua Fina. 🌷❤️`;

    // Initialise letter chapter
    function init() {

        console.log("Letter module initialised.");

        letterScreen = document.getElementById("letter-screen");
        letterContent = document.getElementById("letter-content");

        if (!letterScreen || !letterContent) {
            console.warn("Letter elements are not available yet.");
            return;
        }

    }

    // Display the letter chapter
    function show() {

        if (!letterScreen || !letterContent) return;

        letterScreen.classList.add("active");
        letterContent.textContent = letterMessage;

        console.log("Displaying Mama Chica's letter.");

    }

    // Continue to the memories chapter
    function continueToGallery() {

        window.MamaChicaApp.navigateToChapter("gallery");

    }

    return {
        init,
        show,
        continueToGallery
    };

})();

document.addEventListener("DOMContentLoaded", Letters.init);
