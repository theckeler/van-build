// Part of ThemeToggle. Separate because a server layout cannot read a string exported from a client file.
export const THEME_KEY = "theme";

/** Inline head script. Sets data-theme before first paint. Auto leaves it off so CSS follows the device. */
export const themeScript = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
