"use client";

import { useEffect, useRef } from "react";
import localFont from "next/font/local";
import Lenis from "@studio-freight/lenis";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export default function RootLayout({ children }) {
  // const lenisRef = useRef(null);

  // useEffect(() => {
  //   // Initialize Lenis with optimized values
  //   const lenis = new Lenis({
  //     duration: 1, // Shorten duration for snappier scroll
  //     smoothWheel: true,
  //   });
  //   lenisRef.current = lenis;

  //   // Optimize requestAnimationFrame
  //   const raf = (time) => {
  //     lenis.raf(time);
  //     if (lenis) {
  //       requestAnimationFrame(raf);
  //     }
  //   };
  //   requestAnimationFrame(raf);

  //   // Clean up Lenis on component unmount
  //   return () => {
  //     lenis.destroy();
  //   };
  // }, []);

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased relative bg-blue-100 bg -[url(/snow.png)] text-blue-950`}
      >
        {/* <img src="/snow.png" alt="" className="absolute top-0 left-0 -z-10"/> */}
        <div className="absolute top-0 left-0 bg-[url(/snow.png)] w-full h-full -z-10 -hue-rotate-30 opacity-60 saturate-150"></div>
        {children}
      </body>
    </html>
  );
}