"use client";

import { useState, useCallback, useEffect } from "react";

const STORAGE_KEY = "chap-lesson-progress";

interface LessonProgress {
  [lessonId: string]: {
    completed: boolean;
    lastPhraseIndex: number;
  };
}

function loadProgress(): LessonProgress {
  if (typeof window === "undefined") return {};
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function saveProgress(progress: LessonProgress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // localStorage might be full or unavailable
  }
}

export function useLessonProgress() {
  const [progress, setProgress] = useState<LessonProgress>({});

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const markCompleted = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const next = {
        ...prev,
        [lessonId]: { completed: true, lastPhraseIndex: 0 },
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const updatePhraseIndex = useCallback(
    (lessonId: string, index: number) => {
      setProgress((prev) => {
        const next = {
          ...prev,
          [lessonId]: {
            completed: prev[lessonId]?.completed || false,
            lastPhraseIndex: index,
          },
        };
        saveProgress(next);
        return next;
      });
    },
    []
  );

  const isLessonCompleted = useCallback(
    (lessonId: string) => progress[lessonId]?.completed || false,
    [progress]
  );

  const resetProgress = useCallback(() => {
    setProgress({});
    saveProgress({});
  }, []);

  return {
    progress,
    markCompleted,
    updatePhraseIndex,
    isLessonCompleted,
    resetProgress,
  };
}
