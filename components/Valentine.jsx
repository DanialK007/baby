"use client";
import React, { useState } from "react";

const gifs = [
  "https://media.tenor.com/-5UH-x6sfdMAAAAj/bugcat-capoo.gif",
  "https://media.tenor.com/pECqfK0xuYYAAAAj/tkthao219-capoo.gif",
  "https://media.tenor.com/F7YIQb521dgAAAAj/tkthao219-capoo.gif",
  "https://media.tenor.com/drKZXwFHGksAAAAj/tkthao219-capoo.gif",
  "https://media.tenor.com/9g_i-Eg97GEAAAAm/bugcat-capoo-mad.webp",
  "https://media.tenor.com/w-zFu-YPHD0AAAAm/bugcat-bugcatsticker.webp",
  "https://media.tenor.com/ygVEpsbipvEAAAAm/bugcat-bugcatsticker.webp",
];

// Add a celebration gif for the overlay
const celebrationGif =
  "https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif";

function Button({ children, className, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`font-bold py-2 px-4 rounded ${className}`}
    >
      {children}
    </button>
  );
}

function Valentine() {
  const [gifIndex, setGifIndex] = useState(0);
  const [yesButtonSize, setYesButtonSize] = useState("text-base");
  const [showOverlay, setShowOverlay] = useState(false);

  const handleNoClick = () => {
    setGifIndex((prevIndex) => (prevIndex + 1) % gifs.length);
    setYesButtonSize((prev) => {
      if (prev === "text-base") return "text-[3rem]";
      if (prev === "text-[3rem]") return "text-[5rem]";
      if (prev === "text-[5rem]") return "text-[8rem]";
      if (prev === "text-[8rem]") return "text-[10rem]";
      if (prev === "text-[10rem]") return "text-[16rem]";
      if (prev === "text-[16rem]") return "text-[20rem]";
      if (prev === "text-[20rem]") return "text-[40rem]";
      if (prev === "text-[40rem]") return "text-[50rem] -translate-y-32";
      return "text-[50rem] -translate-y-32";
    });
  };

  const handleYesClick = () => {
    setShowOverlay(true);
  };

  return (
    <div className="h-screen overflow-hidden bg-pink-100 flex flex-col items-center justify-center">
      <div className="p-5">
        <img src={gifs[gifIndex]} alt="" className="h-28 lg:h-32" />
      </div>
      <div className="text-3xl text-pink-600 font-semibold">Wanna go out?</div>
      <div className="flex gap-2 p-5 items-center">
        <Button
          className={`bg-green-200 active:scale-95 lg:hover:bg-green-400 text-green-700 ${yesButtonSize}`}
          onClick={handleYesClick}
        >
          Yes
        </Button>
        <Button
          className="bg-pink-200 active:scale-95 lg:hover:bg-pink-400 text-pink-700 text-base"
          onClick={handleNoClick}
        >
          No
        </Button>
      </div>

      {showOverlay && (
        <div className="fixed inset-0 bg-pink-100 flex flex-col items-center justify-center z-50">
          <img
            src={celebrationGif}
            alt="celebration"
            className="h-64 w-64 object-contain"
          />
          <div className="text-3xl font-bold text-pink-600 text-center mt-8">
            Yaaay! I knew you would say yes! 🎉
          </div>
          <a href="tel:+959255599863" className="bg-pink-200 text-pink-800 px-5 py-2 rounded-full mt-5">Call me now 📞</a>
        </div>
      )}
    </div>
  );
}

export default Valentine;
