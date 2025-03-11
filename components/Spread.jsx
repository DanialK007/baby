"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Spread = () => {
  const boxRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Animate the box with rotation
    gsap.to(boxRef.current, {
      gap: 100,
      duration: 3,
      scrollTrigger: {
        trigger: boxRef.current,
        start: "top 20%",
        end: "bottom top",
        scrub: true,
        // markers: true,
      },
    });
  }, []);

  return (
    <div ref={boxRef} className="flex gap-12 pb-10 relative z-10">
      <div className="spreadAppear1 flex items-center justify-center size-32 md:size-52 lg:size-64 group active:-scale-x-100 relative bg-white border-4 border-b-[20px] md:border-b-[30px] lg:border-8 lg:border-b-[40px] border-white shadow-xl hover:shadow-black/10 shadow-black/5 hover:scale-105 hover:rotate-[-7deg] duration-300 -rotate-6">
        <div className="md:text-2xl -scale-x-100 italic lg:text-3xl pointer-events-none">Kaung Khant Kyaw</div>
        
        <img
          src="img/kcube.jpeg"
          alt=""
          className="absolute inset-0 bg-green-900 pointer-events-none size-full object-cover object-bottom group-active:opacity-0 duration-200"
        />
      </div>
      <div className="spreadAppear2 flex items-center justify-center size-32 md:size-52 lg:size-64 group active:-scale-x-100 relative bg-white border-4 border-b-[20px] md:border-b-[30px] lg:border-8 lg:border-b-[40px] border-white shadow-xl hover:shadow-black/10 shadow-black/5 hover:scale-105 hover:rotate-6 duration-300 rotate-3">
        <div className="md:text-2xl -scale-x-100 italic lg:text-3xl pointer-events-none">Wint Thandar Htun</div>
        
        <img
          src="img/babe.jpeg"
          alt=""
          className="absolute inset-0 bg-green-900 pointer-events-none size-full object-cover group-active:opacity-0 duration-200"
        />
      </div>
    </div>
  );
};

export default Spread;