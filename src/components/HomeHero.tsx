// import { useEffect, useRef } from "react";
// import { Link } from "react-router-dom";
// import { FiArrowUpRight, FiStar } from "react-icons/fi";
// import heroVideo from "../assets/hero.mp4";
// import type { CatalogCategory, CatalogItem } from "../services/coreCommerceApi";

// type StoreProduct = { category: CatalogCategory; item: CatalogItem };

// interface HomeHeroProps {
//   // Retained for compatibility with the existing <HomeHero roots={roots} featured={featured} />
//   // in HomePage.tsx. The hero intentionally displays a single video, not category slides.
//   roots?: CatalogCategory[];
//   featured?: StoreProduct[];
//   videoSrc?: string;
// }

// /**
//  * All the hero CSS and the benefit-strip CSS live inside HomeHero.tsx.
//  * No separate home-hero-video.css import is needed.
//  */
// const HOME_HERO_STYLES = String.raw`
// /* SINGLE FULL-WIDTH VIDEO HERO */
// .royal-home .royal-hero.royal-hero-with-video {
//   --home-hero-gutter: clamp(20px, 2.4vw, 48px);
//   position: relative;
//   isolation: isolate;
//   display: flex;
//   align-items: center;
//   width: 100%;
//   max-width: none !important;
//   height: auto !important;
//   aspect-ratio: 16 / 9;
//   min-height: 620px;
//   max-height: none !important;
//   margin: 0 !important;
//   padding: 0 !important;
//   overflow: hidden;
//   box-sizing: border-box;
//   background: #150c11;
// }

// /* Neutralize old hero effects from royal-home.css. */
// .royal-home .royal-hero-with-video::before,
// .royal-home .royal-hero-with-video::after {
//   content: none !important;
//   display: none !important;
// }
// .royal-home .royal-hero-with-video .royal-hero-photo,
// .royal-home .royal-hero-with-video .royal-hero-wash,
// .royal-home .royal-hero-with-video .royal-hero-arrow,
// .royal-home .royal-hero-with-video .royal-hero-dots,
// .royal-home .royal-hero-with-video .royal-hero-art {
//   display: none !important;
// }

// .royal-home .royal-hero-with-video .royal-hero-video {
//   position: absolute;
//   inset: 0;
//   z-index: 0;
//   display: block;
//   width: 100%;
//   height: 100%;
//   object-fit: cover !important;
//   object-position: center center;
//   pointer-events: none;
//   opacity: 1 !important;
//   background: #150c11;
//   filter: none !important;
//   -webkit-filter: none !important;
//   backdrop-filter: none !important;
//   -webkit-backdrop-filter: none !important;
//   transform: none !important;
//   mix-blend-mode: normal !important;
// }

// /* Full-width content, aligned with the updated site header. */
// .royal-home .royal-hero-with-video .royal-hero-content {
//   position: relative;
//   z-index: 2;
//   display: flex;
//   flex-direction: column;
//   justify-content: center;
//   align-items: flex-start;
//   width: 100% !important;
//   max-width: none !important;
//   min-width: 0;
//   height: 100%;
//   margin: 0 !important;
//   padding: 42px var(--home-hero-gutter) !important;
//   box-sizing: border-box;
//   text-align: left;
//   color: #fff;
//   background: transparent !important;
//   backdrop-filter: none !important;
//   filter: none !important;
//   text-shadow: 0 2px 10px rgba(0, 0, 0, .8);
// }
// .royal-home .royal-hero-with-video .royal-hero-eyebrow {
//   display: inline-flex;
//   align-items: center;
//   gap: 9px;
//   margin: 0 0 18px;
//   color: #ffe1a8;
// }
// .royal-home .royal-hero-with-video .royal-hero-eyebrow svg {
//   width: 14px;
//   height: 14px;
//   flex-shrink: 0;
// }
// .royal-home .royal-hero-with-video .royal-hero-content h1 {
//   max-width: min(700px, 55vw);
//   margin: 0;
//   color: #fff;
//   font-size: clamp(43px, 4.3vw, 76px);
//   line-height: 1.09;
//   letter-spacing: -.025em;
// }
// .royal-home .royal-hero-with-video .royal-hero-lede {
//   max-width: 550px;
//   margin: 22px 0 0;
//   color: #fff;
//   font-size: clamp(15px, 1.1vw, 18px);
//   line-height: 1.65;
// }
// .royal-home .royal-hero-with-video .royal-hero-actions {
//   display: flex;
//   flex-wrap: wrap;
//   align-items: center;
//   gap: 12px;
//   margin-top: 28px;
// }
// .royal-home .royal-hero-with-video .royal-btn {
//   display: inline-flex;
//   align-items: center;
//   justify-content: center;
//   gap: 8px;
//   min-height: 48px;
//   white-space: nowrap;
//   text-shadow: none;
// }
// .royal-home .royal-hero-with-video .royal-btn svg { width: 16px; height: 16px; }
// .royal-home .royal-hero-with-video .royal-btn-secondary {
//   color: #fff;
//   background: rgba(25, 12, 19, .48);
//   border-color: rgba(255, 255, 255, .8);
//   backdrop-filter: none !important;
// }
// .royal-home .royal-hero-with-video .royal-btn-secondary:hover {
//   background: rgba(25, 12, 19, .72);
// }

