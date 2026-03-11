"use client";

import { useState } from "react";
import { TabId } from "@/types";
import { Header } from "./Header";
import { TabBar } from "./TabBar";
import { LookupTab } from "@/components/lookup/LookupTab";
import { PhrasesTab } from "@/components/phrases/PhrasesTab";
import { LessonsTab } from "@/components/lessons/LessonsTab";

export function TabContainer() {
  const [activeTab, setActiveTab] = useState<TabId>("lookup");

  return (
    <div className="flex flex-col min-h-dvh">
      <Header />
      <div className="flex-1 overflow-y-auto">
        {activeTab === "lookup" && <LookupTab />}
        {activeTab === "phrases" && <PhrasesTab />}
        {activeTab === "lessons" && <LessonsTab />}
      </div>
      <TabBar activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
