"use client";

import { SearchBar } from "./SearchBar";
import { LookupResult } from "./LookupResult";
import { LookupHistory } from "./LookupHistory";
import { useLookup } from "@/hooks/useLookup";

export function LookupTab() {
  const { result, history, isLoading, error, lookup, selectFromHistory } = useLookup();

  return (
    <div className="max-w-lg mx-auto px-4 py-6 flex flex-col gap-5">
      <div className="text-center">
        <h2 className="text-lg font-semibold text-[var(--color-text)]">Word Lookup</h2>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">
          Type any English word or phrase to hear it in Japanese
        </p>
      </div>

      <SearchBar onSearch={lookup} isLoading={isLoading} />

      {error && (
        <div className="bg-red-950/50 text-red-400 rounded-xl p-4 text-sm text-center border border-red-900/50">
          {error}
        </div>
      )}

      {result && <LookupResult result={result} />}

      {!result && !error && !isLoading && history.length === 0 && (
        <div className="text-center py-10 text-[var(--color-text-muted)]">
          <p className="text-3xl mb-3">🎙️</p>
          <p className="text-sm">
            Try looking up &ldquo;thank you&rdquo;, &ldquo;excuse me&rdquo;, or
            &ldquo;where is the bathroom&rdquo;
          </p>
        </div>
      )}

      {!result && !isLoading && (
        <LookupHistory history={history} onSelect={selectFromHistory} />
      )}
    </div>
  );
}
