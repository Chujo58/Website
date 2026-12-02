import "material/styles/base";
import "material/styles/typography";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "./index.css";
import { initThemeMode } from "./theme";
import { initLavaMode } from "./components/lavaMode.js";
import { startLavaShapes } from "./assets/lava-shapes.js";
import { App } from "./App.jsx";

initThemeMode();
initLavaMode();
const lava = document.getElementById("lava");
const startLava = () => {
    try {
        startLavaShapes(lava);
    } catch (e) {
        console.warn("Background shapes unavailable:", e);
    }
};
"requestIdleCallback" in window
    ? requestIdleCallback(startLava, { timeout: 800 })
    : setTimeout(startLava, 200);

createRoot(document.getElementById("root")).render(
    <BrowserRouter>
        <App />
    </BrowserRouter>,
);
