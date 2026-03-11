"use client";

export function Header() {
  return (
    <header className="bg-[var(--color-surface)] border-b border-[var(--color-border)] px-4 py-3 flex items-center justify-center sticky top-0 z-30">
      <h1 className="text-xl font-bold tracking-tight">
        <span className="text-[var(--color-primary)]">CHAP</span>
        <span className="text-[var(--color-accent)]">!</span>
      </h1>
      <span className="ml-2 text-xs text-[var(--color-text-muted)] hidden sm:inline">
        Japanese Speaking Practice
      </span>
    </header>
  );
}
