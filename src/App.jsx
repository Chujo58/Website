import { Routes, Route } from "react-router";
import { Navigation } from "./components/Navigation.jsx";
import ContextMenu from "./components/SiteOptions.jsx";
import { routes } from "./assets/data.jsx";

export function App() {
    return (
        <div className="app-layout">
            <Navigation />
            <ContextMenu />
            <main className="main-content">
                <Routes>
                    {routes.map((route) => (
                        <Route path={route.path} element={route.rootObject}/>
                    ))}
                </Routes>
            </main>
        </div>
    );
}