// /* Subtle decorative icons, without obscuring the original video. */
// .royal-home .royal-hero-with-video .royal-hero-decoration,
// .royal-home .royal-hero-with-video .royal-hero-mark {
//   z-index: 2;
//   pointer-events: none;
// }
// .royal-home .royal-hero-with-video .royal-hero-decoration svg {
//   width: 17px;
//   height: 17px;
//   color: #d6ad60;
//   opacity: .8;
// }
// .royal-home .royal-hero-with-video .royal-hero-mark {
//   bottom: 24px;
//   right: var(--home-hero-gutter);
// }
// .royal-home .royal-hero-with-video .royal-hero-mark strong {
//   display: flex;
//   align-items: center;
//   justify-content: center;
// }
// .royal-home .royal-hero-with-video .royal-hero-mark strong svg { width: 25px; height: 25px; }

// /* Homepage four-benefit strip (kept here so no external hero CSS is needed). */
// .royal-home .royal-promise-strip .royal-promises {
//   display: grid;
//   grid-template-columns: repeat(4, minmax(0, 1fr));
//   gap: 0;
//   width: 100%;
//   max-width: none !important;
//   margin: 0 !important;
//   padding: 18px clamp(16px, 2.4vw, 48px) !important;
//   box-sizing: border-box;
// }
// .royal-home .royal-promise-strip .royal-promise {
//   display: flex;
//   align-items: center;
//   gap: 12px;
//   min-width: 0;
//   padding: 6px clamp(12px, 1.5vw, 26px);
//   box-sizing: border-box;
// }
// .royal-home .royal-promise-strip .royal-promise:first-child { padding-left: 0; }
// .royal-home .royal-promise-strip .royal-promise:last-child { padding-right: 0; }
// .royal-home .royal-promise-strip .royal-promise > .royal-promise-icon {
//   display: inline-flex;
//   align-items: center;
//   justify-content: center;
//   width: 44px;
//   height: 44px;
//   min-width: 44px;
//   border-radius: 10px;
//   background: rgba(255, 190, 112, .12);
//   color: #ffd28c;
//   flex: 0 0 auto;
// }
// .royal-home .royal-promise-strip .royal-promise-icon svg { width: 21px; height: 21px; }
// .royal-home .royal-promise-strip .royal-promise p { min-width: 0; margin: 0; }
// .royal-home .royal-promise-strip .royal-promise strong,
// .royal-home .royal-promise-strip .royal-promise small { display: block; }
// .royal-home .royal-collection-visual svg,
// .royal-home .royal-featured-photo > svg { width: 34px; height: 34px; }

