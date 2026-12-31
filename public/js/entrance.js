
/* ========================================
   ENTRANCE EXPERIENCE
======================================== */

const Entrance = (() => {

    // Entrance elements
    let entranceScreen;
    let passwordForm;
    let passwordInput;
    let errorMessage;

    // Initialise entrance experience
    function init() {

        console.log("Entrance experience initialised 💌");

        entranceScreen = document.getElementById("entrance-screen");
        passwordForm = document.getElementById("password-form");
        passwordInput = document.getElementById("password-input");
        errorMessage = document.getElementById("password-error");

        // Stop if the entrance elements are not available yet
        if (!entranceScreen || !passwordForm) {
            console.warn("Entrance elements are not available yet.");
            return;
        }

        bindEvents();
    }

    // Register event listeners
    function bindEvents() {

        passwordForm.addEventListener("submit", handlePasswordSubmit);

    }

    // Handle password submission
    async function handlePasswordSubmit(event) {

        event.preventDefault();

        const password = passwordInput.value.trim();

        if (!password) {
            showError("Por favor, introduz a palavra-passe.");
            return;
        }

        try {

            const response = await fetch("/api/unlock", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ password })
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Palavra-passe incorrecta.");
            }

            // Successful authentication
            hideError();

            window.MamaChicaApp.state.isUnlocked = true;

            openInvitation();

        } catch (error) {

            showError(error.message || "Ocorreu um erro. Tenta novamente.");

        }

    }

    // Display password error
    function showError(message) {

        if (!errorMessage) return;

        errorMessage.textContent = message;
        errorMessage.hidden = false;

    }

    // Hide password error
    function hideError() {

        if (!errorMessage) return;

        errorMessage.textContent = "";
        errorMessage.hidden = true;

    }

    // Open the invitation
    function openInvitation() {

        console.log("Invitation accepted! 💗");

        // Envelope animation and chapter transition will be added here
        window.MamaChicaApp.navigateToChapter("welcome");

    }

    return {
        init
    };

})();

// Initialise when the document is ready
document.addEventListener("DOMContentLoaded", Entrance.init);
