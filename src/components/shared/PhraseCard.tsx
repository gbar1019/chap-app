"use client";

import { Phrase } from "@/types";
import { AudioButton } from "./AudioButton";

interface PhraseCardProps {
  phrase: Phrase;
  compact?: boolean;
  useBrowserTTS?: boolean;
}

export function PhraseCard({ phrase, compact = false, useBrowserTTS = false }: PhraseCardProps) {
  if (compact) {
    return (
      <div className="bg-[var(--color-surface-card)] rounded-xl border border-[var(--color-border)] p-3 flex items-center gap-3 hover:border-[var(--color-primary)]/30 transition-colors">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-[var(--color-text)] truncate">
            &ldquo;{phrase.english}&rdquo;
          </p>
          <p className="text-sm text-[var(--color-primary)] font-medium mt-0.5">
            {phrase.romaji}
          </p>
          <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
            {phrase.syllables.join(" · ")}
          </p>
        </div>
        <AudioButton text={phrase.romaji} compact useBrowserTTS={useBrowserTTS} />
      </div>
    );
  }

  return (
    <div className="bg-[var(--color-surface-card)] rounded-2xl border border-[var(--color-border)] p-5 animate-fade-in">
      <p className="text-base text-[var(--color-text-muted)] mb-1">
        &ldquo;{phrase.english}&rdquo;
      </p>
      <p className="text-xl font-semibold text-[var(--color-primary)] mb-2">
        {phrase.romaji}
      </p>
      <div className="flex flex-wrap gap-1.5 mb-4">
        {phrase.syllables.map((syl, i) => (
          <span
            key={i}
            className="inline-block px-2 py-0.5 bg-[var(--color-primary)]/10 text-[var(--color-primary)] rounded-md text-sm font-medium"
          >
            {syl}
          </span>
        ))}
      </div>
      {phrase.usageNote && (
        <p className="text-xs text-[var(--color-text-muted)] mb-3 italic">
          {phrase.usageNote}
        </p>
      )}
      <AudioButton text={phrase.romaji} useBrowserTTS={useBrowserTTS} />
    </div>
  );
}
