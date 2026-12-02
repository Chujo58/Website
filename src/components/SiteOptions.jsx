import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { IconButton, Switch } from "material/react";

import { icons } from "../assets/icons";
import { setMode, useThemeMode } from "../theme";
import { getLavaState, setLavaMode } from "./lavaMode";
import "./SiteOptions.css";

export default function ContextMenu() {
    const [visible, setVisible] = useState(false);
    const [pos, setPos] = useState({ x: 0, y: 0 });
    const darkMode = useThemeMode() === "dark";
    const [lavaEnabled, setLavaEnabled] = useState(getLavaState);
    const menuRef = useRef(null);

    const openMenu = useCallback((x, y) => {
        setPos({ x, y });
        setLavaEnabled(getLavaState());
        setVisible(true);
    }, []);

    useEffect(() => {
        function handleContextMenu(event) {
            event.preventDefault();
            openMenu(event.clientX, event.clientY);
        }

        function handlePointerDown(event) {
            if (!menuRef.current?.contains(event.target)) {
                setVisible(false);
            }
        }

        function handleKeyDown(event) {
            if (event.key === "Escape" && visible) {
                setVisible(false);
            }
        }

        function handleScroll() {
            setVisible(false);
        }

        window.addEventListener("contextmenu", handleContextMenu);
        window.addEventListener("pointerdown", handlePointerDown);
        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("scroll", handleScroll, true);
        window.addEventListener("resize", handleScroll);

        return () => {
            window.removeEventListener("contextmenu", handleContextMenu);
            window.removeEventListener("pointerdown", handlePointerDown);
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("scroll", handleScroll, true);
            window.removeEventListener("resize", handleScroll);
        };
    }, [openMenu, visible]);

    useLayoutEffect(() => {
        if (!visible || !menuRef.current) return;

        const { width, height } = menuRef.current.getBoundingClientRect();
        const x = Math.max(8, Math.min(pos.x, window.innerWidth - width - 8));
        const y = Math.max(8, Math.min(pos.y, window.innerHeight - height - 8));

        if (x !== pos.x || y !== pos.y) {
            setPos({ x, y });
        }
        menuRef.current.focus({ preventScroll: true });
    }, [visible, pos]);

    function doBack() {
        setVisible(false);
        window.history.back();
    }

    function doForward() {
        setVisible(false);
        window.history.forward();
    }

    function doReload() {
        setVisible(false);
        window.location.reload();
    }

    return (
        <>
            {visible && (
                <section
                    ref={menuRef}
                    className="site-options-menu"
                    role="dialog"
                    aria-label="Site options"
                    tabIndex={-1}
                    style={{ left: pos.x, top: pos.y }}
                >
                    <div
                        className="site-options-actions"
                        role="group"
                        aria-label="Page actions"
                    >
                        <IconButton
                            variant="tonal"
                            icon={icons.back.outlined}
                            ariaLabel="Back"
                            title="Back"
                            onClick={doBack}
                        />
                        <IconButton
                            variant="tonal"
                            icon={icons.forward.outlined}
                            ariaLabel="Forward"
                            title="Forward"
                            onClick={doForward}
                        />
                        <IconButton
                            variant="tonal"
                            icon={icons.reload.outlined}
                            ariaLabel="Reload"
                            title="Reload"
                            onClick={doReload}
                        />
                    </div>
                    <hr className="site-options-divider" />
                    <h2>Site options</h2>
                    <Switch
                        checked={darkMode}
                        onChange={(event) => {
                            const enabled = event.detail.checked;
                            setMode(enabled ? "dark" : "light");
                        }}
                        supportingText="Enable dark mode"
                    >
                        Dark mode
                    </Switch>
                    <Switch
                        checked={lavaEnabled}
                        onChange={(event) => {
                            const enabled = event.detail.checked;
                            setLavaEnabled(enabled);
                            setLavaMode(enabled);
                        }}
                        supportingText="Show the animated background"
                    >
                        Lava background
                    </Switch>
                </section>
            )}
        </>
    );
}

