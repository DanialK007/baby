"use client"
import React, { useState } from 'react'
const colors = [
    "bg-red-500",
    "bg-blue-500",
    "bg-yellow-500",
    "bg-green-500",
    "bg-purple-500",
    "bg-pink-500",
  ];
  
  function Blub() {
    const [color, setColor] = useState("");
    const [delay, setDelay] = useState(0);
  
    useState(() => {
      setColor(colors[Math.floor(Math.random() * colors.length)]);
      setDelay(Math.random() * 2);
    }, []);
  
    return (
      <div
        className={`size-1 md:size-2 lg:size-[0.6rem] blur-[1px] lg:blur-[2px] rounded-full ${color} bulb`}
        style={{
          animationDelay: `${delay}s`,
        }}
      ></div>
    );
  }

function Header() {
  return (
    
    <header>
    <div className="fixed z-50 flex top-0 left-0 w-full pointer-events-none">
      <img
        src="img/strings.webp"
        alt=""
        className="w-1/5 md:w-1/6 -scale-x-100"
      />
      <img
        src="img/strings.webp"
        alt=""
        className="w-1/5 md:w-1/6 -rotate-[21deg] -translate-y-5 lg:-translate-y-10 hidden md:block"
      />
      <img
        src="img/strings.webp"
        alt=""
        className="w-1/5 md:w-1/6 -rotate-[21deg] -translate-y-5 lg:-translate-y-10"
      />
      <img
        src="img/strings.webp"
        alt=""
        className="w-1/5 md:w-1/6 -rotate-[21deg] -translate-y-5 lg:-translate-y-10"
      />
      <img
        src="img/strings.webp"
        alt=""
        className="w-1/5 md:w-1/6 -rotate-[21deg] -translate-y-5 lg:-translate-y-10"
      />
      <img src="img/strings.webp" alt="" className="w-1/5 md:w-1/6" />
    </div>

    <div className="fixed z-50 w-full top-0 p-2">
      <div className="flex justify-around">
        {[...Array(14)].map((_, i) => (
          <Blub key={i} />
        ))}
      </div>
      <div className="flex justify-around">
        {[...Array(10)].map((_, i) => (
          <Blub key={i} />
        ))}
      </div>
      <div className="flex justify-around">
        {[...Array(12)].map((_, i) => (
          <Blub key={i} />
        ))}
      </div>
    </div>
    <div className="fixed z-40 w-full">
      <div className="gradient-backdrop-blur"></div>
    </div>
  </header>
  )
}

export default Header