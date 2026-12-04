import "../styles/projects.css";

import { Python } from "@thesvg/react";
import { Card, ExtendedFab } from "material/react";
import { useLayoutEffect, useRef, useState } from "react";

import { icons } from "../assets/icons";
import screenshot from "../assets/images/screenie_git.png";

export default function ProjectsPage() {
    const githubFabRef = useRef(null);
    const [fabHovered, setFabHovered] = useState(false);
    const [fabFocused, setFabFocused] = useState(false);

    useLayoutEffect(() => {
        if (fabHovered || fabFocused) {
            githubFabRef.current?.expand();
        } else {
            githubFabRef.current?.collapse();
        }
    }, [fabHovered, fabFocused]);

    return (
        <div className="project-page-header">
            <Card variant="elevated" style={{ margin: "0 0.5rem" }}>
                <span slot="headline">Coding Projects</span>
                <span slot="subhead">From GitHub</span>
                This page features the coding projects I've contributed to.
                Projects are open-source codebases in a variety of languages.
                Some are simple Python{" "}
                <Python
                    variant="mono"
                    width={"1em"}
                    height={"1em"}
                    style={{ verticalAlign: "middle" }}
                />{" "}
                scripts I've made over the years, some are more pushed and
                published Python{" "}
                <Python
                    variant="mono"
                    width={"1em"}
                    height={"1em"}
                    style={{ verticalAlign: "middle" }}
                />{" "}
                packages. There is also quite the collection of websites and
                webapps, command lines interfaces and others. Feel free to
                explore or reach out for more explanations.
            </Card>
            <div className="project-image-panel">
                <img src={screenshot} alt="Screenshot of my GitHub projects" />
                <ExtendedFab
                    ref={githubFabRef}
                    className="project-github-fab"
                    icon={icons.newTab.outlined}
                    variant="primary"
                    ariaLabel="Open GitHub profile in a new tab"
                    onPointerEnter={() => setFabHovered(true)}
                    onPointerLeave={() => setFabHovered(false)}
                    onFocus={() => setFabFocused(true)}
                    onBlur={() => setFabFocused(false)}
                    onClick={() =>
                        window.open(
                            "https://github.com/Chujo58",
                            "_blank",
                            "noopener,noreferrer",
                        )
                    }
                >
                    Open on GitHub
                </ExtendedFab>
            </div>
        </div>
    );
}
