import Spin from "@/components/Spin";
import Spread from "@/components/Spread";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="py-40 lg:h-screen font-dancing flex flex-col items-center justify-center">
        <Spread />
        <div className="text-5xl lg:text-7xl font-semibold">Koko & Babe</div>
        <div className="text-2xl lg:text-4xl">Kcube & GuGu</div>
      </div>
      <div className="h-screen">
        
      </div>
    </>
  );
}
