"use client";

import { ChatMessage } from "@/types";
import { AudioButton } from "@/components/shared/AudioButton";

interface ChatBubbleProps {
  message: ChatMessage;
}

export function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
          isUser
            ? "bg-[var(--color-primary)] text-white rounded-br-md"
            : "bg-[var(--color-surface-card)] border border-[var(--color-border)] text-[var(--color-text)] rounded-bl-md"
        }`}
      >
        {!isUser && message.romaji && (
          <p className="font-semibold text-[var(--color-primary)] text-sm mb-0.5">
            {message.romaji}
          </p>
        )}
        {!isUser && message.english && (
          <p className="text-sm text-[var(--color-text-muted)]">{message.english}</p>
        )}
        {isUser && <p className="text-sm">{message.content}</p>}

        {!isUser && message.romaji && (
          <div className="mt-2">
            <AudioButton text={message.romaji} compact />
          </div>
        )}
      </div>
    </div>
  );
}
