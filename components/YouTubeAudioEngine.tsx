"use client";

import { useEffect, useRef, useImperativeHandle, forwardRef } from "react";

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

export interface YouTubeEngineRef {
  play: () => void;
  pause: () => void;
  seekTo: (seconds: number) => void;
  setMuted: (muted: boolean) => void;
  nextVideo: () => void;
  previousVideo: () => void;
}

interface YouTubeAudioEngineProps {
  playlistId: string;
  isPlaying: boolean;
  isMuted: boolean;
  onStateChange: (state: number) => void;
  onTimeUpdate: (currentTime: number, duration: number) => void;
  onTrackEnded: () => void;
  onPlaylistTrackChange?: (videoData: any) => void;
}

const YouTubeAudioEngine = forwardRef<YouTubeEngineRef, YouTubeAudioEngineProps>(
  (
    {
      playlistId = "PLB8a_yy0SUuw",
      isPlaying,
      isMuted,
      onStateChange,
      onTimeUpdate,
      onTrackEnded,
      onPlaylistTrackChange,
    },
    ref
  ) => {
    const playerRef = useRef<any>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const timeIntervalRef = useRef<NodeJS.Timeout | null>(null);

    useImperativeHandle(ref, () => ({
      play: () => {
        if (playerRef.current && typeof playerRef.current.playVideo === "function") {
          playerRef.current.playVideo();
        }
      },
      pause: () => {
        if (playerRef.current && typeof playerRef.current.pauseVideo === "function") {
          playerRef.current.pauseVideo();
        }
      },
      seekTo: (seconds: number) => {
        if (playerRef.current && typeof playerRef.current.seekTo === "function") {
          playerRef.current.seekTo(seconds, true);
        }
      },
      setMuted: (muted: boolean) => {
        if (playerRef.current) {
          if (muted && typeof playerRef.current.mute === "function") {
            playerRef.current.mute();
          } else if (!muted && typeof playerRef.current.unMute === "function") {
            playerRef.current.unMute();
          }
        }
      },
      nextVideo: () => {
        if (playerRef.current && typeof playerRef.current.nextVideo === "function") {
          playerRef.current.nextVideo();
        }
      },
      previousVideo: () => {
        if (playerRef.current && typeof playerRef.current.previousVideo === "function") {
          playerRef.current.previousVideo();
        }
      },
    }));


    useEffect(() => {
      const initPlayer = () => {
        if (!containerRef.current || playerRef.current) return;

        playerRef.current = new window.YT.Player(containerRef.current, {
          height: "1",
          width: "1",
          playerVars: {
            listType: "playlist",
            list: playlistId,
            autoplay: isPlaying ? 1 : 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            modestbranding: 1,
            rel: 0,
            playsinline: 1,
          },
          events: {
            onReady: (event: any) => {
              if (isMuted) {
                event.target.mute();
              } else {
                event.target.unMute();
              }
              if (isPlaying) {
                event.target.playVideo();
              }
            },
            onStateChange: (event: any) => {
              onStateChange(event.data);
              if (
                event.data === 1 &&
                playerRef.current &&
                typeof playerRef.current.getVideoData === "function"
              ) {
                const data = playerRef.current.getVideoData();
                if (data && onPlaylistTrackChange) {
                  onPlaylistTrackChange(data);
                }
              }
              if (event.data === 0) {
                onTrackEnded();
              }
            },
          },
        });
      };

      if (window.YT && window.YT.Player) {
        initPlayer();
      } else {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        const firstScriptTag = document.getElementsByTagName("script")[0];
        firstScriptTag?.parentNode?.insertBefore(tag, firstScriptTag);

        window.onYouTubeIframeAPIReady = () => {
          initPlayer();
        };
      }

      return () => {
        if (timeIntervalRef.current) {
          clearInterval(timeIntervalRef.current);
        }
      };
    }, []);

    // Sync Play / Pause
    useEffect(() => {
      if (!playerRef.current) return;
      if (isPlaying && typeof playerRef.current.playVideo === "function") {
        playerRef.current.playVideo();
      } else if (!isPlaying && typeof playerRef.current.pauseVideo === "function") {
        playerRef.current.pauseVideo();
      }
    }, [isPlaying]);

    // Sync Mute
    useEffect(() => {
      if (!playerRef.current) return;
      if (isMuted && typeof playerRef.current.mute === "function") {
        playerRef.current.mute();
      } else if (!isMuted && typeof playerRef.current.unMute === "function") {
        playerRef.current.unMute();
      }
    }, [isMuted]);

    // Time update listener
    useEffect(() => {
      timeIntervalRef.current = setInterval(() => {
        if (playerRef.current && typeof playerRef.current.getCurrentTime === "function") {
          const currentTime = playerRef.current.getCurrentTime() || 0;
          const duration = playerRef.current.getDuration() || 0;
          onTimeUpdate(currentTime, duration);
        }
      }, 500);

      return () => {
        if (timeIntervalRef.current) {
          clearInterval(timeIntervalRef.current);
        }
      };
    }, [onTimeUpdate]);

    return (
      <div className="fixed -top-[9999px] -left-[9999px] opacity-0 pointer-events-none aria-hidden">
        <div ref={containerRef} id="yt-player-instance" />
      </div>
    );
  }
);

YouTubeAudioEngine.displayName = "YouTubeAudioEngine";
export default YouTubeAudioEngine;
