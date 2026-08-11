"use client";

export default function HeroTitle() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 px-4 text-center pb-16 sm:pb-24">
      <h1 className="animate-slide-up text-6xl sm:text-8xl md:text-[115px] font-extrabold font-latenight text-white text-glow leading-[0.9] select-none drop-shadow-2xl flex flex-col items-center justify-center -translate-y-6">
        <span>latenight</span>
        <span>coding</span>
      </h1>
    </div>
  );
}
