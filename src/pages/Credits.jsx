// Design: rows with icon in a big m3 shape that rotates with varying background opacities to make it look like sections
// one on the left one on the right alternating (should be picked randomly)

import "../styles/credits.css";

import { MaterialDesign } from "@thesvg/react";
import { useState } from "react";

import { SHAPES } from "../assets/shape-paths";
import { AutoFitSvg } from "../utils/svg";

const shapeValues = [
    SHAPES.Square,
    SHAPES.Slanted,
    SHAPES.Oval,
    SHAPES.Triangle,
    SHAPES.Diamond,
    SHAPES.ClamShell,
    SHAPES.Pentagon,
    SHAPES.Gem,
    SHAPES.Sunny,
    SHAPES.VerySunny,
    SHAPES.Cookie4Sided,
    SHAPES.Cookie6Sided,
    SHAPES.Cookie7Sided,
    SHAPES.Cookie9Sided,
    SHAPES.Cookie12Sided,
    SHAPES.Clover4Leaf,
    SHAPES.Clover8Leaf,
    SHAPES.SoftBurst,
    SHAPES.SoftBoom,
    SHAPES.Flower,
    SHAPES.PuffyDiamond,
    SHAPES.Bun,
];
// const shapeValues = Object.values(SHAPES);

function Credit({
    title,
    logo,
    link,
    children,
    align = "left",
    backgroundOpacity = "0%",
}) {
    const [shapePicked] = useState(
        () => shapeValues[Math.floor(Math.random() * shapeValues.length)],
    );

    return (
        <div
            className="credit-block"
            style={{ "--opacity": backgroundOpacity }}
        >
            {align === "left" && (
                <div className="credit-logo-block">
                    <AutoFitSvg
                        d={shapePicked}
                        className="credit-logo-bg m3-shape-spin credit-logo-base"
                    ></AutoFitSvg>
                    {logo}
                </div>
            )}
            <div className="credit-block-content">
                <h4 className="credit-block-title">
                    <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {title}
                        <svg
                            className=""
                            aria-hidden="true"
                            viewBox="0 -960 960 960"
                        >
                            <path d="M180-120q-24 0-42-18t-18-42v-600q0-24 18-42t42-18h279v60H180v600h600v-279h60v279q0 24-18 42t-42 18H180Zm202-219-42-43 398-398H519v-60h321v321h-60v-218L382-339Z" />
                        </svg>{" "}
                    </a>
                </h4>
                {children}
            </div>
            {align === "right" && (
                <div className="credit-logo-block">
                    <AutoFitSvg
                        d={shapePicked}
                        className="credit-logo-bg m3-shape-spin credit-logo-base"
                    ></AutoFitSvg>
                    {logo}
                </div>
            )}
        </div>
    );
}

// Credits required: md3.io & material design 3, DiM's kitte shell website, material icons, svg app
export default function CreditsPage() {
    return (
        <>
            <h1>Credits</h1>
            {/* <Credit
                title="test"
                logo={<Github className="credit-logo-overlay" />}
                link="https://github.com"
                backgroundOpacity='100%'
            >
                fjelakfjleakjflefakj
            </Credit> */}
            <Credit
                title="md3.io"
                link="https://md3.io/"
                logo={
                    <MaterialDesign
                        variant="mono"
                        className="credit-logo-overlay"
                    />
                }
                backgroundOpacity="100%"
            >
                <p>
                    md3.io is an independent material design library. They are
                    not affiliated with or endorsed by Google. Project
                    development is thanks to{" "}
                    <a
                        href="https://floor.io"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Floor IO
                    </a>
                    .
                </p>
            </Credit>
        </>
    );
}
