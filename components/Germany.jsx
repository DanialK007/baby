"use client";
import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import FadeIn from "./FadeIn";

gsap.registerPlugin(ScrollTrigger);

const Germany = () => {
  useEffect(() => {
    gsap.utils.toArray(".parallax").forEach((section) => {
      gsap.to(section, {
        yPercent: -20,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });
  }, []);

  return (
    <div className="max-w-6xl mx-auto py-10 px-2 lg:px-10 text-center">
      <div className="text-3xl lg:text-5xl uppercase font-serif">Germany</div>
      <div className="text-xl lg:text-2xl font-dancing">Our Dream Country</div>
      <div className="grid md:grid-cols-2 lg:grid-cols-12 mt-10 gap-2 lg:gap-5">
        <FadeIn className="relative border- 4 overflow-hidden lg:col-span-7">
          <div className="absolute inset-0 z-10 bg-black/40 text-white opacity-0 hover:opacity-100 duration-500 flex items-center justify-center">
            <div className="text-2xl lg:text-4xl font-semibold">Aachen</div>
          </div>
          <img
            src="./img/Aachen2.jpeg"
            alt="Aachen"
            className="parallax scale-[1.2] w-full h-full translate-y-6 object-cover"
          />
        </FadeIn>
        <FadeIn className="relative border- 4 overflow-hidden lg:col-span-5">
          <div className="absolute inset-0 z-10 bg-black/40 text-white opacity-0 hover:opacity-100 duration-500 flex items-center justify-center">
            <div className="text-2xl lg:text-4xl font-semibold">Halle Saale</div>
          </div>
          <img
            src="./img/HalleSaale.jpeg"
            alt="Halle Saale"
            className="parallax scale-[1.2] w-full h-full translate-y-6 object-cover"
          />
        </FadeIn>
        <FadeIn className="relative border- 4 overflow-hidden lg:col-span-5">
          <div className="absolute inset-0 z-10 bg-black/40 text-white opacity-0 hover:opacity-100 duration-500 flex items-center justify-center">
            <div className="text-2xl lg:text-4xl font-semibold">
              Greifswald
            </div>
          </div>
          <img
            src="./img/Greifswald.png"
            alt="Greifswald"
            className="parallax scale-[1.2] w-full h-full translate-y-6 object-cover"
          />
        </FadeIn>
        <FadeIn className="relative border- 4 overflow-hidden lg:col-span-7">
          <div className="absolute inset-0 z-10 bg-black/40 text-white opacity-0 hover:opacity-100 duration-500 flex items-center justify-center">
            <div className="text-2xl lg:text-4xl font-semibold">Dresden</div>
          </div>
          <img
            src="./img/Dresden.jpeg"
            alt="Dresden"
            className="parallax scale-[1.2] w-full h-full translate-y-6 object-cover"
          />
        </FadeIn>
        <FadeIn className="relative border- 4 overflow-hidden lg:col-span-4">
          <div className="absolute inset-0 z-10 bg-black/40 text-white opacity-0 hover:opacity-100 duration-500 flex items-center justify-center">
            <div className="text-2xl lg:text-4xl font-semibold">
              Halle Saale
            </div>
          </div>
          <img
            src="./img/HalleSaale2.jpeg"
            alt="Halle Saale 2"
            className="parallax scale-[1.2] w-full h-full translate-y-6 object-cover"
          />
        </FadeIn>
        <FadeIn className="relative border- 4 overflow-hidden lg:col-span-4">
          <div className="absolute inset-0 z-10 bg-black/40 text-white opacity-0 hover:opacity-100 duration-500 flex items-center justify-center">
            <div className="text-2xl lg:text-4xl font-semibold">Jena</div>
          </div>
          <img
            src="./img/Jena.jpeg"
            alt="Jena"
            className="parallax scale-[1.2] w-full h-full translate-y-6 object-cover"
          />
        </FadeIn>
        <FadeIn className="relative border- 4 overflow-hidden lg:col-span-4">
          <div className="absolute inset-0 z-10 bg-black/40 text-white opacity-0 hover:opacity-100 duration-500 flex items-center justify-center">
            <div className="text-2xl lg:text-4xl font-semibold">Leipzig</div>
          </div>
          <img
            src="./img/Leipzig.jpeg"
            alt="Leipzig"
            className="parallax scale-[1.2] w-full h-full translate-y-6 object-cover"
          />
        </FadeIn>
      </div>
    </div>
  );
};

export default Germany;