export const THEME_KEY = "jm-theme";

/** Runs inline in <head> before paint so the saved theme never flashes. Defaults to dark. */
export const themeInitScript = `(function(){try{if(localStorage.getItem('${THEME_KEY}')==='light')document.documentElement.classList.add('light')}catch(e){}})();`;
