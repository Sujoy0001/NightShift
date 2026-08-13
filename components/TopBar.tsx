"use client";

import { useState, useEffect } from "react";
import { Sparkles, Volume2, Maximize2, Minimize2 } from "lucide-react";

interface TopBarProps {
  onOpenWallpaperModal: () => void;
  onOpenAmbienceModal: () => void;
}

export default function TopBar({ onOpenWallpaperModal, onOpenAmbienceModal }: TopBarProps) {
  const [timeString, setTimeString] = useState<string>("");
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).toLowerCase()
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
        setIsFullscreen(false);
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-5 sm:px-8 py-5 select-none pointer-events-none">
      
      {/* Top-Left: Live Clock */}
      <div className="pointer-events-auto text-sm font-medium tabular-nums text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
        {timeString || "9:31:04 pm"}
      </div>

      {/* Top-Right: Glass Action Pills */}
      <div className="pointer-events-auto flex items-center gap-2">
        {/* Ambience Mixer Button */}
        <button
          onClick={onOpenAmbienceModal}
          className="group/pill flex items-center gap-2 rounded-full text-xs font-medium text-white px-3 py-2 bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-xl transition hover:opacity-90 active:scale-95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)] cursor-pointer"
          title="Ambient Sounds"
        >
          <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
          <span>Ambience</span>
        </button>

        {/* Themes Wallpaper Button */}
        <button
          onClick={onOpenWallpaperModal}
          className="group/pill flex items-center gap-2 rounded-full text-xs font-medium text-white px-3 py-2 bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-xl transition hover:opacity-90 active:scale-95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)] cursor-pointer"
          title="12 Wallpapers"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Themes</span>
        </button>

        {/* Fullscreen Button */}
        <button
          onClick={toggleFullscreen}
          className="flex items-center justify-center p-2 rounded-full text-white bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-xl transition active:scale-95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)] cursor-pointer"
          title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
        >
          {isFullscreen ? (
            <Minimize2 className="w-3.5 h-3.5 text-white" />
          ) : (
            <Maximize2 className="w-3.5 h-3.5 text-white" />
          )}
        </button>
      </div>

    </header>
  );
}
