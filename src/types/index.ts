export interface Phrase {
  id: string;
  english: string;
  romaji: string;
  syllables: string[];
  japanese?: string;
  literal?: string;
  usageNote?: string;
}

export interface PhraseCategory {
  id: string;
  label: string;
  icon: string;
  phrases: Phrase[];
}

export interface LookupResult {
  english: string;
  japanese: string;
  romaji: string;
  syllables: string[];
  literal_meaning: string;
  usage_note: string;
}

export interface Lesson {
  id: string;
  number: number;
  title: string;
  description: string;
  phrases: Phrase[];
  conversationContext: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  romaji?: string;
  english?: string;
}

export type TabId = "lookup" | "phrases" | "lessons";
