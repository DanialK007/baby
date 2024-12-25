"use client";
import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

// Register the ScrollTrigger plugin with GSAP
gsap.registerPlugin(ScrollTrigger);

const ZoomIn = ({ children, className }) => {
  useEffect(() => {
    // Select all elements with the zoom-in class and apply the animation to each individually
    gsap.utils.toArray(".zoom-in").forEach((element) => {
      gsap.fromTo(
        element,
        {
          scale: 0.5,
          // y: 50, // Move up by 50 pixels
        },
        {
          scale: 1,
          // y: 0, // Move up to original position
          duration: 1,
          ease: "sine.out", // Use a cubic easing function to slowly expand the element
          scrollTrigger: {
            trigger: element, // Targeting the individual element
            start: "top bottom", // When the top of the element reaches 80% of the viewport height
            once: true, // Only trigger the animation once when it enters the view
          },
        }
      );
    });
  }, []);

  return (
    <div className={`zoom-in ${className}`}>
      {children}
    </div>
  );
};

export default ZoomIn;