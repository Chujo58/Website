import { useIsDesktop, getMode, setMode } from "../theme";
import { useState } from "react";
import {
    NavigationRail,
    NavigationRailItem,
    NavigationBar,
    NavigationBarItem,
    IconButton,
} from "material/react";
import { navigationItems } from "../assets/data";
import { lightModeIcon, darkModeIcon } from "../assets/icons";

const desktopPos = { bottom: "24px", left: "20px" }; // centered in an 80px rail
const mobilePos = { top: "16px", right: "16px" };    // clear of the bottom bar

function ThemeModeButton({style}) {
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
            icon={darkModeIcon}
            selectedIcon={lightModeIcon}
            ariaLabel={dark ? "Switch to light mode" : "Switch to dark mode"}
            style={{
                position: "fixed",
                zIndex: 100,
                ...style,
            }}
        />
    );
}

function DesktopNavBar() {
    const [value, setValue] = useState("home");
    return (
        <NavigationRail
            value={value}
            onChange={(event) => setValue(event.detail.value)}
            expandedWidth={320}
        >
            {navigationItems.map((item) => (
                <NavigationRailItem
                    value={item.id}
                    icon={item.icon}
                    key={item.id}
                >
                    {item.title}
                </NavigationRailItem>
            ))}
        </NavigationRail>
    );
}

function MobileNavBar() {
    const [value, setValue] = useState("home");
    return (
        <NavigationBar
            value={value}
            onChange={(event) => setValue(event.detail.value)}
        >
            {navigationItems.map((item) => (
                <NavigationBarItem
                    value={item.id}
                    icon={item.icon}
                    key={item.id}
                >
                    {item.title}
                </NavigationBarItem>
            ))}
        </NavigationBar>
    );
}

export function Navigation() {
    const isDesktop = useIsDesktop();

    return (
        <div className="navbar">
            {isDesktop ? <DesktopNavBar /> : <MobileNavBar />}
            <ThemeModeButton style={isDesktop ? desktopPos : mobilePos}/>
        </div>
    );
}