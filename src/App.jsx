import { Routes, Route } from "react-router";
import { Navigation } from "./components/Navigation.jsx";
import HomePage from "./pages/home.jsx"
import ContextMenu from "./components/SiteOptions.jsx";

export function App() {
    return (
        <div className="app-layout">
            <Navigation />
            <ContextMenu />
            <main className="main-content">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                </Routes>
            </main>
        </div>
    );
}
