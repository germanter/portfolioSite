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

    // x, y: where the new theme ripples out from
    window.toggleTheme = (x = 0, y = 0) => {
        chosen = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        document.cookie = `theme=${chosen}; max-age=31536000; path=/; SameSite=Lax`;
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!document.startViewTransition || calm) return apply();
        document.documentElement.style.setProperty("--x", `${x}px`);
        document.documentElement.style.setProperty("--y", `${y}px`);
        document.startViewTransition(apply);
    };

    system.addEventListener("change", apply);
    apply();
})();
