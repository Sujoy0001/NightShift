"use client";

import { useState, useEffect, useRef } from "react";
import { X, CloudRain, Flame, Coffee, Keyboard, Waves, Volume2 } from "lucide-react";

interface AmbienceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AmbienceModal({ isOpen, onClose }: AmbienceModalProps) {
  const [rainVol, setRainVol] = useState(0);
  const [cafeVol, setCafeVol] = useState(0);
  const [fireVol, setFireVol] = useState(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const rainGainRef = useRef<GainNode | null>(null);
  const fireGainRef = useRef<GainNode | null>(null);

  // Initialize Web Audio API synth generators for ambient sounds
  useEffect(() => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      // Rain Generator (Filtered Pink Noise)
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        output[i] *= 0.11;
        b6 = white * 0.115926;
      }

      const rainSource = ctx.createBufferSource();
      rainSource.buffer = noiseBuffer;
      rainSource.loop = true;

      const rainFilter = ctx.createBiquadFilter();
      rainFilter.type = "lowpass";
      rainFilter.frequency.value = 1000;

      const rainGain = ctx.createGain();
      rainGain.gain.value = 0;
      rainGainRef.current = rainGain;

      rainSource.connect(rainFilter);
      rainFilter.connect(rainGain);
      rainGain.connect(ctx.destination);
      rainSource.start();

      // Fireplace Crackle Generator
      const fireGain = ctx.createGain();
      fireGain.gain.value = 0;
      fireGainRef.current = fireGain;
      
      const fireFilter = ctx.createBiquadFilter();
      fireFilter.type = "bandpass";
      fireFilter.frequency.value = 400;
      fireSourceToGain(ctx, fireGain);

    } catch (e) {
      console.warn("Web Audio API not supported");
    }

    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  function fireSourceToGain(ctx: AudioContext, gain: GainNode) {
    const bufferSize = ctx.sampleRate;
    const buf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.05;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    src.connect(gain);
    gain.connect(ctx.destination);
    src.start();
  }

  // Update gains
  useEffect(() => {
    if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }
    if (rainGainRef.current) {
      rainGainRef.current.gain.setTargetAtTime(rainVol, audioCtxRef.current?.currentTime || 0, 0.1);
    }
  }, [rainVol]);

  useEffect(() => {
    if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }
    if (fireGainRef.current) {
      fireGainRef.current.gain.setTargetAtTime(fireVol * 0.3, audioCtxRef.current?.currentTime || 0, 0.1);
    }
  }, [fireVol]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="glass-panel w-full max-w-sm rounded-3xl p-6 relative flex flex-col space-y-4 border border-white/15 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center space-x-2">
            <Volume2 className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-bold text-white tracking-wide">Ambient Noise Mixer</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-white/60 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sliders */}
        <div className="space-y-4">
          {/* Rain */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-white/80">
              <span className="flex items-center space-x-1.5">
                <CloudRain className="w-4 h-4 text-cyan-400" />
                <span>Night Rain</span>
              </span>
              <span className="font-mono text-cyan-400">{Math.round(rainVol * 100)}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={rainVol}
              onChange={(e) => setRainVol(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          {/* Fireplace */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-white/80">
              <span className="flex items-center space-x-1.5">
                <Flame className="w-4 h-4 text-amber-500" />
                <span>Cozy Fireplace</span>
              </span>
              <span className="font-mono text-amber-400">{Math.round(fireVol * 100)}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={fireVol}
              onChange={(e) => setFireVol(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
