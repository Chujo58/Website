import { useState, useEffect } from "react";
import { createScheme, applyScheme } from "material/theme";
import { sourceColorFromImage } from "material/theme/image";

// Dark mode flipper
const KEY = "theme-mode";
const root = document.documentElement;
const systemDark = matchMedia("(prefers-color-scheme: dark)");

let currentSeed = null;

function saved() {
    try {
        return localStorage.getItem(KEY); // "light" | "dark" | null
    } catch {
        return null;
    }
}

export function getMode() {
    return root.dataset.themeMode ?? (systemDark.matches ? "dark" : "light");
}

export function setMode(mode) {
    document.documentElement.dataset.themeMode = mode;
    try {
        localStorage.setItem("theme-mode", mode);
    } catch {}
    applyCurrentScheme();
}

// Call once at startup, before React renders
export function initThemeMode() {
    root.dataset.themeMode = saved() ?? (systemDark.matches ? "dark" : "light");

    // Follow the OS only while the user hasn't picked a mode themselves
    systemDark.addEventListener("change", () => {
        if (!saved())
            root.dataset.themeMode = systemDark.matches ? "dark" : "light";
    });
}

export async function applyImageTheme(image) {
    currentSeed = await sourceColorFromImage(image);
    applyCurrentScheme();
}

function applyCurrentScheme() {
    if (currentSeed == null) return;
    applyScheme(createScheme(currentSeed, {mode: getMode()}));
}

export function useIsDesktop(breakpoint = 1024) {
    const [isDesktop, setIsDesktop] = useState(
        () => window.innerWidth >= breakpoint,
    );

    useEffect(() => {
        const mediaQuery = window.matchMedia(`(min-width: ${breakpoint}px)`);

        // Update state whenever the viewport crosses the breakpoint
        const handleChange = (event) => setIsDesktop(event.matches);

        mediaQuery.addEventListener("change", handleChange);
        return () => mediaQuery.removeEventListener("change", handleChange);
    }, [breakpoint]);

    return isDesktop;
}