// /* A taller hero on narrow screens gives heading and buttons enough space. */
// @media (max-width: 1100px) {
//   .royal-home .royal-hero.royal-hero-with-video { min-height: 610px; }
//   .royal-home .royal-hero-with-video .royal-hero-content h1 { max-width: 580px; }
//   .royal-home .royal-promise-strip .royal-promises {
//     grid-template-columns: repeat(2, minmax(0, 1fr));
//     row-gap: 10px;
//   }
//   .royal-home .royal-promise-strip .royal-promise:nth-child(3) { padding-left: 0; }
// }
// @media (max-width: 768px) {
//   .royal-home .royal-hero.royal-hero-with-video {
//     aspect-ratio: auto;
//     min-height: 650px;
//   }
//   .royal-home .royal-hero-with-video .royal-hero-video { object-position: center; }
//   .royal-home .royal-hero-with-video .royal-hero-content {
//     min-height: 650px;
//     padding: 52px 24px 75px !important;
//   }
//   .royal-home .royal-hero-with-video .royal-hero-content h1 {
//     max-width: 590px;
//     font-size: clamp(39px, 7vw, 54px);
//   }
//   .royal-home .royal-hero-with-video .royal-hero-lede { font-size: 15px; }
//   .royal-home .royal-hero-with-video .royal-hero-mark { display: none !important; }
// }
// @media (max-width: 560px) {
//   .royal-home .royal-hero.royal-hero-with-video { min-height: 600px; }
//   .royal-home .royal-hero-with-video .royal-hero-content {
//     min-height: 600px;
//     padding: 36px 20px 55px !important;
//   }
//   .royal-home .royal-hero-with-video .royal-hero-content h1 {
//     max-width: 100%;
//     font-size: clamp(34px, 9vw, 48px);
//   }
//   .royal-home .royal-hero-with-video .royal-hero-eyebrow {
//     font-size: 11px;
//     margin-bottom: 14px;
//   }
//   .royal-home .royal-hero-with-video .royal-hero-actions { gap: 9px; margin-top: 22px; }
//   .royal-home .royal-hero-with-video .royal-btn {
//     min-height: 42px;
//     padding: 10px 12px;
//     font-size: 12px;
//   }
//   .royal-home .royal-promise-strip .royal-promises {
//     grid-template-columns: 1fr;
//     padding-block: 12px !important;
//   }
//   .royal-home .royal-promise-strip .royal-promise { padding: 8px 0; }
// }
// `;

// /** Single video hero: no carousel, no arrows, no dots, no changing category slides. */
// export function HomeHero({ videoSrc = heroVideo }: HomeHeroProps) {
//   const videoRef = useRef<HTMLVideoElement>(null);

//   useEffect(() => {
//     const video = videoRef.current;
//     if (!video) return;

//     const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
//     const updatePlayback = () => {
//       if (document.hidden || reducedMotion?.matches) {
//         video.pause();
//       } else {
//         void video.play().catch(() => {
//           // Browser policies may prevent autoplay; the first frame remains visible.
//         });
//       }
//     };

//     updatePlayback();
//     document.addEventListener("visibilitychange", updatePlayback);
//     reducedMotion?.addEventListener?.("change", updatePlayback);
//     return () => {
//       document.removeEventListener("visibilitychange", updatePlayback);
//       reducedMotion?.removeEventListener?.("change", updatePlayback);
//     };
//   }, [videoSrc]);

//   return (
//     <>
//       <style>{HOME_HERO_STYLES}</style>
//       <section className="royal-hero royal-hero-with-video" aria-label="Rudraamshika welcome video">
//         <video
//           ref={videoRef}
//           className="royal-hero-video"
//           src={videoSrc}
//           autoPlay
//           muted
//           loop
//           playsInline
//           preload="metadata"
//           aria-hidden="true"
//           tabIndex={-1}
//         />

//         <div className="royal-hero-decoration" aria-hidden="true">
//           <FiStar /><FiStar /><FiStar />
//         </div>

//         <div className="royal-hero-content">
//           <p className="royal-hero-eyebrow"><FiStar aria-hidden="true" /> WELCOME TO RUDRAAMSHIKA</p>
//           <h1>Discover Something Extraordinary</h1>
//           <p className="royal-hero-lede">
//             A thoughtfully curated shopping experience. Discover beautiful collections and find something truly special.
//           </p>
//           <div className="royal-hero-actions">
//             <Link className="royal-btn royal-btn-maroon" to="/store">
//               Shop Now <FiArrowUpRight aria-hidden="true" />
//             </Link>
//             <Link className="royal-btn royal-btn-secondary" to="/categories">
//               View Categories
//             </Link>
//           </div>
//         </div>

