import "../styles/carousel.css";

import { Carousel, CarouselItem } from "material/react";
import { useEffect, useRef, useState } from "react";

import { homeHeroSlides } from "../assets/data";
import { applyImageTheme } from "../theme";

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

export function DynamicCarousel({slides}) {
    const [activeSlide, setActiveSlide] = useState(0);
    const smallImgs = useRef({});
    
    const active = slides[Number(activeSlide)] ?? slides[0];

    // Prepare the small copies once, off the critical path
    useEffect(() => {
    slides.forEach(async (s) => {
        smallImgs.current[s.id] = await smallImage(s.src);
    });
    }, [slides]);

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
    <div style={{ position: "relative", height: "700px" }}>
        <Carousel
        onChange={(e) => setActiveSlide(e.detail.value)}
        ariaLabel="Pictures taken on D70s"
        style={{ height: "100%" }}
        variant="hero-center"
        >
        {slides.map((slide) => (
            <CarouselItem key={slide.id} src={slide.src} aria-label={slide.title} title={slide.title} description={slide.description}/>
        ))}
        </Carousel>
    </div>
    );
}

export function HeroCarousel() {
  return (
    <DynamicCarousel slides={homeHeroSlides}/>
  )
}