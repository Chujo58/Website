import "material/styles/base";
import "material/styles/typography";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "./index.css";
import { initThemeMode } from "./theme";
import { startLavaShapes } from "./assets/lava-shapes.js";
import { App } from "./App.jsx";

initThemeMode();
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
