export function openModal(content) {
    const modalOverlay = document.getElementById("modal-overlay");
    const modalContent = document.getElementById("modal-content");

    modalContent.innerHTML = content;
    modalOverlay.classList.remove("hidden");

    document.body.classList.add("modal-open");
}

export function closeModal() {
    const modalOverlay = document.getElementById("modal-overlay");

    modalOverlay.classList.add("hidden");
    document.body.classList.remove("modal-open");
}

document.addEventListener("DOMContentLoaded", function() {

    const modalCloseButton = document.querySelector(".modal-close");
    const modalOverlay = document.getElementById("modal-overlay");

    if (!modalCloseButton || !modalOverlay) {
        console.error("Modal HTML elements could not be found.");
        return;
    }

    modalCloseButton.addEventListener("click", closeModal);

    // Close when clicking the backdrop
    modalOverlay.addEventListener("click", function(event) {
        if (event.target === modalOverlay) {
            closeModal();
        }
    });

    // Close when pressing Escape
    document.addEventListener("keydown", function(event) {
        if (
            event.key === "Escape" &&
            !modalOverlay.classList.contains("hidden")
        ) {
            closeModal();
        }
    });

});
