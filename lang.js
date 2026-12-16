// lang.js
// Uses the browser's language until the visitor picks one by hand.
// A manual choice is stored in a cookie and wins from then on.
(() => {
    const saved = (document.cookie.match(/(?:^|;\s*)lang=(en|az)/) || [])[1];
    const browser = (navigator.language || "").toLowerCase().startsWith("az") ? "az" : "en";
    document.documentElement.lang = saved || browser;

    window.toggleLang = () => {
        const next = document.documentElement.lang === "az" ? "en" : "az";
        document.cookie = `lang=${next}; max-age=31536000; path=/; SameSite=Lax`;
        location.reload();
    };
})();
