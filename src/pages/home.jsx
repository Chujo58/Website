import { useEffect, useRef, useState } from "react";
import { Carousel, CarouselItem } from "material/react";
import { applyImageTheme } from "../theme";

import treeImg from "../assets/photography/DSC_4698 - Version Web.jpg";
import moonImg from "../assets/photography/Lune_CP 211119 (6) - Version Web.jpg";
import snowImg from "../assets/photography/winter_web.png";

const slides = [
  { id: "moon", src: moonImg, title: "Full Moon" },
  { id: "tree", src: treeImg, title: "Tree & Leaves" },
  { id: "snow", src: snowImg, title: "Snow Path" },
];

// Tiny copy of the photo: a color seed doesn't need full resolution
async function smallImage(src, size = 128) {
  const img = new Image();
  img.src = src;
  await img.decode();

  const scale = size / Math.max(img.naturalWidth, img.naturalHeight);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.naturalWidth * scale);
  canvas.height = Math.round(img.naturalHeight * scale);
  canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);

  const small = new Image();
  small.src = canvas.toDataURL();
  await small.decode();
  return small;
}

function HeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const smallImgs = useRef({});

  const active = slides[Number(activeSlide)] ?? slides[0];

  // Prepare the small copies once, off the critical path
  useEffect(() => {
    slides.forEach(async (s) => {
      smallImgs.current[s.id] = await smallImage(s.src);
    });
  }, []);

  // Theme after the slide has settled
  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        const img = smallImgs.current[active.id] ?? (await smallImage(active.src));
        await applyImageTheme(img);
      } catch (err) {
        console.error("Theme failed:", err);
      }
    }, 500); // roughly the slide animation length; tune to taste

    return () => clearTimeout(timer); // cancelled if you swipe again quickly
  }, [active]);

  return (
    <div style={{ position: "relative", height: "500px" }}>
      <Carousel
        onChange={(e) => setActiveSlide(e.detail.value)}
        ariaLabel="Pictures taken on D70s"
        style={{ height: "100%" }}
        variant="hero"
      >
        {slides.map((slide) => (
          <CarouselItem key={slide.id} src={slide.src} alt={slide.title}>
            {slide.title}
          </CarouselItem>
        ))}
      </Carousel>
    </div>
  );
}

export default HeroCarousel;