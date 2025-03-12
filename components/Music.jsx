"use client";
import React from "react";
import { useState, useRef, useEffect } from "react";
import { FaPlay, FaPause } from "react-icons/fa";
import { TbPlayerTrackNextFilled } from "react-icons/tb";
import songs from "./Songs";
import { FaList } from "react-icons/fa6";
import { IoShuffle } from "react-icons/io5";
import { list } from "postcss";
import { MdQueueMusic } from "react-icons/md";

function Music() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [ModelOpen, setModelOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0); // Store the current time
  const [shouldReset, setShouldReset] = useState(false); // Flag to reset the song
  const [isChanging, setIsChanging] = useState(false); // Flag to trigger blur effect
  const [shuffle, setShuffle] = useState(false);
  const [lister, setLister] = useState(false);
  const [chord, setChord] = useState(false);
  const audioRef = useRef(null);
  const chordRef = useRef(null);

  // Play or pause the audio
  const handleAudioPlayPause = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      setCurrentTime(audio.currentTime); // Save the current time before pausing
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.currentTime = currentTime; // Resume from the saved current time
      audio.play().catch((err) => console.error("Audio playback error:", err));
      setIsPlaying(true);
    }
  };

  // Handle next song
  const handleNext = () => {
    setIsChanging(true);
    setTimeout(() => {
      setIsPlaying(true); // Auto-play the previous song from the start
      setShouldReset(true);
      if (shuffle) {
        // Play a random song
        let randomIndex;
        do {
          randomIndex = Math.floor(Math.random() * songs.length);
        } while (randomIndex === currentSongIndex); // Avoid repeating the same song
        setCurrentSongIndex(randomIndex);
      } else {
        // Play the next song in sequence
        setCurrentSongIndex((prev) => (prev + 1) % songs.length);
      }
    }, 290); // Wait for 150ms before changing the song
  };

  // Handle previous song
  const handlePrevious = () => {
    setIsChanging(true); // Trigger the blur effect
    setTimeout(() => {
      setShouldReset(true); // Set the flag to reset the song
      setCurrentSongIndex((prev) => (prev - 1 + songs.length) % songs.length);
      setIsPlaying(true); // Auto-play the previous song from the start
    }, 290); // Wait for 150ms before changing the song
  };

  // Load the new song and auto-play from the start when `currentSongIndex` changes
  useEffect(() => {
    const audio = audioRef.current;
    if (audio && shouldReset) {
      audio.src = songs[currentSongIndex].src; // Change the source to the new song
      audio.currentTime = 0; // Reset the song to the beginning
      audio.play().catch((err) => console.error("Audio playback error:", err));
      setShouldReset(false); // Reset the flag after the song has been reset
    }
  }, [currentSongIndex, shouldReset]);

  // Reset the blur effect after the transition
  useEffect(() => {
    if (isChanging) {
      const timer = setTimeout(() => {
        setIsChanging(false); // Reset blur effect after the transition
      }, 500); // Adjust the duration of the blur effect here
      return () => clearTimeout(timer);
    }
  }, [isChanging]);

  useEffect(() => {
    if (ModelOpen) {
      document.body.style.overflow = "hidden"; // Prevent scrolling
    } else {
      document.body.style.overflow = ""; // Re-enable scrolling
    }

    // Cleanup on unmount to avoid side effects
    return () => {
      document.body.style.overflow = "";
    };
  }, [ModelOpen]);

  // Inside the Music component
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    const updateTime = () => {
      setCurrentTime(audio.currentTime); // Update the current time
    };

    // Attach the event listener
    audio.addEventListener("timeupdate", updateTime);

    // Cleanup on component unmount
    return () => {
      audio.removeEventListener("timeupdate", updateTime);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    const chordContainer = chordRef.current;

    if (audio && chordContainer) {
      const duration = audio.duration || 1; // Avoid division by zero
      const scrollHeight =
        chordContainer.scrollHeight - chordContainer.clientHeight;
      const scrollPosition = (currentTime / duration) * scrollHeight;

      // Smoothly scroll the chord container
      chordContainer.scrollTo({
        top: scrollPosition,
        behavior: "smooth",
      });
    }
  }, [currentTime]);

  return (
    <>
      {/* Background music */}
      <audio
        ref={audioRef}
        src={songs[currentSongIndex].src}
        onEnded={handleNext} // Automatically move to the next song when the current one ends
      ></audio>

      {/* Music playlist */}
      <div
        className={`fixed inset-0 bg-black/60 p-10 z-[60] flex items-center justify-center duration-700 ease-out ${
          ModelOpen
            ? "backdrop-blur-md opacity-100"
            : "opacity-0 backdrop-blur-none pointer-events-none"
        }`}
        onClick={(e) => {
          // Check if the click is on the background (not on the modal content)
          if (e.target === e.currentTarget) {
            setModelOpen(false); // Close the playlist
          }
        }}
      >
        <div
          className={`w-full rounded-[2.5rem] grid overflow-hidden duration-300 ease-out ${
            ModelOpen ? "" : "blur-xl scale-75"
          } ${lister || chord ? "md:grid-cols-2 md:max-w-2xl" : "max-w-sm"}`}
        >
          <div
            className={`p-5 bg-black/50 relative f lex flex-col items-center justify-center ${
              chord || lister ? "hidden md:flex" : "flex"
            }`}
          >
            <img
              src={songs[currentSongIndex].img}
              alt={songs[currentSongIndex].title}
              className={`w-full rounded-3xl duration-500 max-h-96 max-w-96 ${
                isPlaying ? "" : "scale-90"
              }
              ${isChanging ? "scale-95 blur-sm" : ""}`}
            />
            <img
              src={songs[currentSongIndex].img}
              alt={songs[currentSongIndex].title}
              className="absolute -top-4 left-1/2 -translate-x-1/2 -z-10 max-h-96 max-w-96 p-10 blur-3xl"
            />
            <img
              src={songs[currentSongIndex].img}
              alt={songs[currentSongIndex].title}
              className="absolute -top-4 left-1/2 -translate-x-1/2 -z-10 max-h-96 max-w-96 p-10 blur-3xl"
            />
            <img
              src={songs[currentSongIndex].img}
              alt={songs[currentSongIndex].title}
              className="absolute -top-4 left-1/2 -translate-x-1/2 -z-10 max-h-96 max-w-96 p-10 blur-3xl"
            />
            <div className="text-white py-4">
              <div className="relative text-center overflow-hidden">
                <div
                  className={`font-semibold whitespace-nowrap transition-all duration-300 ${
                    isChanging ? "blur-sm opacity-0" : "opacity-100"
                  }`}
                  style={{
                    animation:
                      songs[currentSongIndex].title.length > 50
                        ? "marquee 5s linear infinite"
                        : "none",
                  }}
                >
                  {songs[currentSongIndex].title}
                </div>
              </div>
              <div className="relative text-center overflow-hidden">
                <div
                  className={`text-sm whitespace-nowrap transition-all duration-500 ${
                    isChanging ? "blur-sm opacity-0" : "opacity-100"
                  }`}
                  style={{
                    animation:
                      songs[currentSongIndex].artist.length > 50
                        ? "marquee 5s linear infinite"
                        : "none",
                  }}
                >
                  {songs[currentSongIndex].artist}
                </div>
              </div>
            </div>
            <div className="w-full">
              <input
                type="range"
                min="0"
                max={audioRef.current?.duration || 0}
                value={currentTime}
                onChange={(e) => {
                  const audio = audioRef.current;
                  if (audio) {
                    const newTime = parseFloat(e.target.value);
                    audio.currentTime = newTime; // Update the audio's current time
                    setCurrentTime(newTime); // Update the state
                  }
                }}
                className="w-full h-2 hover:scale-y-150 duration-300 bg-white/25 cursor-pointer appearance-none rounded-full overflow-hidden"
                style={{
                  background: `linear-gradient(to right, #fff ${
                    (currentTime / (audioRef.current?.duration || 1)) * 100
                  }%, rgba(255, 255, 255, 0.25) ${
                    (currentTime / (audioRef.current?.duration || 1)) * 100
                  }%)`,
                }}
              />
            </div>
            <div className="py-5 text-5xl flex justify-center gap-8">
              <button
                onClick={handlePrevious}
                className="duration-300 active:blur-sm"
              >
                <TbPlayerTrackNextFilled className="-scale-x-100 active:scale-50 scale-y-75 text-white duration-300" />
              </button>
              <button
                onClick={handleAudioPlayPause}
                className="duration-300 active:blur-sm"
              >
                {isPlaying ? (
                  <FaPause className="scale-75 scale-x-[0.65] active:scale-50 text-white duration-300" />
                ) : (
                  <FaPlay className="scale-75 active:scale-50 text-white duration-300" />
                )}
              </button>
              <button
                onClick={handleNext}
                className="duration-300 active:blur-sm"
              >
                <TbPlayerTrackNextFilled className="active:scale-50 scale-y-75 text-white duration-300" />
              </button>
            </div>
            <div className="w-full px-5">
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                onChange={(e) => {
                  const audio = audioRef.current;
                  if (audio) audio.volume = parseFloat(e.target.value); // Ensure value is parsed as a float
                }}
                className="w-full h-2 hover:scale-y-150 duration-300 bg-white/25 cursor-pointer appearance-none rounded-full overflow-hidden"
                style={{
                  background: `linear-gradient(to right, #fff ${
                    (audioRef.current?.volume || 0) * 100
                  }%, rgba(255, 255, 255, 0.25) ${
                    (audioRef.current?.volume || 0) * 100
                  }%)`,
                }}
              />
            </div>
            <div className="pt-5 flex justify-between gap-5">
              <button
                className={`size-9 rounded-xl flex items-center justify-center duration-300 ${
                  shuffle ? "bg-white/50 text-black" : "bg-white/10 text-white"
                }`}
                onClick={() => setShuffle((prev) => !prev)}
              >
                <IoShuffle
                  className={` ${
                    shuffle ? "animate-pulse text-xl" : "text-2xl"
                  }`}
                />
              </button>
              <button
                className={`size-9 bg-white/10 flex items-center justify-center rounded-xl duration-300 text-2xl ${chord ? "bg-white/50 text-black" : "bg-white/10 text-white"}`}
                onClick={() => {
                  setChord(!chord);
                  setLister(false);
                }}
              >
                <MdQueueMusic />
              </button>
              <button
                className={`size-9 bg-white/10 flex items-center justify-center rounded-xl duration-300 text-lg ${lister ? "bg-white/50 text-black" : "bg-white/10 text-white"}`}
                onClick={() => {
                  setLister(!lister);
                  setChord(false);
                }}
              >
                <FaList />
              </button>
            </div>
          </div>
          <div
            className={`relative p-3 lg:py-5 lg:pe-5 bg-black/50 overflow-hidden ${
              lister ? "" : "hidden"
            }`}
          >
            <button
              onClick={() => {
                setLister(false);
              }}
              className="absolute bottom-6 right-6 size-8 bg-white/20 rounded-xl md:hidden z-10 text-xl text-white flex items-center justify-center"
            >
              <FaList />
            </button>

            <div className="p-3 h-[35rem] bg-black/20 overflow-y-auto space-y-2 rounded-3xl">
              {/* <div className="absolute z-10 top-3 lg:top-5 left-0 w-full h-8 bg-gradient-to-b from-black/50 -translate-y-1"></div>
              <div className="absolute z-10 bottom-3 lg:bottom-5 left-0 w-full h-8 bg-gradient-to-t from-black/50 translate-y-1"></div> */}
              {songs.map((song, index) => (
                <div
                  key={index}
                  className={`relative flex items-center gap-3 p-2 cursor-pointer text-neutral-500 hover:bg-white/10 hover:text-white rounded-full duration-100 ${
                    index === currentSongIndex
                      ? "bg-white/10 text-white pointer-events-none"
                      : ""
                  }`}
                  onClick={() => {
                    setIsChanging(true);
                    setTimeout(() => {
                      setCurrentSongIndex(index);
                      setShouldReset(true); // Reset the song when a different song is clicked
                      setIsPlaying(true);
                    }, 290);
                  }}
                >
                  <div
                    className={`absolute scale-75 top-0 right-2 flex items-center justify-center duration-500 h-full w-10 ${
                      index === currentSongIndex ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <img
                      src="/img/play2.gif"
                      alt=""
                      className="size-5 invert brightness-0"
                    />
                  </div>
                  <img
                    src={song.img}
                    alt={song.title}
                    className="size-12 rounded-full"
                  />
                  <span>{song.title}</span>
                </div>
              ))}
            </div>
          </div>
          <div
            className={`relative bg-black/50 p-3 lg:py-5 lg:pe-5 overflow-hidden ${
              chord ? "" : "hidden"
            }`}
          >
            <button
              onClick={() => {
                setChord(false);
              }}
              className="absolute bottom-6 right-6 size-8 bg-white/20 rounded-xl md:hidden z-10 text-xl text-white"
            >
              C
            </button>
            <div
              ref={chordRef}
              className={`chord-container h-[35rem] bg-black/20 overflow-y-scroll rounded-3xl`}
            >
              <img
                src="/img/yellow_chord.png"
                alt=""
                className="w-full invert opacity-50"
              />
            </div>
          </div>
        </div>
      </div>

      {/* controller  */}
      <div className="fixed z-50 bottom-5 right-5">
        <div
          className={`w-14 h-14 backdrop-blur-lg scale-75 hover:scale-100 text-white rounded-full hover:w-[90vw] md:hover:w-60 duration-500 relative overflow-hidden hover:ps-16 flex justify-between md:justify-center items-center px-3 group ${
            isChanging ? "bg-black/75" : "bg-black/50"
          }`}
        >
          <div className="absolute z-10 top-0 left-0 w-14 h-14 flex items-center justify-center">
            <div className="relative">
              <img
                src={songs[currentSongIndex].img}
                alt={songs[currentSongIndex].title}
                className={`w-12 h-12 rounded-full ${
                  isPlaying ? "album-spin" : ""
                }`}
              />
              <button
                onClick={() => {
                  setModelOpen(!ModelOpen);
                }}
                className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 hover:opacity-100 duration-300 pointer-events-none group-hover:pointer-events-auto"
              >
                <img
                  src="/img/airdrop.png"
                  alt=""
                  className={`size-full brightness-0 invert duration-300 p-1 ${
                    ModelOpen ? "scale-75" : ""
                  }`}
                />
              </button>
            </div>
          </div>

          <div className="w-20 -space-y-1 group-hover:opacity-100 opacity-0 duration-300">
            <div className="relative w-44 overflow-hidden md:hidden">
              <div
                className={`text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
                  isChanging ? "blur-sm opacity-0" : "opacity-100"
                }`}
              >
                {songs[currentSongIndex].title}
              </div>
            </div>
            <div className="relative w-44 overflow-hidden md:hidden">
              <div
                className={`text-xs whitespace-nowrap transition-all duration-500 ${
                  isChanging ? "blur-sm opacity-0" : "opacity-100"
                }`}
              >
                {songs[currentSongIndex].artist}
              </div>
            </div>
            <div className="relative w-20 overflow-hidden hidden md:block">
              <div
                className={`text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
                  isChanging ? "blur-sm opacity-0" : "opacity-100"
                }`}
                style={{
                  animation:
                    songs[currentSongIndex].title.length > 12
                      ? "marquee 5s linear infinite"
                      : "none",
                }}
              >
                {songs[currentSongIndex].title}
              </div>
            </div>
            <div className="relative w-20 overflow-hidden hidden md:block">
              <div
                className={`text-xs whitespace-nowrap transition-all duration-500 ${
                  isChanging ? "blur-sm opacity-0" : "opacity-100"
                }`}
                style={{
                  animation:
                    songs[currentSongIndex].artist.length > 15
                      ? "marquee 5s linear infinite"
                      : "none",
                }}
              >
                {songs[currentSongIndex].artist}
              </div>
            </div>
          </div>
          <div className="w-20 flex justify-center gap-3">
            <button
              onClick={handlePrevious}
              className="duration-300 active:blur-sm"
            >
              <TbPlayerTrackNextFilled className="-scale-x-100 active:scale-50 group-hover:opacity-100 opacity-0 duration-300" />
            </button>
            <button
              onClick={handleAudioPlayPause}
              className="duration-300 active:blur-sm"
            >
              {isPlaying ? (
                <FaPause className="scale-90 scale-x-75 active:scale-50 group-hover:opacity-100 opacity-0 duration-300" />
              ) : (
                <FaPlay className="scale-90 active:scale-50 group-hover:opacity-100 opacity-0 duration-300" />
              )}
            </button>
            <button
              onClick={handleNext}
              className="duration-300 active:blur-sm"
            >
              <TbPlayerTrackNextFilled className="active:scale-50 group-hover:opacity-100 opacity-0 duration-300" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Music;
