import Chord from "@/components/Chord";
import CustomChord from "@/components/CustomChord";
import React from "react";

function page() {
  return (
    <div className="">
      <div className="h-screen flex items-center justify-center">
        <CustomChord />
      </div>
      <div className="grid sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
        <div className="flex items-center justify-center">
          <Chord set="C" />
        </div>
        <div className="flex items-center justify-center">
          <Chord set="D" />
        </div>
        <div className="flex items-center justify-center">
          <Chord set="E" />
        </div>
        <div className="flex items-center justify-center">
          <Chord set="F" />
        </div>
        <div className="flex items-center justify-center">
          <Chord set="G" />
        </div>
        <div className="flex items-center justify-center">
          <Chord set="A" />
        </div>
        <div className="flex items-center justify-center">
          <Chord set="B" />
        </div>
        <div className="flex items-center justify-center">
          <Chord set="Am" />
        </div>
        <div className="flex items-center justify-center">
          <Chord set="Dm" />
        </div>
        <div className="flex items-center justify-center">
          <Chord set="Em" />
        </div>
      </div>
    </div>
  );
}

export default page;
