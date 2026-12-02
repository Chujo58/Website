import { useIsDesktop, useThemeMode, setMode } from "../theme";
import { useState } from "react";
import { NavigationRail, NavigationRailItem, IconButton } from "material/react";
import { useLocation, useNavigate } from "react-router";
import { navigationItems, routes } from "../assets/data";
import { icons } from "../assets/icons";
import "../styles/navbar.css";

function ThemeModeButton() {
    const dark = useThemeMode() === "dark";
    return (
        <IconButton
            variant="tonal"
            toggle
            selected={dark}
            onChange={(e) => {
                const isDark = e.detail.selected;
                setMode(isDark ? "dark" : "light");
            }}
            icon={icons.darkMode.outlined}
            selectedIcon={icons.lightMode.outlined}
            ariaLabel={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="theme-mode-button"
        />
    );
}

function NavigationRailItems({ value, onChange }) {
    return (
        <NavigationRail
            value={value}
            onChange={onChange}
            expandedWidth={320}
            ariaLabel="Primary navigation"
            noToggle
            className="navigation-bar"
        >
            {navigationItems.map((item) => (
                <NavigationRailItem
                    value={item.id}
                    icon={item.icon.outlined}
                    selectedIcon={item.icon.filled}
                    key={item.id}
                >
                    {item.title}
                </NavigationRailItem>
            ))}
        </NavigationRail>
    );
}

function MobileNavBar({ value, onChange }) {
    const [open, setOpen] = useState(false);

    return (
        <>
            <IconButton
                variant="tonal"
                icon={icons.menu.outlined}
                ariaLabel="Open navigation"
                aria-expanded={open}
                className="mobile-nav-toggle"
                onClick={() => setOpen(true)}
            />
            <NavigationRail
                className="mobile-navigation-rail"
                layout="modal"
                expanded={open}
                value={value}
                onChange={(event) => {
                    onChange(event);
                    setOpen(false);
                }}
                onCollapse={() => setOpen(false)}
                expandedWidth={320}
                noToggle
                header={
                    <div className="mobile-rail-header">
                        <IconButton
                            variant="tonal"
                            icon={icons.close.outlined}
                            ariaLabel="Close navigation"
                            className="mobile-rail-close"
                            onClick={() => setOpen(false)}
                        />
                    </div>
                }
                ariaLabel="Primary navigation"
            >
                {navigationItems.map((item) => (
                    <NavigationRailItem
                        value={item.id}
                        icon={item.icon.outlined}
                        selectedIcon={item.icon.filled}
                        key={item.id}
                    >
                        {item.title}
                    </NavigationRailItem>
                ))}
            </NavigationRail>
        </>
    );
}

export function Navigation() {
    const isDesktop = useIsDesktop();
    const location = useLocation();
    const navigate = useNavigate();
    const value =
        routes.find((route) => route.path === location.pathname)?.navId ?? "";

    function handleNavigationChange(event) {
        const route = routes.find((item) => item.navId === event.detail.value);
        if (route) navigate(route.path);
    }

    return (
        <div className="navbar">
            {isDesktop ? (
                <NavigationRailItems
                    value={value}
                    onChange={handleNavigationChange}
                />
            ) : (
                <MobileNavBar value={value} onChange={handleNavigationChange} />
            )}
            <ThemeModeButton />
        </div>
    );
}