//         <div className="royal-hero-mark" aria-hidden="true">
//           <strong><FiStar /></strong><small>RUDRAAMSHIKA</small>
//         </div>
//       </section>
//     </>
//   );
// }

// export default HomeHero;





import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiChevronLeft,
  FiChevronRight,
  FiArrowUpRight,
} from "react-icons/fi";

import traditional from "../assets/hero-traditional.webp";
import skincare from "../assets/hero-skincare.webp";
import watches from "../assets/hero-watches.webp";
import western from "../assets/hero-western.webp";
import handbags from "../assets/hero-handbags.webp";
import mens from "../assets/hero-mens.webp";
import shoes from "../assets/hero-shoes.webp";

import type {
  CatalogCategory,
  CatalogItem,
} from "../services/coreCommerceApi";

type StoreProduct = {
  category: CatalogCategory;
  item: CatalogItem;
};

interface HomeHeroProps {
  roots?: CatalogCategory[];
  featured?: StoreProduct[];
  videoSrc?: string;
}

const heroSlides = [
  {
    image: traditional,
    title: "Traditional Elegance",
    subtitle: "Discover timeless ethnic fashion and beautiful traditional collections.",
    category: "traditional-wear",
  },
  {
    image: skincare,
    title: "Your Beauty Essentials",
    subtitle: "Explore skincare essentials for your everyday beauty routine.",
    category: "skincare",
  },
  {
    image: watches,
    title: "Time to Make a Statement",
    subtitle: "Discover stylish watches for every occasion.",
    category: "watches",
  },
  {
    image: western,
    title: "Style That Defines You",
    subtitle: "Explore modern fashion and elevate your everyday look.",
    category: "western-wear",
  },
  {
    image: handbags,
    title: "Carry Your Style",
    subtitle: "Find the perfect handbag to complement your personality.",
    category: "handbags",
  },
  {
    image: mens,
    title: "Redefine Your Style",
    subtitle: "Discover contemporary fashion for the modern man.",
    category: "mens-clothing",
  },
  {
    image: shoes,
    title: "Step Into Style",
    subtitle: "Find your perfect pair and make every step count.",
    category: "shoes",
  },
];

