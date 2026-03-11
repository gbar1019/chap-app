"use client";

import { Phrase } from "@/types";
import { PhraseCard } from "@/components/shared/PhraseCard";

interface PhraseListProps {
  phrases: Phrase[];
  useBrowserTTS?: boolean;
}

export function PhraseList({ phrases, useBrowserTTS = false }: PhraseListProps) {
  return (
    <div className="flex flex-col gap-2">
      {phrases.map((phrase) => (
        <PhraseCard key={phrase.id} phrase={phrase} compact useBrowserTTS={useBrowserTTS} />
      ))}
    </div>
  );
}
