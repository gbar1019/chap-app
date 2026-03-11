"use client";

import { useState, useCallback } from "react";
import { LookupResult } from "@/types";

export function useLookup() {
  const [result, setResult] = useState<LookupResult | null>(null);
  const [history, setHistory] = useState<LookupResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const lookup = useCallback(async (text: string) => {
    if (!text.trim()) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }

      const lookupResult = data as LookupResult;
      setResult(lookupResult);
      setHistory((prev) => {
        const filtered = prev.filter(
          (item) => item.english.toLowerCase() !== lookupResult.english.toLowerCase()
        );
        return [lookupResult, ...filtered].slice(0, 20);
      });
    } catch {
      setError("Network error. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const selectFromHistory = useCallback((item: LookupResult) => {
    setResult(item);
    setError(null);
  }, []);

  const clear = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  return { result, history, isLoading, error, lookup, selectFromHistory, clear };
}
