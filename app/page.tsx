"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import TopBar from "@/components/TopBar";
import HeroTitle from "@/components/HeroTitle";
import GlassMusicPlayer, { Track } from "@/components/GlassMusicPlayer";
import YouTubeAudioEngine, { YouTubeEngineRef } from "@/components/YouTubeAudioEngine";
import WallpaperModal from "@/components/WallpaperModal";
import AmbienceModal from "@/components/AmbienceModal";

const USER_PLAYLIST_ID = "PLB8a_yy0SUuw";

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Background artwork theme state
  const [currentBg, setCurrentBg] = useState("/wb1.jpg");

  // Modals state
  const [isWallpaperOpen, setIsWallpaperOpen] = useState(false);
  const [isAmbienceOpen, setIsAmbienceOpen] = useState(false);

  // Active track info synced live from YouTube Music playlist
  const [activeTrackInfo, setActiveTrackInfo] = useState<Track>({
    id: "5qap5aO4i9A",
    title: "Mujhse Mohabbat Ka Izhaar Karta",
    artist: "Satrang Music Official",
    thumbnail: "/bg2.jpg",
  });

  const engineRef = useRef<YouTubeEngineRef>(null);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handlePrevTrack = () => {
    if (engineRef.current) {
      engineRef.current.previousVideo();
    }
    setIsPlaying(true);
  };

  const handleNextTrack = () => {
    if (engineRef.current) {
      engineRef.current.nextVideo();
    }
    setIsPlaying(true);
  };

  const handleToggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleSeek = (seconds: number) => {
    setCurrentTime(seconds);
    if (engineRef.current) {
      engineRef.current.seekTo(seconds);
    }
  };

  const handlePlaylistTrackChange = (videoData: any) => {
    if (videoData && videoData.title) {
      setActiveTrackInfo({
        id: videoData.video_id || "",
        title: videoData.title,
        artist: videoData.author || "YouTube Music",
        thumbnail: videoData.video_id
          ? `https://img.youtube.com/vi/${videoData.video_id}/hqdefault.jpg`
          : "/bg2.jpg",
      });
    }
  };

  return (
    <main className="relative w-screen h-screen overflow-hidden select-none bg-black">
      {/* Full-Screen Art Background Artwork */}
      <div className="absolute inset-0 z-0">
        <Image
          src={currentBg}
          alt="NightShift Background Artwork"
          fill
          priority
          className="object-cover object-center transition-all duration-700"
        />
      </div>

      {/* Top Left Glass Action Buttons & Controls */}
      <TopBar
        onOpenWallpaperModal={() => setIsWallpaperOpen(true)}
        onOpenAmbienceModal={() => setIsAmbienceOpen(true)}
      />

      {/* Center Section: Liquid Glass Clock (09:12:25) + Main Text "नाइटशिफ्ट" */}
      <HeroTitle />

      {/* Bottom Apple Glass Music Dock */}
      <GlassMusicPlayer
        currentTrack={activeTrackInfo}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        isMuted={isMuted}
        onPlayPause={handlePlayPause}
        onPrevTrack={handlePrevTrack}
        onNextTrack={handleNextTrack}
        onSeek={handleSeek}
        onToggleMute={handleToggleMute}
      />


      {/* YouTube Audio Engine streaming playlist PLB8a_yy0SUuw */}
      <YouTubeAudioEngine
        ref={engineRef}
        playlistId={USER_PLAYLIST_ID}
        isPlaying={isPlaying}
        isMuted={isMuted}
        onStateChange={(state) => {
          if (state === 1) setIsPlaying(true);
          if (state === 2) setIsPlaying(false);
        }}
        onTimeUpdate={(time, dur) => {
          if (time > 0) setCurrentTime(time);
          if (dur > 0) setDuration(dur);
        }}
        onTrackEnded={handleNextTrack}
        onPlaylistTrackChange={handlePlaylistTrackChange}
      />

      {/* Wallpaper Themes Modal with 10 Presets */}
      <WallpaperModal
        isOpen={isWallpaperOpen}
        onClose={() => setIsWallpaperOpen(false)}
        currentBg={currentBg}
        onSelectBg={setCurrentBg}
      />

      {/* Ambience Sounds Mixer Modal */}
      <AmbienceModal
        isOpen={isAmbienceOpen}
        onClose={() => setIsAmbienceOpen(false)}
      />
    </main>
  );
}

