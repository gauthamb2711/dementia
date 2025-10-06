import {
  Bot,
  Clock,
  Gamepad2,
  LayoutDashboard,
  BookOpenText,
  Voicemail,
  Zap,
  Repeat,
  Ear,
  Sparkles,
  Shuffle,
  Milestone,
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
  { id: "focus-pulse", label: "Focus Pulse", icon: Zap },
  { id: "reverse-recall-challenge", label: "Reverse Recall", icon: Repeat },
  { id: "sound-recall", label: "Sound Recall", icon: Ear },
  { id: "creative-spark", label: "Creative Spark", icon: Sparkles },
  { id: "reality-swap", label: "Reality Swap", icon: Shuffle },
  { id: "word-maze", label: "Word Maze", icon: Milestone },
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
