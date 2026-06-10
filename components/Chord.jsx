"use client";
import React, { useState, useEffect } from "react";

const chords = {
  C: [0, 3, 2, 0, 1, 0],
  D: [0, 0, 0, 2, 3, 2],
  E: [0, 2, 2, 1, 0, 0],
  F: [1, 3, 3, 2, 1, 1],
  G: [3, 2, 0, 0, 0, 3],
  A: [0, 0, 2, 2, 2, 0],
  B: [0, 2, 4, 4, 4, 2],
  Am: [0, 0, 2, 2, 1, 0],
  Dm: [0, 0, 0, 2, 3, 1],
  Em: [0, 2, 2, 0, 0, 0],
};

const strings = [1, 2, 3, 4, 5, 6];
const frets = [1, 2, 3, 4];

function Chord({ set = "C" }) {
  const [current, setCurrent] = useState(chords[set] || [0, 0, 0, 0, 0, 0]);

  useEffect(() => {
    setCurrent(chords[set] || [0, 0, 0, 0, 0, 0]);
  }, [set]);

  return (
    <div className="p-4 max-w-60">
      {/* Chord Name */}
      <div className="text-3xl font-bold pb-2">{set}</div>

      {/* Display Current Chord */}
      {/* <div className="flex justify-around pb-2">
        {current.map((x, key) => (
          <div key={key} className="">{x}</div>
        ))}
      </div> */}

      {/* Fretboard */}
      <div className="grid grid-cols-6 aspect-[4/7]">
        {strings.map((string, stringIndex) => (
          <div key={stringIndex} className="grid grid-rows-4">
            {frets.map((fretNumber, fretIndex) => (
              <div key={fretIndex} className="group border-b-2 border-black px-3">
                <div className="h-full w-1 bg-black relative">
                  {/* Show Black Dots for Pressed Frets */}
                  {current[stringIndex] === fretNumber && (
                    <div className="absolute w-4 h-4 bg-black rounded-full left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2"></div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Chord;