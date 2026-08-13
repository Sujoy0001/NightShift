"use client";

export default function HeroTitle() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 px-6 text-center">
      <div className="mt-[-4vh] sm:mt-[-6vh] mb-50 flex flex-col items-center select-none animate-slide-up">
        {/* Large Bold Main Title in Hindi - "नाइटशिफ्ट" */}
        <h1 className="text-7xl sm:text-9xl md:text-[145px] lg:text-[170px] font-hindi text-white leading-[0.9] tracking-normal drop-shadow-[0_8px_32px_rgba(0,0,0,0.7)]">
          नाइटशिफ्ट
        </h1>
      </div>
    </div>
  );
}
