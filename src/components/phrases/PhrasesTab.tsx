"use client";

import { useState } from "react";
import { touristPhrases } from "@/data/tourist-phrases";
import { CategoryFilter } from "./CategoryFilter";
import { PhraseList } from "./PhraseList";

export function PhrasesTab() {
  const [activeCategoryId, setActiveCategoryId] = useState(touristPhrases[0].id);

  const activeCategory = touristPhrases.find((c) => c.id === activeCategoryId) || touristPhrases[0];

  return (
    <div className="max-w-lg mx-auto px-4 py-6 flex flex-col gap-4">
      <div className="text-center">
        <h2 className="text-lg font-semibold text-[var(--color-text)]">Tourist Phrases</h2>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">
          Essential Japanese phrases for your trip
        </p>
      </div>

      <CategoryFilter
        categories={touristPhrases}
        activeId={activeCategoryId}
        onSelect={setActiveCategoryId}
      />

      <div className="mt-1">
        <h3 className="text-sm font-medium text-[var(--color-text-muted)] mb-2 flex items-center gap-1.5">
          <span>{activeCategory.icon}</span>
          {activeCategory.label}
          <span className="text-xs">({activeCategory.phrases.length} phrases)</span>
        </h3>
        <PhraseList phrases={activeCategory.phrases} useBrowserTTS />
      </div>
    </div>
  );
}
