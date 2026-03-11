"use client";

import { Lesson } from "@/types";

interface LessonCardProps {
  lesson: Lesson;
  isCompleted: boolean;
  isUnlocked: boolean;
  onSelect: () => void;
}

export function LessonCard({ lesson, isCompleted, isUnlocked, onSelect }: LessonCardProps) {
  return (
    <button
      onClick={onSelect}
      disabled={!isUnlocked}
      className={`w-full text-left p-4 rounded-xl border transition-all ${
        isUnlocked
          ? "bg-[var(--color-surface-card)] border-[var(--color-border)] hover:border-[var(--color-primary)]/40 active:scale-[0.99]"
          : "bg-[var(--color-surface)] border-[var(--color-border)] opacity-40 cursor-not-allowed"
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-[var(--color-text-muted)]">
              Lesson {lesson.number}
            </span>
            {isCompleted && (
              <span className="text-xs bg-green-900/40 text-green-400 px-2 py-0.5 rounded-full font-medium">
                Done
              </span>
            )}
          </div>
          <h3 className="text-base font-semibold text-[var(--color-text)] mt-0.5">
            {lesson.title}
          </h3>
          <p className="text-sm text-[var(--color-text-muted)] mt-0.5 line-clamp-1">
            {lesson.description}
          </p>
        </div>
        <div className="ml-3 text-xl">
          {isCompleted ? "✓" : isUnlocked ? "→" : "🔒"}
        </div>
      </div>
    </button>
  );
}
