"use client";
import FadeIn from "@/components/FadeIn";
import photoAlbum from "@/public/photoAlbum";
import Image from "next/image";
import React, { useState, useEffect } from "react";

function PhotoCard({ text, image, className, randomValues }) {
  return (
    <div
      style={{
        transform: `rotate(${randomValues.degree}deg) translate(${randomValues.x}px, ${randomValues.y}px)`,
      }}
      className="active:z-30"
    >
      <div
        className={`flex aspect-square hover:z-20 items-center justify-center group active:-scale-x-100 relative outline outline-neutral-100 bg-white border-4 border-b-[20px] md:border-b-[30px] lg:border-8 lg:border-b-[40px] border-white shadow-xl hover:shadow-black/10 shadow-black/5 hover:scale-105 duration-300 ${className}`}
      >
        <div className="md:text-xl -scale-x-100 italic lg:text-xl font-da ncing">
          {text}
        </div>

        <Image
          src={image}
          alt=""
          layout="fill"
          objectFit="cover"
          // quality={10} // Reduce quality for optimization
          className="absolute inset-0 size-full group-active:opacity-0 duration-200 bg-pink-200 pointer-events-none"
        />
      </div>
    </div>
  );
}

const styles = [
  "gap-5 max-w-lg mx-auto lg:gap-16",
  "px-8 md:grid-cols-2 lg:grid-cols-2 gap-5 lg:gap-10 lg:px-10",
  "px-8 md:grid-cols-3 lg:grid-cols-3 gap-5 lg:gap-10",
  "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5",
  "grid-cols-3 md:grid-cols-4 lg:grid-cols-5 md:gap-5 lg:gap-x-10 lg:gap-y-2",
  "grid-cols-5 md:grid-cols-5 lg:grid-cols-8 md:gap-5 lg:gap-x-5 lg:gap-y-2",
];

function page() {
  const [styleIndex, setStyleIndex] = useState(2); // Start with style2 (index 1)

  const [isVisible, setIsVisible] = useState(true);

  const [randomData, setRandomData] = useState({
    shuffledPhotos: [],
    randomizedData: [],
  });

  useEffect(() => {
    const shuffled = [...photoAlbum].sort(() => Math.random() - 0.5);
    const randoms = shuffled.map(() => ({
      degree: Math.floor(Math.random() * 13) - 6,
      x: Math.floor(Math.random() * 41) - 20,
      y: Math.floor(Math.random() * 41) - 20,
    }));

    setRandomData({
      shuffledPhotos: shuffled,
      randomizedData: randoms,
    });
  }, []); // Runs once on the client

  const handleIncrease = () => {
    setIsVisible(false);
    setTimeout(() => {
      setStyleIndex((prev) => (prev < 5 ? prev + 1 : prev));
      setIsVisible(true);
    }, 500);
  };

  const handleDecrease = () => {
    setIsVisible(false);
    setTimeout(() => {
      setStyleIndex((prev) => (prev > 0 ? prev - 1 : prev));
      setIsVisible(true);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-800 p-5 lg:p-10">
      <div className="text-2xl md:text-3xl lg:text-5xl font-semibold pb-16">
        Memories
      </div>

      <div className="fixed z-40 top-5 right-5 bg-white/50 shadow-xl backdrop-blur-lg rounded-full p-2 flex gap-2">
        <button
          onClick={handleDecrease}
          className="size-10 text-xl flex items-center justify-center rounded-full bg-black/10 hover:bg-black/20"
        >
          +
        </button>
        <button
          onClick={handleIncrease}
          className="size-10 text-xl flex items-center justify-center rounded-full bg-black/10 hover:bg-black/20"
        >
          -
        </button>
      </div>

      <div
        className={`grid ${styles[styleIndex]} ${
          isVisible ? "opacity-100" : "opacity-0"
        } duration-500`}
      >
        {randomData.shuffledPhotos.map((photo, index) => (
          <FadeIn>
            <PhotoCard
              key={index}
              text={photo.text}
              image={photo.image}
              randomValues={randomData.randomizedData[index]}
            />
          </FadeIn>
        ))}
      </div>
    </div>
  );
}

export default page;
