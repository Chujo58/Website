import { Python } from "@thesvg/react";
import { Button, Card } from "material/react";

import { icons } from "../assets/icons";
import ZoomWrapper from "../components/ScaleWrapper";

export default function ProjectsPage() {
    return (
        <ZoomWrapper percentage={150}>
            <Card
                variant="elevated"
                headline="Coding Projects"
                subhead="From GitHub"
                style={{ marginBottom: "1rem" }}
            >
                This page features the coding projects I've contributed to.
                Projects are open-source codebases in a variety of languages.
                Some are simple Python <Python width={"1rem"} height={"1rem"} />{" "}
                scripts I've made over the years, some are more pushed and
                published Python <Python width={"1rem"} height={"1rem"} />{" "}
                packages. There is also quite the collection of websites and
                webapps, command lines interfaces and others. Feel free to
                explore or reach out for more explanations.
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
        </ZoomWrapper>
    );
}
