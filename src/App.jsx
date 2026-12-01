import { Routes, Route } from "react-router";
import { Navigation } from "./components/navbar.jsx";
import HeroCarousel from "./pages/home.jsx"

export function App() {
    return (
        <div className="app-layout">
            <Navigation />
            <main className="main-content">
                <Routes>
                    <Route path="/" element={<HeroCarousel />} />
                </Routes>
            </main>
        </div>
    );
}