const HOME_HERO_STYLES = String.raw`
/* =====================================
   HOMEPAGE IMAGE CAROUSEL
===================================== */

.royal-hero.royal-hero-with-video {
  position: relative !important;
  display: block !important;

  width: 88% !important;
  max-width: 1200px !important;

  height: auto !important;
  min-height: 0 !important;
  max-height: none !important;

  aspect-ratio: 3.29 / 1 !important;

  margin: 40px auto !important;
  padding: 0 !important;

  overflow: hidden !important;
  isolation: isolate;
  box-sizing: border-box;
  background: #180d12;
}

.royal-home .royal-hero-with-video::before,
.royal-home .royal-hero-with-video::after {
  display: none !important;
  content: none !important;
}

/* Hide all old video and decorative elements */

.royal-home .royal-hero-with-video .royal-hero-video,
.royal-home .royal-hero-with-video .royal-hero-decoration,
.royal-home .royal-hero-with-video .royal-hero-mark {
  display: none !important;
}

/* Slide image */

// .royal-home .hero-carousel-image {
//   position: absolute;
//   inset: 0;
//   width: 100%;
//   height: 100%;
//   overflow: hidden;
// }
/* Slide image with right-to-left movement */

.hero-carousel-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.hero-carousel-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover !important;
  object-position: center;
  animation: heroSlideLeft 0.7s ease-in-out;
}

@keyframes heroSlideLeft {
  from {
    opacity: 0.5;
    transform: translateX(100%);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}
.royal-home .hero-carousel-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  animation: heroSlideLeft 0.7s ease-in-out;
}

@keyframes heroSlideLeft {
  from {
    opacity: 0.5;
    transform: translateX(100%);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}
@keyframes heroImageFade {
  from { opacity: .65; }
  to { opacity: 1; }
}

/* Text on left side */

.royal-home .hero-carousel-content {
  position: absolute;
  z-index: 2;
  top: 50%;
  left: clamp(30px, 5vw, 100px);
  transform: translateY(-50%);
  width: min(43%, 600px);
  color: #fff;
  text-align: left;
  text-shadow: 0 2px 12px rgba(0,0,0,.25);
}

.royal-home .hero-carousel-content h1 {
  margin: 0 0 16px;
  color: #fff;
  font-size: clamp(30px, 4vw, 62px);
  line-height: 1.12;
  font-weight: 700;
}

.royal-home .hero-carousel-content p {
  max-width: 470px;
  margin: 0;
  color: #fff;
  font-size: clamp(13px, 1.15vw, 18px);
  line-height: 1.6;
}

/* Shop now button */

.royal-home .hero-shop-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 25px;
  min-height: 46px;
  padding: 0 25px;
  border: 1px solid #fff;
  border-radius: 4px;
  background: #fff;
  color: #641b2e;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  text-shadow: none;
  transition: all .25s ease;
}

.royal-home .hero-shop-button:hover {
  background: #641b2e;
  border-color: #641b2e;
  color: #fff;
}

/* Navigation arrows */

.royal-home .hero-carousel-arrow {
  position: absolute;
  z-index: 5;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: rgba(255,255,255,.95);
  color: #333;
  font-size: 24px;
  cursor: pointer;
  box-shadow: 0 2px 12px rgba(0,0,0,.18);
  transition: all .25s ease;
}

.royal-home .hero-carousel-arrow:hover {
  background: #641b2e;
  color: #fff;
}

.royal-home .hero-carousel-prev {
  left: 20px;
}

.royal-home .hero-carousel-next {
  right: 20px;
}

/* Pagination */

.royal-home .hero-carousel-dots {
  position: absolute;
  z-index: 5;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 9px;
}

.royal-home .hero-carousel-dot {
  width: 10px;
  height: 10px;
  padding: 0;
  border: 0;
  border-radius: 20px;
  background: rgba(255,255,255,.7);
  cursor: pointer;
  transition: all .25s ease;
}

.royal-home .hero-carousel-dot.active {
  width: 28px;
  background: #8c2945;
}

/* Existing benefit strip */

.royal-home .royal-promise-strip .royal-promises {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0;
  width: 100%;
  max-width: none !important;
  margin: 0 !important;
  padding: 18px clamp(16px, 2.4vw, 48px) !important;
  box-sizing: border-box;
}

.royal-home .royal-promise-strip .royal-promise {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 6px clamp(12px, 1.5vw, 26px);
  box-sizing: border-box;
}

.royal-home .royal-promise-strip .royal-promise:first-child {
  padding-left: 0;
}

.royal-home .royal-promise-strip .royal-promise:last-child {
  padding-right: 0;
}

.royal-home .royal-promise-strip .royal-promise > .royal-promise-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  min-width: 44px;
  border-radius: 10px;
  background: rgba(255,190,112,.12);
  color: #ffd28c;
  flex: 0 0 auto;
}

.royal-home .royal-promise-strip .royal-promise-icon svg {
  width: 21px;
  height: 21px;
}

.royal-home .royal-promise-strip .royal-promise p {
  min-width: 0;
  margin: 0;
}

.royal-home .royal-promise-strip .royal-promise strong,
.royal-home .royal-promise-strip .royal-promise small {
  display: block;
}

.royal-home .royal-collection-visual svg,
.royal-home .royal-featured-photo > svg {
  width: 34px;
  height: 34px;
}

/* Tablet */

@media (max-width: 768px) {
  .royal-home .royal-hero.royal-hero-with-video {
    aspect-ratio: 16 / 8;
  }

  .royal-home .hero-carousel-content {
    left: 7%;
    width: 55%;
  }

  .royal-home .hero-carousel-content h1 {
    font-size: clamp(24px, 4.5vw, 38px);
  }

  .royal-home .hero-carousel-content p {
    font-size: 13px;
  }

  .royal-home .hero-carousel-arrow {
    width: 38px;
    height: 38px;
    font-size: 19px;
  }

  .royal-home .hero-carousel-prev {
    left: 10px;
  }

  .royal-home .hero-carousel-next {
    right: 10px;
  }

  .royal-home .royal-promise-strip .royal-promises {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 10px;
  }

  .royal-home .royal-promise-strip .royal-promise:nth-child(3) {
    padding-left: 0;
  }
}

/* Mobile */

@media (max-width: 560px) {
  .royal-home .royal-hero.royal-hero-with-video {
    aspect-ratio: 4 / 3;
  }

  .royal-home .hero-carousel-image img {
    object-position: 60% center;
  }

  .royal-home .hero-carousel-content {
    left: 9%;
    width: 65%;
  }

  .royal-home .hero-carousel-content h1 {
    font-size: clamp(21px, 6vw, 32px);
    margin-bottom: 8px;
  }

  .royal-home .hero-carousel-content p {
    font-size: 11px;
    line-height: 1.4;
  }

  .royal-home .hero-shop-button {
    min-height: 34px;
    margin-top: 13px;
    padding: 0 13px;
    font-size: 11px;
  }

  .royal-home .hero-carousel-arrow {
    width: 30px;
    height: 30px;
    font-size: 16px;
  }

  .royal-home .hero-carousel-prev {
    left: 5px;
  }

  .royal-home .hero-carousel-next {
    right: 5px;
  }

  .royal-home .hero-carousel-dots {
    bottom: 9px;
    gap: 6px;
  }

  .royal-home .hero-carousel-dot {
    width: 7px;
    height: 7px;
  }

  .royal-home .hero-carousel-dot.active {
    width: 19px;
  }

  .royal-home .royal-promise-strip .royal-promises {
    grid-template-columns: 1fr;
    padding-block: 12px !important;
  }

  .royal-home .royal-promise-strip .royal-promise {
    padding: 8px 0;
  }
}
  /* Hero carousel banner sizing */
.royal-hero-image {
  display: block;
  width: 100%;
  height: 100%;
  aspect-ratio: 3.29 / 1;
  object-fit: cover;
  border-radius: 5px;
}

/* Carousel container */
.royal-hero {
  width: 88%;
  max-width: 1200px;
  margin: 40px auto;
  overflow: hidden;
  position: relative;
}

/* Mobile responsive */
@media (max-width: 768px) {
  .royal-hero {
    width: 94%;
    margin: 20px auto;
  }

  .royal-hero-image {
    aspect-ratio: 2 / 1;
  }
}
  /* CATEGORY GRID - COMPACT TATA CLIQ STYLE */

.royal-home.royal-home-wide .royal-collection-grid {
  display: grid !important;
  grid-template-columns: repeat(6, minmax(0, 1fr)) !important;
  gap: 22px 12px !important;
  padding: 24px 16px !important;
  box-sizing: border-box;
  width: 100%;
}

.royal-home.royal-home-wide .royal-collection {
  display: flex !important;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  padding: 0 !important;
  min-width: 0;
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

.royal-home.royal-home-wide .royal-collection-visual {
  width: 76px !important;
  height: 76px !important;
  min-width: 76px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 !important;
  border-radius: 0 !important;
  background: #f5f5f5;
}

.royal-home.royal-home-wide .royal-collection-visual img {
  width: 100% !important;
  height: 100% !important;
  display: block;
  object-fit: cover !important;
}

.royal-home.royal-home-wide .royal-collection h3 {
  margin: 0;
  font-size: 11px;
  line-height: 1.3;
  text-align: center;
  font-weight: 600;
}

.royal-home.royal-home-wide .royal-collection small {
  display: none !important;
}

@media (max-width: 560px) {
  .royal-home.royal-home-wide .royal-collection-grid {
    grid-template-columns: repeat(6, minmax(0, 1fr)) !important;
    gap: 16px 6px !important;
    padding: 20px 8px !important;
  }

  .royal-home.royal-home-wide .royal-collection-visual {
    width: 44px !important;
    height: 44px !important;
    min-width: 44px;
  }

  .royal-home.royal-home-wide .royal-collection h3 {
    font-size: 9px;
  }
}
  .royal-home.royal-home-wide .royal-collection-visual {
  width: 130px !important;
  height: 130px !important;
  min-width: 130px;
  padding: 0 !important;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #c9a64b !important;
  border-radius: 0 !important;
  background: #fff;
  box-sizing: border-box;
}

.royal-home.royal-home-wide .royal-collection-visual img {
  width: 100% !important;
  height: 100% !important;
  object-fit: cover !important;
}

/* RUDRAMSHIKA - WARM BEIGE SERVICE STRIP */

.royal-home .royal-promise-strip {
  background: #F7F3EB !important;
  border-top: 1px solid #DDD5C8;
  border-bottom: 1px solid #DDD5C8;
}

.royal-home .royal-promise-strip .royal-promises {
  background: #F7F3EB !important;
}

.royal-home .royal-promise-strip .royal-promise {
  border-right: 1px solid #DDD5C8;
}

.royal-home .royal-promise-strip .royal-promise:last-child {
  border-right: none;
}

.royal-home .royal-promise-strip .royal-promise > .royal-promise-icon {
  background: #F0E5D3 !important;
  color: #B58A45 !important;
}

.royal-home .royal-promise-strip .royal-promise strong {
  color: #171717 !important;
}

.royal-home .royal-promise-strip .royal-promise small {
  color: #66615A !important;
}


/* ALIGN CAROUSEL WITH NAVBAR (left + right) */
html body .royal-hero.royal-hero-with-video {
  width: calc(100% - (2 * var(--page-gutter, 44px))) !important;
  max-width: none !important;
  margin-left: auto !important;
  margin-right: auto !important;
}
  /* ALIGN CATEGORY IMAGES WITH NAVBAR (left + right) */
html body .royal-home.royal-home-wide .royal-collection-grid {
  display: grid !important;
  grid-template-columns: repeat(6, 130px) !important;
  justify-content: space-between !important;
  justify-items: center !important;
  column-gap: 0 !important;
  padding-left: 0 !important;
  padding-right: 0 !important;
}

html body .royal-home.royal-home-wide .royal-collection {
  width: 130px !important;
}

@media (max-width: 1000px) {
  html body .royal-home.royal-home-wide .royal-collection-grid {
    grid-template-columns: repeat(4, 130px) !important;
  }
}

@media (max-width: 700px) {
  html body .royal-home.royal-home-wide .royal-collection-grid {
    grid-template-columns: repeat(3, 130px) !important;
  }
}

@media (max-width: 480px) {
  html body .royal-home.royal-home-wide .royal-collection-grid {
    grid-template-columns: repeat(2, 130px) !important;
  }
}
`;

