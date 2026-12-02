const KEY = "theme-lava";
const root = document.documentElement;

function saved() {
    try {
        return localStorage.getItem(KEY);
    } catch {
        return null;
    }
}

export function getLavaState() {
    return root.dataset.themeLava !== "off";
}

export function setLavaMode(enabled) {
    const mode = enabled ? "on" : "off";
    root.dataset.themeLava = mode;
    try {
        localStorage.setItem(KEY, mode);
    } catch {
        // The visual setting still applies if storage is unavailable.
    }
}

export function initLavaMode() {
    root.dataset.themeLava = saved() === "off" ? "off" : "on";
}
