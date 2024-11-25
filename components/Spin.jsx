"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Spin = () => {
  const boxRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Animate the box with rotation
    gsap.to(boxRef.current, {
      rotate: 360, // 3D rotation on the Y axis
      duration: 3,
      scrollTrigger: {
        trigger: boxRef.current,
        start: "top 80%",
        end: "bottom 20%",
        scrub: true,
        markers: true,
      },
    });
  }, []);

  return (
    <div
      className="h-96 my-44"
    >
      <div
        ref={boxRef}
        className="mx-auto"
        style={{
          width: "100px",
          height: "100px",
          backgroundColor: "blue",
        }}
      />
    </div>
  );
};

export default Spin;