export function HomeHero({
  roots: _roots,
  featured: _featured,
  videoSrc: _videoSrc,
}: HomeHeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

 
  // Automatically move to the next slide every 3 seconds.
  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentIndex((previous) =>
        (previous + 1) % heroSlides.length
      );
    }, 3000);

    return () => window.clearInterval(timer);
  }, []);


  const nextSlide = () => {
    setCurrentIndex((previous) =>
      (previous + 1) % heroSlides.length
    );
  };

  const previousSlide = () => {
    setCurrentIndex((previous) =>
      (previous - 1 + heroSlides.length) % heroSlides.length
    );
  };

  const currentSlide = heroSlides[currentIndex];

  return (
    <>
      <style>{HOME_HERO_STYLES}</style>

      <section
        className="royal-hero royal-hero-with-video"
        aria-label="Shopping collections carousel"
      >
        <div className="hero-carousel-image">
          <img
            key={currentSlide.image}
            src={currentSlide.image}
            alt={currentSlide.title}
          />
        </div>

        <div className="hero-carousel-content">
          <h1>{currentSlide.title}</h1>
          <p>{currentSlide.subtitle}</p>

          <Link
            to={`/categories/${currentSlide.category}`}
            className="hero-shop-button"
          >
            Shop Now <FiArrowUpRight aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          className="hero-carousel-arrow hero-carousel-prev"
          onClick={previousSlide}
          aria-label="Previous slide"
        >
          <FiChevronLeft />
        </button>

        <button
          type="button"
          className="hero-carousel-arrow hero-carousel-next"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <FiChevronRight />
        </button>

        <div className="hero-carousel-dots">
          {heroSlides.map((slide, index) => (
            <button
              key={slide.category}
              type="button"
              className={`hero-carousel-dot ${
                currentIndex === index ? "active" : ""
              }`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to ${slide.title}`}
              aria-current={currentIndex === index ? "true" : undefined}
            />
          ))}
        </div>
      </section>
    </>
  );
}

export default HomeHero;
