"use client";

import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react";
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
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-md">
      {/* Apple Glass Floating Pill */}
      <div className="glass-dock rounded-[30px] p-3 sm:p-3.5 flex items-center justify-between space-x-3.5 shadow-2xl">
        
        {/* Left: Realistic Spinning Vinyl Record */}
        <div className="relative group shrink-0">
          <div
            className={`w-13 h-13 sm:w-14 sm:h-14 rounded-full overflow-hidden relative border border-white/30 shadow-xl ${
              isPlaying ? "animate-spin-slow" : ""
            }`}
          >
            {/* Vinyl Disc Realistic Grooves & Radial Texture */}
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,#1e1e2a_0%,#09090e_35%,#181826_50%,#050508_68%,#161622_85%,#000000_100%)]">
              {/* Specular Reflective Light Arc */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/20 to-transparent pointer-events-none" />
            </div>

            {/* Inner Album Label Sticker Artwork */}
            <div className="absolute inset-2.5 rounded-full overflow-hidden border border-white/25 shadow-inner">
              <Image
                src={currentTrack.thumbnail || "/default_bg.jpg"}
                alt={currentTrack.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Center Vinyl Spindle Hole */}
            <div className="absolute inset-0 m-auto w-3.5 h-3.5 rounded-full bg-neutral-900 border border-white/40 z-10 flex items-center justify-center shadow-inner">
              <div className="w-1 h-1 rounded-full bg-white/90" />
            </div>
          </div>

          {/* Ambient Reactive Glow */}
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-amber-500/30 to-cyan-500/30 blur-md -z-10 opacity-70 group-hover:opacity-100 transition-opacity" />
        </div>

        {/* Middle: Track Title, Artist & Progress Bar */}
        <div className="flex-1 min-w-0 flex flex-col justify-center space-y-1">
          <div className="flex items-center justify-between pr-1">
            <div className="min-w-0 pr-2">
              <h3 className="text-xs sm:text-sm font-semibold text-white truncate leading-tight tracking-wide">
                {currentTrack.title}
              </h3>
              <p className="text-[11px] text-white/60 truncate font-normal">
                {currentTrack.artist}
              </p>
            </div>
            <span className="text-[10px] sm:text-[11px] font-mono text-white/70 shrink-0">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          {/* Interactive Seek Bar */}
          <div className="relative flex items-center cursor-pointer py-1">
            <input
              type="range"
              min={0}
              max={duration || 100}
              value={currentTime || 0}
              onChange={(e) => onSeek(Number(e.target.value))}
              className="slider-seek w-full accent-white cursor-pointer z-10"
            />
            <div
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-white rounded-full pointer-events-none"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Right: Controls (Previous/Back, Play/Pause, Next, Mute) */}
        <div className="flex items-center space-x-1 sm:space-x-1.5 shrink-0">
          {/* Previous Track Button */}
          <button
            onClick={onPrevTrack}
            className="p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
            title="Previous Track"
          >
            <SkipBack className="w-4 h-4 fill-current" />
          </button>

          {/* Play / Pause Circular White Button */}
          <button
            onClick={onPlayPause}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-black flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-transform cursor-pointer"
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-current text-black" />
            ) : (
              <Play className="w-5 h-5 fill-current text-black ml-0.5" />
            )}
          </button>

          {/* Next Track Button */}
          <button
            onClick={onNextTrack}
            className="p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
            title="Next Track"
          >
            <SkipForward className="w-4 h-4 fill-current" />
          </button>

          {/* Mute / Unmute Button */}
          <button
            onClick={onToggleMute}
            className="p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-red-400" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
