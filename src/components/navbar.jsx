import { useIsDesktop, getMode, setMode } from "../theme";
import { useState } from "react";
import {
    NavigationRail,
    NavigationRailItem,
    IconButton,
} from "material/react";
import { navigationItems } from "../assets/data";
import {
    icons
} from "../assets/icons";

function ThemeModeButton() {
    const [dark, setDark] = useState(() => getMode() === "dark");
    return (
        <IconButton
            variant="tonal"
            toggle
            selected={dark}
            onChange={(e) => {
                const isDark = e.detail.selected;
                setDark(isDark);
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
                className="mobile-navigation-rail navigation-bar"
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
    const [value, setValue] = useState("home");

    return (
        <div className="navbar">
            {isDesktop ? (
                <NavigationRailItems
                    value={value}
                    onChange={(event) => setValue(event.detail.value)}
                />
            ) : (
                <MobileNavBar
                    value={value}
                    onChange={(event) => setValue(event.detail.value)}
                />
            )}
            <ThemeModeButton />
        </div>
    );
}