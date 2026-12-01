import { icons } from "./icons"
import treeImg from "./photography/DSC_4698 - Version Web.jpg";
import moonImg from "./photography/Lune_CP 211119 (6) - Version Web.jpg";
import snowImg from "./photography/winter_web.png";

export const homeHeroSlides = [
    { id: "moon", src: moonImg, title: "Full Moon" },
    { id: "tree", src: treeImg, title: "Tree & Leaves" },
    { id: "snow", src: snowImg, title: "Snow Path" },
];

// const homeIcon = <span class="material-symbols-outlined">home</span>;
// const codeProjectIcon = <span class="material-symbols-outlined">folder_code</span>;

export const navigationItems = [
    { id: "home", icon: icons.home , title: "Home" },
    { id: "projects", icon: icons.codeProject, title: "Projects" },
    { id: "photos", icon: icons.camera, title: "Photos" }
];
