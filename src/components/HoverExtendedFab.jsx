import "../styles/hoverExtendedFab.css";

import { ExtendedFab } from "material/react";
import { useLayoutEffect, useRef, useState } from "react";

export default function HoverExtendedFab({
    children,
    className,
    onClick,
    onPointerEnter,
    onPointerLeave,
    onFocus,
    onBlur,
    ...props
}) {
    const fabRef = useRef(null);
    const [fabHovered, setFabHovered] = useState(false);
    const [fabFocused, setFabFocused] = useState(false);

    useLayoutEffect(() => {
        if (fabHovered || fabFocused) {
            fabRef.current?.expand();
        } else {
            fabRef.current?.collapse();
        }
    }, [fabHovered, fabFocused]);

    return (
        <ExtendedFab
            {...props}
            ref={fabRef}
            className={["hover-extended-fab", className]
                .filter(Boolean)
                .join(" ")}
            onPointerEnter={(event) => {
                setFabHovered(true);
                onPointerEnter?.(event);
            }}
            onPointerLeave={(event) => {
                setFabHovered(false);
                onPointerLeave?.(event);
            }}
            onFocus={(event) => {
                setFabFocused(true);
                onFocus?.(event);
            }}
            onBlur={(event) => {
                setFabFocused(false);
                onBlur?.(event);
            }}
            onClick={onClick}
        >
            {children}
        </ExtendedFab>
    );
}