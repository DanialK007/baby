"use client";
import Header from "@/components/Header";
import Music from "@/components/Music";
import Spread from "@/components/Spread";
import TextRevealByWord from "@/components/ui/text-reveal";
import Image from "next/image";

function Card({ text, image, className }) {
  return (
    <div className={`flex hover:z-10 items-center justify-center size-24 md:size-44 lg:size-52 group active:-scale-x-100 relative bg-white border-4 border-b-[20px] md:border-b-[30px] lg:border-8 lg:border-b-[40px] border-white shadow-xl hover:shadow-black/10 shadow-black/5 hover:scale-105 duration-300 ${className}`}>
      <div className="md:text-xl -scale-x-100 italic lg:text-2xl font-dancing">
        {text}
      </div>

      <Image
        src={image}
        alt=""
        layout="fill"
        objectFit="cover"
        quality={10} // Reduce quality for optimization
        className="absolute inset-0 size-full group-active:opacity-0 duration-200"
      />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Music />

      <Header />

      {/* hero */}
      <div className="py-40 lg:h-screen font-dancing flex flex-col items-center justify-center">
        <Spread />
        <div className="text-5xl lg:text-7xl font-semibold">Koko & Babe</div>
        <div className="text-2xl lg:text-4xl">Kcube & GuGu</div>
      </div>

      <div className="h-scre en flex items-center justify-center">
        <Card text={"9th Dec, 2024"} image={"/img/img8.jpeg"} className="rotate-3 hover:rotate-6"/>
        <Card text={"14th Nov, 2024"} image={"/img/img2.jpeg"} className="-rotate-6 hover:rotate-2"/>
        <Card text={"12th Dec, 2024"} image={"/img/img11.jpeg"} className="rotate-6 hover:rotate-2"/>
        <Card text={"2nd Dec,2024"} image={"/img/img4.jpeg"} className="rotate-1 hover:-rotate-3"/>
        <Card text={"9th Dec, 2024"} image={"/img/img10.jpeg"} className="-rotate-12 hover:rotate-6"/>
        <Card text={"23rd Nov, 2024"} image={"/img/img3.jpeg"} className="rotate-3 hover:rotate-6"/>
      </div>

      {/* letter */}
      <div className="max-w-4xl mx-auto p-5 md:p-10 relative">
        <img
          src="img/loveLetter2.png"
          alt="letter"
          className="w-full h-full saturate-0 rotate-2 hover:rotate-[0.5deg] duration-500 shadow-xl"
        />
        {/* <img src="pen.png" alt="pen" className="absolute top-1/3 right-0 scale-x-75 hover:scale-110 duration-300"/> */}
      </div>

      {/* text reveal */}
      <div className="bg-white">
        <TextRevealByWord text="Just say you won't let go 🥺 🫶" className="" />
      </div>
    </>
  );
}
