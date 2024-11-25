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
        start: "top 30%",
        end: "bottom top",
        scrub: true,
        // markers: true,
      },
    });
  }, []);

  return (
    <div ref={boxRef} className="flex gap-12 pb-10">
      <img
        src="img/kcube.jpeg"
        alt=""
        className="size-32 shadow-xl -rotate-6 lg:size-64 object-cover object-bottom border-4 border-b-[20px] lg:border-8 lg:border-b-[40px] border-white"
      />
      <img
        src="img/gugu.jpeg"
        alt=""
        className="size-32 shadow-xl rotate-3 lg:size-64 object-cover object-bottom border-4 border-b-[20px] lg:border-8 lg:border-b-[40px] border-white"
      />
    </div>
  );
};

export default Spread;
