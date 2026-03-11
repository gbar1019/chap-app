"use client";

import { useState, useRef, useCallback } from "react";

const audioCache = new Map<string, string>();

export function useAudio() {
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  }, []);

  const play = useCallback(
    async (text: string) => {
      if (!text) return;

      if (isPlaying) {
        stop();
        return;
      }

      const cacheKey = text.toLowerCase().trim();
      let blobUrl = audioCache.get(cacheKey);

      if (!blobUrl) {
        setIsLoading(true);
        try {
          const res = await fetch("/api/tts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text }),
          });

          if (!res.ok) throw new Error("TTS request failed");

          const blob = await res.blob();
          blobUrl = URL.createObjectURL(blob);
          audioCache.set(cacheKey, blobUrl);
        } catch (error) {
          console.error("Audio fetch error:", error);
          setIsLoading(false);
          return;
        }
        setIsLoading(false);
      }

      const audio = new Audio(blobUrl);
      audioRef.current = audio;
      setIsPlaying(true);

      audio.onended = () => setIsPlaying(false);
      audio.onerror = () => setIsPlaying(false);

      audio.play().catch(() => setIsPlaying(false));
    },
    [isPlaying, stop]
  );

  return { play, stop, isLoading, isPlaying };
}
