"use client";

import { PhraseCategory } from "@/types";

interface CategoryFilterProps {
  categories: PhraseCategory[];
  activeId: string;
  onSelect: (id: string) => void;
}

export function CategoryFilter({ categories, activeId, onSelect }: CategoryFilterProps) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {categories.map((cat) => {
        const isActive = cat.id === activeId;
        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={`flex flex-col items-center gap-1 px-2 py-2.5 rounded-xl text-xs font-medium transition-all ${
              isActive
                ? "bg-[var(--color-primary)] text-white"
                : "bg-[var(--color-surface-card)] text-[var(--color-text-muted)] border border-[var(--color-border)] hover:border-[var(--color-primary)]/30"
            }`}
          >
            <span className="text-lg leading-none">{cat.icon}</span>
            <span className="truncate w-full text-center">{cat.label}</span>
          </button>
        );
      })}
    </div>
  );
}
