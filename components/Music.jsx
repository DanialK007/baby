"use client";
import React from "react";
import { useState, useRef, useEffect } from "react";
import { FaPlay, FaPause } from "react-icons/fa";
import { TbPlayerTrackNextFilled } from "react-icons/tb";
import songs from "./Songs";

function Music() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [listOpen, setListOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0); // Store the current time
  const [shouldReset, setShouldReset] = useState(false); // Flag to reset the song
  const [isChanging, setIsChanging] = useState(false); // Flag to trigger blur effect
  const audioRef = useRef(null);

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
    setIsChanging(true); // Trigger the blur effect
    setTimeout(() => {
      setShouldReset(true); // Set the flag to reset the song
      setCurrentSongIndex((prev) => (prev + 1) % songs.length);
      setIsPlaying(true); // Auto-play the next song from the start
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
    if (listOpen) {
      document.body.style.overflow = "hidden"; // Prevent scrolling
    } else {
      document.body.style.overflow = ""; // Re-enable scrolling
    }
  
    // Cleanup on unmount to avoid side effects
    return () => {
      document.body.style.overflow = ""; 
    };
  }, [listOpen]);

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
        className={`fixed inset-0 bg-black/60 p-10 z-[60] flex items-center justify-center duration-1000 ease-out ${
          listOpen
            ? "backdrop-blur-xl opacity-100"
            : "opacity-0 backdrop-blur-none pointer-events-none"
        }`}
        onClick={(e) => {
          // Check if the click is on the background (not on the modal content)
          if (e.target === e.currentTarget) {
            setListOpen(false); // Close the playlist
          }
        }}
      >
        <div className={`w-full lg:max-w-2xl bg-black/50 rounded-[1.65rem] grid lg:grid-cols-2 overflow-hidden duration-700 ease-out ${listOpen ? "" : "blur-xl scale-75"}`}>
          <div className="p-5">
            <img
              src={songs[currentSongIndex].img}
              alt={songs[currentSongIndex].title}
              className={`w-full rounded-3xl duration-500 ${
                isPlaying ? "" : "scale-90"
              }
              ${isChanging ? "scale-95 blur-sm" : ""}`}
            />
            <div className="text-white pt-4">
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
                      songs[currentSongIndex].artist.length > 15
                        ? "marquee 5s linear infinite"
                        : "none",
                  }}
                >
                  {songs[currentSongIndex].artist}
                </div>
              </div>
            </div>
            <div className="pt-4 text-5xl lg:text-4xl flex justify-center gap-5">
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
          </div>
          <div className="relative py-3 lg:py-5 bg-black overflow-hidden">
            <div className="h-44 py-2 lg:h-[27rem] overflow-y-auto">
              <div className="absolute z-10 top-3 lg:top-5 left-0 w-full h-8 bg-gradient-to-b from-black -translate-y-1"></div>
              <div className="absolute z-10 bottom-3 lg:bottom-5 left-0 w-full h-8 bg-gradient-to-t from-black translate-y-1"></div>
              {songs.map((song, index) => (
                <div
                  key={index}
                  className={`relative flex items-center gap-2 py-3 px-5 cursor-pointer text-neutral-500 hover:bg-neutral-900 hover:text-white duration-300 ${
                    index === currentSongIndex ? "bg-neutral-900 text-white pointer-events-none" : ""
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
                    className={`absolute scale-75 top-0 right-4 flex items-center justify-center duration-500 h-full w-10 ${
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
                    className="w-10 h-10 rounded-full me-1"
                  />
                  <span>{song.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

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
                  setListOpen(!listOpen);
                }}
                className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 hover:opacity-100 duration-300 pointer-events-none group-hover:pointer-events-auto"
              >
                <img
                  src="/img/airdrop.png"
                  alt=""
                  className={`size-full brightness-0 invert duration-300 p-1 ${
                    listOpen ? "scale-75" : ""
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
