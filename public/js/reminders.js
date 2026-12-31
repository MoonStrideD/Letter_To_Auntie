
/* ========================================
   MAMA CHICA — LITTLE REMINDERS
======================================== */

const Reminders = (() => {

    let remindersScreen;
    let remindersContainer;
    let messagePopup;
    let messageDisplay;

    let currentMessageIndex = 0;

    const messages = [
        "És mais forte do que imaginas. ❤️",
        "Nunca te esqueças do quanto és amada.",
        "Mereces todos os dias bonitos do mundo.",
        "Um dia de cada vez, minha querida.",
        "Há sempre alguém a pensar em ti.",
        "O teu sorriso é muito especial.",
        "Descansa, cuida de ti e não percas a esperança.",
        "Ainda há muitos momentos bonitos à tua espera.",
        "Que hoje encontres um motivo para sorrir.",
        "Estou sempre a torcer por ti.",
        "És uma bênção na vida de quem te ama.",
        "Nunca estás sozinha. 🌷"
    ];

    // Initialise reminders chapter
    function init() {

        console.log("Reminders module initialised.");

        remindersScreen = document.getElementById("reminders-screen");
        remindersContainer = document.getElementById("reminders-container");

        if (!remindersScreen || !remindersContainer) {
            console.warn("Reminders elements are not available yet.");
            return;
        }

        createEnvelopes();
        createMessagePopup();

    }

    // Create reminder envelopes
    function createEnvelopes() {

        remindersContainer.innerHTML = "";

        messages.forEach((message, index) => {

            const envelope = document.createElement("button");

            envelope.type = "button";
            envelope.className = "reminder-envelope";
            envelope.textContent = "💌";

            envelope.setAttribute(
                "aria-label",
                `Abrir cartinha ${index + 1}`
            );

            envelope.addEventListener("click", () => {
                openEnvelope(index);
            });

            remindersContainer.appendChild(envelope);

        });

    }

    // Create the message popup
    function createMessagePopup() {

        messagePopup = document.createElement("div");

        messagePopup.className = "reminder-popup";
        messagePopup.hidden = true;

        messagePopup.innerHTML = `
            <div class="reminder-popup__content"
                 role="dialog"
                 aria-modal="true"
                 aria-labelledby="reminder-heading">

                <button
                    type="button"
                    class="reminder-popup__close"
                    aria-label="Fechar cartinha">
                    ×
                </button>

                <span aria-hidden="true">💌</span>

                <h3 id="reminder-heading">
                    Um carinho para ti
                </h3>

                <p class="reminder-popup__message"></p>

                <button
                    type="button"
                    class="reminder-popup__next">
                    Abrir mais uma cartinha ♡
                </button>

            </div>
        `;

        document.body.appendChild(messagePopup);

        messageDisplay = messagePopup.querySelector(
            ".reminder-popup__message"
        );

        const closeButton = messagePopup.querySelector(
            ".reminder-popup__close"
        );

        const nextButton = messagePopup.querySelector(
            ".reminder-popup__next"
        );

        closeButton.addEventListener("click", closePopup);

        nextButton.addEventListener("click", openNextMessage);

        messagePopup.addEventListener("click", (event) => {

            if (event.target === messagePopup) {
                closePopup();
            }

        });

    }

    // Open an envelope
    function openEnvelope(index) {

        currentMessageIndex = index;

        messageDisplay.textContent = messages[index];

        messagePopup.hidden = false;

        messagePopup.querySelector(
            ".reminder-popup__close"
        ).focus();

    }

    // Open another message
    function openNextMessage() {

        currentMessageIndex =
            (currentMessageIndex + 1) % messages.length;

        messageDisplay.textContent =
            messages[currentMessageIndex];

    }

    // Close the message popup
    function closePopup() {

        messagePopup.hidden = true;

    }

    // Display reminders chapter
    function show() {

        if (!remindersScreen) return;

        remindersScreen.classList.add("active");
        remindersScreen.classList.add("animate-fade-in");

    }

    // Continue to the finale
    function continueToFinale() {

        closePopup();

        window.MamaChicaApp.navigateToChapter("finale");

    }

    return {
        init,
        show,
        openEnvelope,
        closePopup,
        continueToFinale
    };

})();

document.addEventListener("DOMContentLoaded", Reminders.init);
