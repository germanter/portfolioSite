// theme.js
// Follows the browser/OS preference until the visitor picks a theme by hand.
// A manual choice is stored in a cookie and wins from then on.
(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    const saved = () => (document.cookie.match(/(?:^|;\s*)theme=(light|dark)/) || [])[1];
    let chosen = saved();

    const apply = () => {
        document.documentElement.dataset.theme = chosen || (system.matches ? "dark" : "light");
    };

    window.toggleTheme = () => {
        chosen = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        document.cookie = `theme=${chosen}; max-age=31536000; path=/; SameSite=Lax`;
        apply();
    };

    system.addEventListener("change", apply);
    apply();
})();
