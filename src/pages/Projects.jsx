import { C, Python } from "@thesvg/react";
import { Button, Card } from "material/react";
import screenshot from "../assets/images/screenie_git.png";
import "../styles/projects.css";

import { icons } from "../assets/icons";
import ZoomWrapper from "../components/ScaleWrapper";

export default function ProjectsPage() {
    return (
        <div className="project-page-header">
            <Card
                variant="elevated"
                headline="Coding Projects"
                subhead="From GitHub"
                style={{ margin: "0 0.5rem 0.5rem" }}
            >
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
            <Card variant="elevated" style={{ margin: "0 0.5rem 0.5rem" }}>
                <img src={screenshot} slot="media"></img>
                <Button
                    icon={icons.newTab.outlined}
                    variant="filled"
                    slot="actions"
                    onClick={() =>
                        window.open(
                            "https://github.com/Chujo58",
                            "_blank",
                            "noopener,noreferrer",
                        )
                    }
                >
                    Open on GitHub
                </Button>
            </Card>
        </div>
    );
}
