"use client";

import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Music2 } from "lucide-react";
import Image from "next/image";

export interface Track {
  id: string;
  title: string;
  artist: string;
  thumbnail: string;
}

interface GlassMusicPlayerProps {
  currentTrack: Track;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  isMuted: boolean;
  onPlayPause: () => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
  onSeek: (time: number) => void;
  onToggleMute: () => void;
}

export default function GlassMusicPlayer({
  currentTrack,
  isPlaying,
  currentTime,
  duration,
  isMuted,
  onPlayPause,
  onPrevTrack,
  onNextTrack,
  onSeek,
  onToggleMute,
}: GlassMusicPlayerProps) {
  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return "0:00";
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed bottom-[6vh] sm:bottom-[8vh] left-1/2 -translate-x-1/2 z-40 w-full max-w-xl px-4 sm:px-6 select-none">
      {/* saloon.wtf Floating Glass Pill Music Dock */}
      <div className="group relative flex items-center gap-3.5 sm:gap-4 rounded-full p-2.5 sm:p-3 pr-4 sm:pr-5 bg-white/10 backdrop-blur-2xl backdrop-saturate-150 border border-white/20 shadow-[0_8px_40px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.25)]">
        
        {/* Left: Full Round Circular Album Cover Artwork Image */}
        <div className="relative h-16 w-16 sm:h-20 sm:w-20 shrink-0">
          <div
            className={`h-full w-full overflow-hidden rounded-full shadow-lg ring-1 ring-white/25 border border-white/25 relative transition-transform duration-300 group-hover:scale-105 ${
              isPlaying ? "animate-spin-slow" : ""
            }`}
            style={{ animationPlayState: isPlaying ? "running" : "paused" }}
          >
            <Image
              src={currentTrack.thumbnail || "/default_disk.svg"}
              alt={currentTrack.title}
              fill
              className="h-full w-full object-cover"
            />
            
            {/* Glossy Polish Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/30 pointer-events-none" />

            {isPlaying && (
              <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px] flex items-center justify-center">
                <Music2 className="w-5 h-5 text-amber-300 animate-pulse" />
              </div>
            )}
          </div>
          
          {/* Ambient Glow behind image */}
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-amber-500/30 to-purple-500/30 blur-md -z-10 opacity-70" />
        </div>

        {/* Middle: Title, Artist & Progress Bar */}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm sm:text-[15px] font-semibold text-white drop-shadow-sm leading-tight">
            {currentTrack.title}
          </p>
          <p className="truncate text-xs sm:text-[13px] text-white/70 mt-0.5 font-normal">
            {currentTrack.artist}
          </p>

          {/* Interactive Seek Bar */}
          <div className="mt-1.5 sm:mt-2">
            <div className="group/bar relative h-3.5 w-full cursor-pointer flex items-center">
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={currentTime || 0}
                onChange={(e) => onSeek(Number(e.target.value))}
                className="slider-seek w-full accent-white cursor-pointer z-10 opacity-0"
              />
              <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-white/20 pointer-events-none">
                <div
                  className="h-full rounded-full bg-white/90"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div
                className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-0 shadow transition-opacity group-hover/bar:opacity-100 pointer-events-none"
                style={{ left: `${progressPercent}%` }}
              />
            </div>
            <div className="mt-0.5 text-left text-[11px] tabular-nums text-white/60 font-mono">
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>
          </div>
        </div>

        {/* Right: Controls (Previous, Play/Pause, Next, Mute) */}
        <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
          <button
            type="button"
            onClick={onPrevTrack}
            className="grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white active:scale-95 cursor-pointer"
            title="Previous track"
          >
            <SkipBack className="w-4 h-4 fill-current" />
          </button>

          <button
            type="button"
            onClick={onPlayPause}
            className="grid h-10 w-10 sm:h-11 sm:w-11 place-items-center rounded-full bg-white text-black shadow-lg transition hover:scale-105 active:scale-95 cursor-pointer border border-white/40"
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-current text-black" />
            ) : (
              <Play className="w-5 h-5 fill-current text-black ml-0.5" />
            )}
          </button>

          <button
            type="button"
            onClick={onNextTrack}
            className="grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white active:scale-95 cursor-pointer"
            title="Next track"
          >
            <SkipForward className="w-4 h-4 fill-current" />
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            className="grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white active:scale-95 cursor-pointer"
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-rose-400" />
            ) : (
              <Volume2 className="w-4 h-4 text-white" />
            )}
          </button>
        </div>

      </div>
    </div>
  );
}
