"use client";

import { useState, useEffect } from "react";

export default function LiquidGlassClock() {
  const [time, setTime] = useState<{
    hours: string;
    minutes: string;
    seconds: string;
    ampm: string;
    day: string;
    date: string;
  } | null>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let rawHours = now.getHours();
      const ampm = rawHours >= 12 ? "PM" : "AM";
      rawHours = rawHours % 12 || 12;

      const hours = rawHours.toString().padStart(2, "0");
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const seconds = now.getSeconds().toString().padStart(2, "0");

      const day = now.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase();
      const date = now.toLocaleDateString("en-US", { month: "short", day: "numeric" });

      setTime({ hours, minutes, seconds, ampm, day, date });
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!time) return null;

  return (
    <div className="flex flex-col items-center select-none group">
      {/* Date & AM/PM Floating Badge in White */}
      <div className="flex items-center space-x-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/25 backdrop-blur-md shadow-lg mb-2 hover:bg-white/15 transition-all">
        <span className="text-[10px] sm:text-xs font-bold tracking-widest text-white/90">
          {time.day}
        </span>
        <span className="text-white/40">•</span>
        <span className="text-[10px] sm:text-xs font-semibold text-white/80 tracking-wide">
          {time.date}
        </span>
        <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded-md bg-white/20 text-white ml-1">
          {time.ampm}
        </span>
      </div>

      {/* Single Horizontal Row Liquid Glass Clock Digits in Crisp Pure White */}
      <div className="flex items-center space-x-2 sm:space-x-4 font-clock font-black text-white leading-none">
        
        {/* Hours (09) */}
        <span className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter drop-shadow-[0_10px_35px_rgba(0,0,0,0.9)] text-white">
          {time.hours}
        </span>

        {/* Glass Colon Divider */}
        <span className="text-4xl sm:text-6xl md:text-7xl text-white/80 font-bold animate-pulse drop-shadow-[0_0_15px_rgba(255,255,255,0.6)]">
          :
        </span>

        {/* Minutes (18) */}
        <span className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter drop-shadow-[0_10px_35px_rgba(0,0,0,0.9)] text-white">
          {time.minutes}
        </span>

        {/* Glass Colon Divider */}
        <span className="text-4xl sm:text-6xl md:text-7xl text-white/80 font-bold animate-pulse drop-shadow-[0_0_15px_rgba(255,255,255,0.6)]">
          :
        </span>

        {/* Seconds (11) */}
        <span className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter drop-shadow-[0_10px_35px_rgba(0,0,0,0.9)] text-white">
          {time.seconds}
        </span>

      </div>
    </div>
  );
}
