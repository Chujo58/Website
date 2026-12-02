import { icons } from "./icons";
import catPortraitImg from "./photography/DSC_0198_Web.png";
import treeImg from "./photography/DSC_4698 - Version Web.jpg";
import moonImg from "./photography/Lune_CP 211119 (6) - Version Web.jpg";
import snowImg from "./photography/winter_web.png";

export const photosCarousel = [
    {
        id: "moon",
        src: moonImg,
        title: "Full Moon",
        description: "Moon picture taken with a 300mm lens at f/11 on D70s",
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
        description: "Sunset and snow taken on Samsung S8 phone",
    },
    {
        id: "portraitCat",
        src: catPortraitImg,
        title: "Yuli",
        description: "My cat posing, taken with 50mm lens at f/2 on Z5",
    },
];

export const homeHeroSlides = photosCarousel.slice(0,4);

export const navigationItems = [
    { id: "home", icon: icons.home, title: "Home" },
    { id: "projects", icon: icons.codeProject, title: "Projects" },
    { id: "photos", icon: icons.camera, title: "Photos" },
];

import HomePage from "../pages/Home.jsx";
import PhotosPage from "../pages/Photos.jsx";
import ProjectsPage from "../pages/Projects.jsx";

export const routes = [
    { path: "/", rootObject: <HomePage/>, navId: "home" },
    { path: "/projects", rootObject: <ProjectsPage/>, navId: "projects" },
    { path: "/photos", rootObject: <PhotosPage/>, navId: "photos" },
];

export const loaderTimeout = 1500;