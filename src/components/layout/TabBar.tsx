"use client";

import { TabId } from "@/types";

const tabs: { id: TabId; label: string; icon: string }[] = [
  { id: "lookup", label: "Lookup", icon: "🔍" },
  { id: "phrases", label: "Phrases", icon: "💬" },
  { id: "lessons", label: "Lessons", icon: "📚" },
];

interface TabBarProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export function TabBar({ activeTab, onTabChange }: TabBarProps) {
  return (
    <nav className="bg-[var(--color-surface)] border-t border-[var(--color-border)] sticky bottom-0 z-30">
      <div className="flex">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex-1 flex flex-col items-center gap-0.5 py-2 px-1 text-xs font-medium transition-colors ${
                isActive
                  ? "text-[var(--color-primary)] border-t-2 border-[var(--color-primary)]"
                  : "text-[var(--color-text-muted)] border-t-2 border-transparent"
              }`}
            >
              <span className="text-lg leading-none">{tab.icon}</span>
              {tab.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
