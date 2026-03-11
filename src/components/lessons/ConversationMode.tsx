"use client";

import { useState, useEffect, useRef, FormEvent, useCallback } from "react";
import { useChat } from "@/hooks/useChat";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { ChatBubble } from "./ChatBubble";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";

interface ConversationModeProps {
  lessonContext: string;
  onEnd: () => void;
}

export function ConversationMode({ lessonContext, onEnd }: ConversationModeProps) {
  const { messages, isLoading, error, sendMessage, startConversation } =
    useChat(lessonContext);
  const { isListening, transcript, isSupported, startListening, stopListening, resetTranscript } =
    useSpeechRecognition();
  const [input, setInput] = useState("");
  const [useTyping, setUseTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const lastMessageCount = useRef(0);

  useEffect(() => {
    if (!started.current) {
      started.current = true;
      startConversation();
    }
  }, [startConversation]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  const autoPlayTTS = useCallback((text: string) => {
    if (typeof window === "undefined") return;
    const fetchAndPlay = async () => {
      try {
        const res = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text }),
        });
        if (!res.ok) return;
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        audio.play().catch(() => {});
      } catch {
        // Silently fail — user can still tap play manually
      }
    };
    fetchAndPlay();
  }, []);

  useEffect(() => {
    if (messages.length > lastMessageCount.current) {
      const latest = messages[messages.length - 1];
      if (latest?.role === "assistant" && latest.romaji) {
        autoPlayTTS(latest.romaji);
      }
      lastMessageCount.current = messages.length;
    }
  }, [messages, autoPlayTTS]);

  useEffect(() => {
    if (transcript && !isListening) {
      sendMessage(transcript);
      resetTranscript();
    }
  }, [transcript, isListening, sendMessage, resetTranscript]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      sendMessage(input);
      setInput("");
    }
  };

  const handleMicClick = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <h3 className="text-sm font-semibold text-[var(--color-text)]">
          Conversation Practice
        </h3>
        <button
          onClick={onEnd}
          className="text-sm text-[var(--color-text-muted)] hover:text-red-400 transition-colors font-medium"
        >
          End Practice
        </button>
      </div>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 flex flex-col gap-3"
      >
        {messages.map((msg, i) => (
          <ChatBubble key={i} message={msg} />
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-2xl rounded-bl-md px-4 py-3">
              <LoadingSpinner size="sm" />
            </div>
          </div>
        )}
        {isListening && (
          <div className="flex justify-end">
            <div className="bg-[var(--color-primary)]/20 border border-[var(--color-primary)]/30 rounded-2xl rounded-br-md px-4 py-3">
              <div className="flex items-center gap-2 text-sm text-[var(--color-primary)]">
                <span className="animate-pulse">●</span>
                Listening...
              </div>
            </div>
          </div>
        )}
        {error && (
          <div className="bg-red-950/50 text-red-400 rounded-xl p-3 text-sm text-center border border-red-900/50">
            {error}
          </div>
        )}
      </div>

      <div className="p-3 border-t border-[var(--color-border)] bg-[var(--color-surface)]">
        {!useTyping && isSupported ? (
          <div className="flex flex-col items-center gap-3">
            <button
              onClick={handleMicClick}
              disabled={isLoading}
              className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl transition-all ${
                isListening
                  ? "bg-red-500 text-white scale-110 animate-pulse"
                  : "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)]"
              } disabled:opacity-40`}
              aria-label={isListening ? "Stop listening" : "Start speaking"}
            >
              {isListening ? "⏹" : "🎤"}
            </button>
            <p className="text-xs text-[var(--color-text-muted)]">
              {isListening ? "Tap to stop" : "Tap to speak"}
            </p>
            <button
              onClick={() => setUseTyping(true)}
              className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-primary)] underline transition-colors"
            >
              Type instead
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your response in English..."
                className="flex-1 px-3 py-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-card)] text-[var(--color-text)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:border-[var(--color-primary)]"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="px-4 py-2 bg-[var(--color-primary)] text-white rounded-xl text-sm font-medium disabled:opacity-40 hover:bg-[var(--color-primary-dark)] transition-colors"
              >
                Send
              </button>
            </form>
            {isSupported && (
              <button
                onClick={() => setUseTyping(false)}
                className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-primary)] underline transition-colors text-center"
              >
                Use voice instead
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
