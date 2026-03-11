"use client";

import { useState } from "react";
import { Lesson } from "@/types";
import { PhraseCard } from "@/components/shared/PhraseCard";
import { ConversationMode } from "./ConversationMode";

interface LessonDetailProps {
  lesson: Lesson;
  onBack: () => void;
  onComplete: () => void;
}

export function LessonDetail({ lesson, onBack, onComplete }: LessonDetailProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [showConversation, setShowConversation] = useState(false);

  const isLastPhrase = phraseIndex === lesson.phrases.length - 1;
  const allPhrasesReviewed = phraseIndex >= lesson.phrases.length - 1;

  if (showConversation) {
    return (
      <div className="flex flex-col h-full">
        <ConversationMode
          lessonContext={lesson.conversationContext}
          onEnd={() => {
            onComplete();
            onBack();
          }}
        />
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-6 flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
        >
          ← Back
        </button>
        <div className="flex-1">
          <h2 className="text-base font-semibold text-[var(--color-text)]">
            Lesson {lesson.number}: {lesson.title}
          </h2>
        </div>
      </div>

      <div className="text-sm text-[var(--color-text-muted)] text-center">
        Phrase {phraseIndex + 1} of {lesson.phrases.length}
      </div>

      <div className="flex justify-center mb-2">
        <div className="flex gap-1.5">
          {lesson.phrases.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i === phraseIndex
                  ? "w-6 bg-[var(--color-primary)]"
                  : i < phraseIndex
                  ? "w-3 bg-[var(--color-primary)]/40"
                  : "w-3 bg-[var(--color-border)]"
              }`}
            />
          ))}
        </div>
      </div>

      <PhraseCard phrase={lesson.phrases[phraseIndex]} />

      <div className="flex gap-3">
        <button
          onClick={() => setPhraseIndex((i) => Math.max(0, i - 1))}
          disabled={phraseIndex === 0}
          className="flex-1 py-2.5 rounded-xl border border-[var(--color-border)] text-sm font-medium text-[var(--color-text-muted)] disabled:opacity-30 hover:bg-[var(--color-surface-card)] transition-colors"
        >
          ← Previous
        </button>
        {isLastPhrase ? (
          <button
            onClick={() => setShowConversation(true)}
            className="flex-1 py-2.5 rounded-xl bg-[var(--color-accent)] text-white text-sm font-medium hover:opacity-90 transition-colors"
          >
            Start Conversation
          </button>
        ) : (
          <button
            onClick={() =>
              setPhraseIndex((i) => Math.min(lesson.phrases.length - 1, i + 1))
            }
            className="flex-1 py-2.5 rounded-xl bg-[var(--color-primary)] text-white text-sm font-medium hover:bg-[var(--color-primary-dark)] transition-colors"
          >
            Next Phrase →
          </button>
        )}
      </div>

      {allPhrasesReviewed && !showConversation && (
        <p className="text-xs text-center text-[var(--color-text-muted)]">
          Great job reviewing all phrases! Start a conversation to practice.
        </p>
      )}
    </div>
  );
}
