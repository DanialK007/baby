"use client";
import React, { useState } from "react";

function Letter() {
  const [letterOpen, setLetterOpen] = useState(false);

  return (
    <div className="max-w-4xl mx-auto p-5 md:p-10 relative min-h-screen flex items-center justify-start gap-10 flex-col">
      <div className="text-2xl md:text-4xl lg:text-5xl font-serif pt-28">Kcube sent you a letter</div>
      <button
        onClick={() => {
          setLetterOpen(!letterOpen);
        }}
        className={` ${letterOpen ? "" : "animate-pulse"}`}
      >
        <img
          src="/envelop1.png"
          alt=""
          className={`h-40 scale-75 mt-8 ${letterOpen ? "hidden" : ""}`}
        />
        <img
          src="/envelop2.png"
          alt=""
          className={`h-40 scale-125 hidden ${letterOpen ? "" : ""}`}
        />
        <img
          src="/envelop2.png"
          alt=""
          className={`h-40 scale-125 ${letterOpen ? "" : "hidden"}`}
        />
      </button>
      <img
        src="img/loveLetter2.png"
        alt="letter"
        className={`w-full h-full saturate-0 rotate-2 hover:rotate-[0.5deg] duration-500 ease-out shadow-xl ${
          letterOpen ? "" : "w-0 -translate-y-40"
        }`}
      />
      {/* <img src="pen.png" alt="pen" className="absolute top-1/3 right-0 scale-x-75 hover:scale-110 duration-300"/> */}
    </div>
  );
}

export default Letter;
