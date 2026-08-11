"use client";

import { useState, useEffect } from "react";
import { Volume2, Image as ImageIcon } from "lucide-react";

interface TopBarProps {
  onOpenWallpaperModal: () => void;
  onOpenAmbienceModal: () => void;
}

export default function TopBar({ onOpenWallpaperModal, onOpenAmbienceModal }: TopBarProps) {
  const [timeString, setTimeString] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).toLowerCase()
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-5 text-sm select-none">
      {/* Left: Live Time Clock */}
      <div className="flex items-center space-x-2">
        <span className="font-semibold text-white/90 text-base tracking-wide drop-shadow-md cursor-default">
          {timeString || "1:26 am"}
        </span>
      </div>

      {/* Right: Ambience Sound & Themes Switcher Buttons */}
      <div className="flex items-center space-x-2.5">
        {/* Ambience Mixer Button */}
        <button
          onClick={onOpenAmbienceModal}
          className="glass-pill px-3.5 py-1.5 rounded-full flex items-center space-x-1.5 text-xs font-medium text-white/90 hover:text-white transition-all hover:scale-105 cursor-pointer"
          title="Ambient Noise Generator (Rain / Fireplace)"
        >
          <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
          <span>Ambience</span>
        </button>

        {/* Wallpaper Themes Button */}
        <button
          onClick={onOpenWallpaperModal}
          className="glass-pill px-3.5 py-1.5 rounded-full flex items-center space-x-1.5 text-xs font-medium text-white/90 hover:text-white transition-all hover:scale-105 cursor-pointer"
          title="Switch Wallpapers"
        >
          <ImageIcon className="w-3.5 h-3.5 text-amber-400" />
          <span>Themes</span>
        </button>
      </div>
    </header>
  );
}
