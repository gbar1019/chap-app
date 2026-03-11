"use client";

import { useState } from "react";
import { lessons } from "@/data/lessons";
import { Lesson } from "@/types";
import { LessonCard } from "./LessonCard";
import { LessonDetail } from "./LessonDetail";
import { useLessonProgress } from "@/hooks/useLessonProgress";

export function LessonsTab() {
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const { isLessonCompleted, markCompleted, progress } = useLessonProgress();

  const isUnlocked = (index: number): boolean => {
    if (index === 0) return true;
    const prevLesson = lessons[index - 1];
    return isLessonCompleted(prevLesson.id);
  };

  if (activeLesson) {
    return (
      <LessonDetail
        lesson={activeLesson}
        onBack={() => setActiveLesson(null)}
        onComplete={() => markCompleted(activeLesson.id)}
      />
    );
  }

  const completedCount = lessons.filter((l) => isLessonCompleted(l.id)).length;

  return (
    <div className="max-w-lg mx-auto px-4 py-6 flex flex-col gap-4">
      <div className="text-center">
        <h2 className="text-lg font-semibold text-[var(--color-text)]">Your Journey</h2>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">
          {completedCount === 0
            ? "Start with greetings and build your way up"
            : `${completedCount} of ${lessons.length} lessons completed`}
        </p>
      </div>

      {completedCount > 0 && (
        <div className="w-full bg-[var(--color-surface-card)] rounded-full h-2">
          <div
            className="bg-[var(--color-primary)] h-2 rounded-full transition-all duration-500"
            style={{ width: `${(completedCount / lessons.length) * 100}%` }}
          />
        </div>
      )}

      <div className="flex flex-col gap-2">
        {lessons.map((lesson, index) => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            isCompleted={isLessonCompleted(lesson.id)}
            isUnlocked={isUnlocked(index)}
            onSelect={() => isUnlocked(index) && setActiveLesson(lesson)}
          />
        ))}
      </div>
    </div>
  );
}
