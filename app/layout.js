"use client";

import { useEffect, useRef } from "react";
import localFont from "next/font/local";
import Lenis from "@studio-freight/lenis";
import "./globals.css";
import Music from "@/components/Music";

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
      <head>
        <title>Kcube Loves GuGu</title>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Poppins:wght@400;700&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/normalize/8.0.1/normalize.min.css"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/motion-ui/1.2.1/motion-ui.min.css"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Music />
        {/* <img src="/snow.png" alt="" className="absolute top-0 left-0 -z-10"/> */}
        {/* <div className="absolute top-0 left-0 bg-[url(/snow.png)] w-full h-full -z-10 -hue-rotate-30 opacity-60 saturate-150"></div> */}
        {children}
      </body>
    </html>
  );
}
