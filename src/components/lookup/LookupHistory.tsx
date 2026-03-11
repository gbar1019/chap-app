"use client";

import { LookupResult } from "@/types";

interface LookupHistoryProps {
  history: LookupResult[];
  onSelect: (item: LookupResult) => void;
}

export function LookupHistory({ history, onSelect }: LookupHistoryProps) {
  if (history.length === 0) return null;

  return (
    <div className="mt-2">
      <h3 className="text-xs font-medium text-[var(--color-text-muted)] mb-2 uppercase tracking-wider">
        Recent Lookups
      </h3>
      <div className="flex flex-col gap-1.5">
        {history.map((item, i) => (
          <button
            key={`${item.english}-${i}`}
            onClick={() => onSelect(item)}
            className="w-full text-left px-3 py-2.5 rounded-lg bg-[var(--color-surface-card)] border border-[var(--color-border)] hover:border-[var(--color-primary)]/30 transition-colors flex items-center justify-between gap-3"
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm text-[var(--color-text)] truncate">
                {item.english}
              </p>
              <p className="text-xs text-[var(--color-primary)] truncate">
                {item.romaji}
              </p>
            </div>
            <span className="text-[var(--color-text-muted)] text-xs flex-shrink-0">→</span>
          </button>
        ))}
      </div>
    </div>
  );
}
