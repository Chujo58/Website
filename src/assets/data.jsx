import { Github, MaterialDesign, Npm } from "@thesvg/react";

import { icons } from "./icons";
import dsc_0074 from "./photography/DSC_0074_web.jpg";
import catPortraitImg from "./photography/DSC_0198_Web.png";
import dsc_1423 from "./photography/DSC_1423_web.jpg";
import treeImg from "./photography/DSC_4698 - Version Web.jpg";
import moonImg from "./photography/Lune_CP 211119 (6) - Version Web.jpg";
import snowImg from "./photography/winter_web.png";

export const photosCarousel = [
    {
        id: "moon",
        src: moonImg,
        title: "Full Moon",
        description: "The Moon, shining bright",
    },
    {
        id: "tree",
        src: treeImg,
        title: "Tree & Leaves",
        description: "Low-angle shot of tree leaves",
    },
    {
        id: "snow",
        src: snowImg,
        title: "Snow Path",
        description: "Sunset and snow",
    },
    {
        id: "portraitCat",
        src: catPortraitImg,
        title: "Yuli",
        description: "My cat posing",
        yoff: "45%",
    },
    {
        id: "fallTrees",
        src: dsc_1423,
        title: "Colorful Leaves",
        description: "October colors on the Mont-Royal",
    },
    {
        id: "athenaTornolia",
        src: dsc_0074,
        title: "Athena",
        description: "Sculpture from the Torlonia exhibition",
        yoff: "25%",
    },
];

export const homeHeroSlides = photosCarousel; //.slice(0,5);

export const navigationItems = [
    { id: "home", icon: icons.home, title: "Home" },
    { id: "projects", icon: icons.codeProject, title: "Projects" },
    { id: "photos", icon: icons.camera, title: "Photos" },
];

import HomePage from "../pages/Home.jsx";
import PhotosPage from "../pages/Photos.jsx";
import ProjectsPage from "../pages/Projects.jsx";
import CreditsPage from "../pages/Credits.jsx";

export const routes = [
    { path: "/", rootObject: <HomePage />, navId: "home" },
    { path: "/projects", rootObject: <ProjectsPage />, navId: "projects" },
    { path: "/photos", rootObject: <PhotosPage />, navId: "photos" },
    { path: "/credits", rootObject: <CreditsPage />, navId: "credits" },
];

export const loaderTimeout = 1500;

// Footer stuff
export const footerLeftLinks = [
    { id: "credits", path: "/credits", name: "Credits" },
];
export const footerRightLinks = [
    {
        id: "m3",
        path: "https://m3.material.io",
        name: "Material Design 3",
        newTab: true,
        logo: <MaterialDesign />,
    },
    {
        id: "github",
        path: "https://github.com/Chujo58/chujo58.github.io",
        name: "GitHub",
        newTab: true,
        logo: <Github variant="mono" />,
    },
];

// Credits stuff
export const credits = [
    {
        title: "md3.io",
        link: "https://md3.io",
        logo: <Npm variant="mono" className="credit-logo-overlay" />,
        opacity: "100%",
        text: (
            <p>
                md3.io is an independent material design library. They are not
                affiliated with or endorsed by Google. Project development is
                thanks to{" "}
                <a
                    href="https://floor.io"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Floor IO
                </a>
                .
            </p>
        ),
        align: "left",
    },
    {
        title: "Material Design 3",
        link: "https://m3.material.io/",
        logo: <MaterialDesign variant="mono" className="credit-logo-overlay" />,
        opacity: "0%",
        text: (
            <p>
                Material Design 3 is Google’s open-source design system for
                building beautiful, usable products.
            </p>
        ),
        align: "right",
    },
];
