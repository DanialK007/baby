"use client";
import React, { useState } from "react";

const strings = [1, 2, 3, 4, 5, 6];
const fred = [1, 2, 3, 4, 5];

const chords = {
    C: [0, 3, 2, 0, 1, 0],
    Cm: [0, 3, 5, 5, 4, 3],
    D: [0, 0, 0, 2, 3, 2],
    Dm: [0, 0, 0, 2, 3, 1],
    E: [0, 2, 2, 1, 0, 0],
    Em: [0, 2, 2, 0, 0, 0],
    F: [1, 3, 3, 2, 1, 1],
    Fm: [1, 3, 3, 1, 1, 1],
    G: [3, 2, 0, 0, 0, 3],
    Gm: [3, 5, 5, 3, 3, 3],
    A: [0, 0, 2, 2, 2, 0],
    Am: [0, 0, 2, 2, 1, 0],
    B: [0, 2, 4, 4, 4, 2],
    Bm: [0, 2, 4, 4, 3, 2],
  };

function CustomChord() {
  const [current, setCurrent] = useState([0, 0, 0, 0, 0, 0]);

  // Check if the current finger positions match any chord
  const detectedChord = Object.entries(chords).find(([_, positions]) =>
    JSON.stringify(positions) === JSON.stringify(current)
  );

  return (
    <div>
      <div className="text-xl font-bold">
        {detectedChord ? `Chord: ${detectedChord[0]}` : "Not a chord"}
      </div>

      <div className="flex justify-around py-2">
        {current.map((x, key) => (
          <div key={key} className="">{x}</div>
        ))}
      </div>

      <div className="grid grid-cols-6">
        {strings.map((y, key) => {
          const [fredNum, setFredNum] = useState(0);
          return (
            <div key={key} className="grid grid-rows-5">
              {fred.map((i, key) => {
                return (
                  <div key={key} className="group border-b-2 border-black px-3">
                    <div className="h-14 w-1 bg-black relative">
                      <button
                        onClick={() => {
                          const newFredNum = fredNum === i ? 0 : i;
                          setFredNum(newFredNum);

                          // Update current array state
                          setCurrent(prev => {
                            const updated = [...prev];
                            updated[y - 1] = newFredNum;
                            return updated;
                          });
                        }}
                        className={`absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 size-4 hover:scale-125 rounded-full group-hover:border-black border-black/0 border duration-100 cursor-pointer ${
                          fredNum === i
                            ? "bg-black text-white"
                            : "group-hover:bg-white"
                        }`}
                      >
                        {fredNum === i ? (
                          <div className="text-2xl -translate-y-2.5 opacity-0 hover:opacity-100 duration-100">
                            -
                          </div>
                        ) : (
                          <div className="text-xl -translate-y-1.5 opacity-0 group-hover:opacity-100 duration-100">
                            +
                          </div>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CustomChord;