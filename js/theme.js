export function applyTheme(theme) {
    const isDark = (theme === "dark");

    document.documentElement.classList.toggle("dark-mode", isDark);

    localStorage.setItem("studyHubTheme", isDark ? "dark" : "light");

    const themeToggle = document.querySelector("#theme-toggle input");

    if (themeToggle) {
        themeToggle.checked = isDark;
    };

    updateThemeIcons(isDark ? "dark" : "light");
}

export function updateThemeIcons(theme) {
    document.querySelectorAll("[data-light][data-dark]").forEach(img => {
        img.src = (theme === "dark") ? img.dataset.dark : img.dataset.light;
    });
}

export function initializeTheme() {
    const savedTheme = localStorage.getItem("studyHubTheme") || "light";

    const themeToggle = document.querySelector("#theme-toggle input");

    if (themeToggle) {
        themeToggle.addEventListener("change", function () {
            applyTheme(this.checked ? "dark" : "light");
        });
    }

    applyTheme(savedTheme);
}
