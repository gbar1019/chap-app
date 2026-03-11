"use client";

import { LookupResult as LookupResultType } from "@/types";
import { AudioButton } from "@/components/shared/AudioButton";

interface LookupResultProps {
  result: LookupResultType;
}

export function LookupResult({ result }: LookupResultProps) {
  return (
    <div className="bg-[var(--color-surface-card)] rounded-2xl border border-[var(--color-border)] p-5 animate-fade-in">
      <p className="text-sm text-[var(--color-text-muted)] mb-1">
        &ldquo;{result.english}&rdquo;
      </p>

      {result.japanese && (
        <p className="text-lg text-[var(--color-text)] mb-1 opacity-60">
          {result.japanese}
        </p>
      )}

      <p className="text-2xl font-bold text-[var(--color-primary)] mb-3">
        {result.romaji}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {result.syllables.map((syl, i) => (
          <span
            key={i}
            className="inline-block px-2.5 py-1 bg-[var(--color-primary)]/5 text-[var(--color-primary)] rounded-lg text-sm font-semibold"
          >
            {syl}
          </span>
        ))}
      </div>

      {result.literal_meaning && (
        <p className="text-sm text-[var(--color-text-muted)] mb-1">
          <span className="font-medium">Literal:</span> {result.literal_meaning}
        </p>
      )}

      {result.usage_note && (
        <p className="text-sm text-[var(--color-text-muted)] mb-4 italic">
          {result.usage_note}
        </p>
      )}

      <AudioButton text={result.romaji} />
    </div>
  );
}
