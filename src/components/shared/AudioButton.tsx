"use client";

import { useAudio } from "@/hooks/useAudio";
import { LoadingSpinner } from "./LoadingSpinner";

interface AudioButtonProps {
  text: string;
  compact?: boolean;
  className?: string;
  useBrowserTTS?: boolean;
}

export function AudioButton({ text, compact = false, className = "", useBrowserTTS = false }: AudioButtonProps) {
  const { play, isLoading, isPlaying } = useAudio();

  const handleClick = () => {
    if (useBrowserTTS) {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "ja-JP";
        utterance.rate = 0.7;
        window.speechSynthesis.speak(utterance);
      }
      return;
    }
    play(text);
  };

  if (compact) {
    return (
      <button
        onClick={handleClick}
        disabled={!useBrowserTTS && isLoading}
        className={`relative flex items-center justify-center w-10 h-10 rounded-full transition-all ${
          isPlaying && !useBrowserTTS
            ? "bg-[var(--color-primary)] text-white scale-110"
            : "bg-[var(--color-primary)]/15 text-[var(--color-primary)] hover:bg-[var(--color-primary)]/25"
        } disabled:opacity-50 ${className}`}
        aria-label={isPlaying ? "Playing audio" : "Play audio"}
      >
        {!useBrowserTTS && isLoading ? (
          <LoadingSpinner size="sm" />
        ) : (
          <span className="text-base leading-none">{!useBrowserTTS && isPlaying ? "⏸" : "▶"}</span>
        )}
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      disabled={!useBrowserTTS && isLoading}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
        isPlaying && !useBrowserTTS
          ? "bg-[var(--color-primary)] text-white scale-[1.02]"
          : "bg-[var(--color-primary)]/15 text-[var(--color-primary)] hover:bg-[var(--color-primary)]/25"
      } disabled:opacity-50 ${className}`}
    >
      {!useBrowserTTS && isLoading ? (
        <>
          <LoadingSpinner size="sm" />
          Loading...
        </>
      ) : (
        <>
          <span>{!useBrowserTTS && isPlaying ? "⏸" : "▶"}</span>
          {!useBrowserTTS && isPlaying ? "Playing..." : "Play Slow"}
        </>
      )}
    </button>
  );
}
