"use client";
import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

// Register the ScrollTrigger plugin with GSAP
gsap.registerPlugin(ScrollTrigger);

const FadeIn = ({ children, className }) => {
  useEffect(() => {
    // Select all elements with the fade-in class and apply the animation to each individually
    gsap.utils.toArray(".fade-in").forEach((element) => {
      gsap.fromTo(
        element,
        {
          opacity: 0,
          y: 50, // Move up by 50 pixels
        },
        {
          opacity: 1,
          y: 0, // Move up to original position
          duration: 1,
          scrollTrigger: {
            trigger: element, // Targeting the individual element
            start: "top 90%", // When the top of the element reaches 80% of the viewport height
            once: true, // Only trigger the animation once when it enters the view
          },
        }
      );
    });
  }, []);

  return (
    <div className={`fade-in ${className}`}>
      {children}
    </div>
  );
};

export default FadeIn;