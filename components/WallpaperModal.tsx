"use client";

import { useState, useRef } from "react";
import { X, Image as ImageIcon, Check, Upload, Link, Sparkles } from "lucide-react";
import Image from "next/image";

interface WallpaperModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentBg: string;
  onSelectBg: (url: string) => void;
}

const PRESET_WALLPAPERS = [
  {
    id: "default_bg",
    name: "Cozy Night Setup (Default)",
    url: "/default_bg.jpg",
  },
  {
    id: "bg1",
    name: "Dark Minimalist Glow",
    url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1920&auto=format&fit=crop",
  },
  {
    id: "bg2",
    name: "Rainy Tokyo Night",
    url: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1920&auto=format&fit=crop",
  },
  {
    id: "bg3",
    name: "Milky Way Night Sky",
    url: "https://images.unsplash.com/photo-1538370965046-79c0d6907d47?q=80&w=1920&auto=format&fit=crop",
  },
  {
    id: "bg4",
    name: "Neon City Lights",
    url: "https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=1920&auto=format&fit=crop",
  },
  {
    id: "bg5",
    name: "Cozy Coding Desk",
    url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1920&auto=format&fit=crop",
  },

];

export default function WallpaperModal({
  isOpen,
  onClose,
  currentBg,
  onSelectBg,
}: WallpaperModalProps) {
  const [customUrl, setCustomUrl] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetUrl = previewUrl || customUrl.trim();
    if (targetUrl) {
      onSelectBg(targetUrl);
      setCustomUrl("");
      setPreviewUrl(null);
      onClose();
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const base64Data = event.target.result as string;
          setPreviewUrl(base64Data);
          setCustomUrl("");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-md animate-fade-in">
      <div className="glass-panel w-full max-w-lg rounded-3xl p-6 relative flex flex-col space-y-4 border border-white/15 shadow-2xl max-h-[90vh] overflow-y-auto custom-scrollbar">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-amber-400/20 text-amber-400">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-wide">Wallpaper Themes</h3>
              <p className="text-xs text-white/60">Select real photography themes or upload your custom image</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Gallery Grid */}
        <div className="space-y-2">
          <h4 className="text-xs uppercase font-semibold text-white/50 tracking-wider">Curated Themes</h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {PRESET_WALLPAPERS.map((wp) => {
              const isSelected = currentBg === wp.url;
              return (
                <div
                  key={wp.id}
                  onClick={() => {
                    onSelectBg(wp.url);
                    onClose();
                  }}
                  className={`relative aspect-video rounded-2xl overflow-hidden cursor-pointer border-2 transition-all group ${
                    isSelected
                      ? "border-amber-400 ring-4 ring-amber-400/20 scale-105"
                      : "border-white/10 hover:border-white/35"
                  }`}
                >
                  <Image
                    src={wp.url}
                    alt={wp.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-2">
                    <span className="text-[10px] font-semibold text-white truncate">{wp.name}</span>
                  </div>
                  {isSelected && (
                    <div className="absolute top-2 right-2 p-1 bg-amber-400 text-black rounded-full shadow-md">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Custom Image Section */}
        <div className="pt-3 border-t border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs uppercase font-semibold text-white/70 tracking-wider flex items-center space-x-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Custom Image & Upload</span>
            </h4>
          </div>

          <form onSubmit={handleCustomSubmit} className="space-y-3">
            <div className="flex space-x-2">
              <div className="relative flex-1">
                <Link className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Paste Image URL (https://...)"
                  value={customUrl}
                  onChange={(e) => {
                    setCustomUrl(e.target.value);
                    setPreviewUrl(null);
                  }}
                  className="w-full bg-white/5 border border-white/15 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-white/40 focus:outline-none focus:border-amber-400"
                />
              </div>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-xl text-xs font-medium flex items-center space-x-1.5 cursor-pointer transition-all shrink-0"
                title="Upload image from computer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Upload</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>

            {(previewUrl || customUrl.trim()) && (
              <div className="flex items-center space-x-3 p-2 bg-white/5 border border-white/15 rounded-2xl">
                <div className="relative w-16 h-10 rounded-lg overflow-hidden shrink-0 border border-white/20">
                  <Image
                    src={previewUrl || customUrl.trim()}
                    alt="Preview"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-white truncate">Image Ready</p>
                  <p className="text-[10px] text-white/60">Click Apply to set as background</p>
                </div>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-amber-400 hover:bg-amber-300 text-black font-bold rounded-xl text-xs cursor-pointer shadow-md transition-all"
                >
                  Apply
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
