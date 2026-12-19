// Loaded before the shared collection data on both pages.
// Pass Chinese first and English second. The page language selects the value as each data file loads.
function localized(zh, en) {
    return document.documentElement.lang === 'en' ? en : zh;
}

document.getElementById('copyright-year').textContent = new Date().getFullYear();
