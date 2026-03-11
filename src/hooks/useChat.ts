"use client";

import { useState, useCallback } from "react";
import { ChatMessage } from "@/types";

export function useChat(lessonContext: string) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(
    async (userInput: string) => {
      if (!userInput.trim()) return;

      const userMessage: ChatMessage = { role: "user", content: userInput.trim() };
      const updatedMessages = [...messages, userMessage];
      setMessages(updatedMessages);
      setIsLoading(true);
      setError(null);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: updatedMessages.map((m) => ({
              role: m.role,
              content: m.content,
            })),
            lessonContext,
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          setError(data.error || "Something went wrong.");
          return;
        }

        const assistantMessage: ChatMessage = {
          role: "assistant",
          content: `${data.romaji} — ${data.english}`,
          romaji: data.romaji,
          english: data.english,
        };

        setMessages((prev) => [...prev, assistantMessage]);
      } catch {
        setError("Network error. Please check your connection.");
      } finally {
        setIsLoading(false);
      }
    },
    [messages, lessonContext]
  );

  const reset = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  const startConversation = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setMessages([]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "user",
              content:
                "Start the conversation. Greet me in Japanese and English so I can practice responding.",
            },
          ],
          lessonContext,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }

      const assistantMessage: ChatMessage = {
        role: "assistant",
        content: `${data.romaji} — ${data.english}`,
        romaji: data.romaji,
        english: data.english,
      };

      setMessages([assistantMessage]);
    } catch {
      setError("Network error. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  }, [lessonContext]);

  return { messages, isLoading, error, sendMessage, reset, startConversation };
}
