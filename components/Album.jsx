"use client";
import dynamic from "next/dynamic";
import FadeIn from "@/components/FadeIn";
import { gugu, kkk, other, us } from "@/public/photoAlbum";
import React, { useState, useEffect } from "react";
import { FaPlus, FaMinus } from "react-icons/fa6";
import { MdFullscreen, MdFullscreenExit } from "react-icons/md";
import { IoFilter } from "react-icons/io5";

// Lazy load the PhotoCard component
const PhotoCard = dynamic(() => import("@/components/PhotoCard"), {
  ssr: false,
});

const styles = [
  "gap-5 max-w-lg mx-auto lg:gap-16",
  "md:items-center md:justify-center px-8 md:grid-cols-2 lg:grid-cols-2 gap-5 lg:gap-10 lg:px-10",
  "md:items-center md:justify-center px-8 md:grid-cols-3 lg:grid-cols-3 gap-5 lg:gap-10",
  "items-center justify-center grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5",
  "items-center justify-center grid-cols-3 md:grid-cols-4 lg:grid-cols-5 md:gap-5 lg:gap-x-10 lg:gap-y-2",
  "items-center justify-center grid-cols-5 md:grid-cols-5 lg:grid-cols-8 md:gap-5 lg:gap-x-5 lg:gap-y-2",
  "items-center justify-center grid-cols-6 md:grid-cols-8 lg:grid-cols-12 -space-y-5",
];

function Album() {
  const [styleIndex, setStyleIndex] = useState(2);
  const [isVisible, setIsVisible] = useState(true);
  const [square, setSquare] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [randomData, setRandomData] = useState({
    shuffledPhotos: [],
    randomizedData: [],
  });

  useEffect(() => {
    let selectedPhotos = [];

    switch (activeFilter) {
      case "all":
        selectedPhotos = [...us, ...other, ...gugu, ...kkk];
        break;
      case "us":
        selectedPhotos = [...us];
        break;
      case "gugu":
        selectedPhotos = [...gugu];
        break;
      case "kkk":
        selectedPhotos = [...kkk];
        break;
      case "other":
        selectedPhotos = [...other];
        break;
      default:
        selectedPhotos = [...us];
    }

    const shuffled = selectedPhotos.sort(() => Math.random() - 0.5);
    const randoms = shuffled.map(() => ({
      degree: Math.floor(Math.random() * 13) - 6,
      x: Math.floor(Math.random() * 41) - 20,
      y: Math.floor(Math.random() * 41) - 20,
    }));

    setIsVisible(false);
    setTimeout(() => {
      setRandomData({
        shuffledPhotos: shuffled,
        randomizedData: randoms,
      });
      setIsVisible(true);
    }, 500);
  }, [activeFilter]);

  const handleIncrease = () => {
    setIsVisible(false);
    setTimeout(() => {
      setStyleIndex((prev) => (prev < 6 ? prev + 1 : prev));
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
          className="size-10 text-lg flex items-center justify-center rounded-full bg-black/10 hover:bg-black/20"
        >
          <FaPlus />
        </button>
        <button
          onClick={handleIncrease}
          className="size-10 text-lg flex items-center justify-center rounded-full bg-black/10 hover:bg-black/20"
        >
          <FaMinus />
        </button>
        <button
          onClick={() => {
            setSquare(!square);
          }}
          className="size-10 text-2xl flex items-center justify-center rounded-full bg-black/10 hover:bg-black/20"
        >
          {square ? <MdFullscreen /> : <MdFullscreenExit />}
        </button>
        <div className="relative">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="size-10 text-xl flex items-center justify-center rounded-full bg-black/10 hover:bg-black/20"
          >
            <IoFilter />
          </button>

          <div
            className={`absolute right-0 top-14 bg-white/80 shadow-xl backdrop-blur-lg rounded-3xl p-2 space-y-1 min-w-32 duration-300 ${
              showFilters ? "" : "opacity-0 blur-md pointer-events-none"
            }`}
          >
            <button
              onClick={() => {
                setActiveFilter("all");
                setShowFilters(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-full hover:bg-black/5 ${
                activeFilter === "all" ? "bg-black/10" : ""
              }`}
            >
              All Photos
            </button>
            <button
              onClick={() => {
                setActiveFilter("us");
                setShowFilters(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-full hover:bg-black/5 ${
                activeFilter === "gugu" ? "bg-black/10" : ""
              }`}
            >
              Couple
            </button>
            <button
              onClick={() => {
                setActiveFilter("gugu");
                setShowFilters(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-full hover:bg-black/5 ${
                activeFilter === "gugu" ? "bg-black/10" : ""
              }`}
            >
              Gugu
            </button>
            <button
              onClick={() => {
                setActiveFilter("kkk");
                setShowFilters(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-full hover:bg-black/5 ${
                activeFilter === "kkk" ? "bg-black/10" : ""
              }`}
            >
              Kcube
            </button>
            <button
              onClick={() => {
                setActiveFilter("other");
                setShowFilters(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-full hover:bg-black/5 ${
                activeFilter === "other" ? "bg-black/10" : ""
              }`}
            >
              Others
            </button>
          </div>
        </div>
      </div>

      <div
        className={`grid ${styles[styleIndex]} ${
          isVisible ? "opacity-100" : "opacity-0"
        } duration-500`}
      >
        {randomData.shuffledPhotos.map((photo, index) => (
          <FadeIn key={index}>
            <PhotoCard
              text={photo.text}
              image={photo.image}
              square={square}
              randomValues={randomData.randomizedData[index]}
            />
          </FadeIn>
        ))}
      </div>
    </div>
  );
}

export default Album;
