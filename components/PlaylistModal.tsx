"use client";

import { useState } from "react";
import { X, Video, Plus, Play, Music, ExternalLink, Sparkles } from "lucide-react";
import Image from "next/image";
import { Track } from "./GlassMusicPlayer";

interface PlaylistModalProps {
  isOpen: boolean;
  onClose: () => void;
  playlist: Track[];
  currentTrackIndex: number;
  onSelectTrack: (index: number) => void;
  onAddCustomTrack: (urlOrId: string) => void;
}

export default function PlaylistModal({
  isOpen,
  onClose,
  playlist,
  currentTrackIndex,
  onSelectTrack,
  onAddCustomTrack,
}: PlaylistModalProps) {
  const [inputUrl, setInputUrl] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim()) return;
    try {
      onAddCustomTrack(inputUrl.trim());
      setInputUrl("");
      setErrorMsg("");
    } catch (err: any) {
      setErrorMsg("Invalid YouTube / YT Music URL");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in">
      <div className="glass-panel w-full max-w-lg rounded-3xl p-6 relative overflow-hidden flex flex-col max-h-[85vh] shadow-2xl border border-white/15">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-red-500/20 text-red-400">
              <Video className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-wide">YouTube Music Playlist</h2>
              <p className="text-xs text-white/60">Select a song or load custom YouTube links</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input Custom YT Link */}
        <form onSubmit={handleAdd} className="mt-4 flex flex-col space-y-2">
          <label className="text-xs text-white/70 font-medium">
            Paste YouTube / YT Music Playlist or Video Link
          </label>
          <div className="flex items-center space-x-2">
            <input
              type="text"
              placeholder="https://music.youtube.com/watch?v=..."
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              className="flex-1 bg-white/5 border border-white/15 rounded-xl px-3.5 py-2 text-xs text-white placeholder-white/40 focus:outline-none focus:border-red-500/60"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Load</span>
            </button>
          </div>
          {errorMsg && <p className="text-[11px] text-red-400">{errorMsg}</p>}
        </form>

        {/* Track List */}
        <div className="mt-5 overflow-y-auto space-y-2 pr-1 flex-1 custom-scrollbar">
          <h4 className="text-xs uppercase font-semibold text-white/50 tracking-wider mb-2">Current Queue</h4>
          {playlist.map((track, idx) => {
            const isCurrent = idx === currentTrackIndex;
            return (
              <div
                key={track.id + idx}
                onClick={() => {
                  onSelectTrack(idx);
                  onClose();
                }}
                className={`flex items-center justify-between p-2.5 rounded-2xl cursor-pointer transition-all ${
                  isCurrent
                    ? "bg-white/15 border border-white/30 shadow-md"
                    : "hover:bg-white/5 border border-transparent"
                }`}
              >
                <div className="flex items-center space-x-3 min-w-0">
                  <div className="relative w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-white/10">
                    <Image
                      src={track.thumbnail || "/bg1.jpg"}
                      alt={track.title}
                      fill
                      className="object-cover"
                    />
                    {isCurrent && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <Play className="w-4 h-4 fill-white text-white" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className={`text-xs font-semibold truncate ${isCurrent ? "text-red-400" : "text-white"}`}>
                      {track.title}
                    </p>
                    <p className="text-[11px] text-white/60 truncate">{track.artist}</p>
                  </div>
                </div>

                {isCurrent && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-500/20 text-red-300 font-medium">
                    Playing
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
