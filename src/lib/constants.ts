import {
  Bot,
  Clock,
  Gamepad2,
  LayoutDashboard,
  BookOpenText,
  Voicemail,
} from "lucide-react";
import type { AssessmentModule } from "./types";

export const NAV_ITEMS: {
  id: AssessmentModule;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    id: "mindy-chat",
    label: "Mindy Chat",
    icon: Bot,
  },
  {
    id: "clock-drawing",
    label: "Clock Drawing",
    icon: Clock,
  },
  {
    id: "vocal-analysis",
    label: "Vocal Analysis",
    icon: Voicemail,
  },
  {
    id: "story-builder",
    label: "Story Builder",
    icon: BookOpenText,
  },
  {
    id: "mini-games",
    label: "Mini Games",
    icon: Gamepad2,
  },
];

export const MEMORY_WORDS = [
  "River",
  "Mountain",
  "Sun",
  "Moon",
  "Star",
  "Tree",
  "Flower",
  "Bird",
  "Fish",
  "Book",
  "Key",
  "House",
];

export const MINI_GAMES = [
  { id: "focus-pulse", name: "Focus Pulse", description: "Test your concentration with quick puzzles." },
  { id: "reverse-recall-challenge", name: "Reverse Recall", description: "Remember and recite in reverse." },
  { id: "sound-recall", name: "Sound Recall", description: "Evoke memories from imagined sounds." },
  { id: "creative-spark", name: "Creative Spark", description: "Answer abstract questions imaginatively." },
  { id: "reality-swap", name: "Reality Swap", description: "Distinguish real from fictional scenarios." },
  { id: "word-maze", name: "Word Maze", description: "Find the next word in a logical sequence." },
];
