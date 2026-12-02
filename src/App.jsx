import { useEffect, useLayoutEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router";
import { Navigation } from "./components/Navigation.jsx";
import ContextMenu from "./components/SiteOptions.jsx";
import { routes } from "./assets/data.jsx";
import Loader from "./components/Loader";
import { loaderTimeout } from "./assets/data.jsx";

export function App() {
    const [loading, setLoading] = useState(true);
    const { pathname } = useLocation();

    // Initial page load: wait for assets (fonts, images) to finish
    useEffect(() => {
        const done = () => setTimeout(() => setLoading(false), loaderTimeout);
        if (document.readyState === "complete") {
            done();
        } else {
            window.addEventListener("load", done);
            return () => window.removeEventListener("load", done);
        }
    }, []);

    // Route changes: show the loader again, then hide it
    useLayoutEffect(() => {
        setLoading(true);
        const t = setTimeout(() => setLoading(false), loaderTimeout);
        return () => clearTimeout(t);
    }, [pathname]);

    return (
        <div className="app-layout">
            <Loader visible={loading} />
            <Navigation />
            <ContextMenu />
            <main className="main-content">
                <Routes>
                    {routes.map((route) => (
                        <Route path={route.path} element={route.rootObject} />
                    ))}
                </Routes>
            </main>
        </div>
    );
}
