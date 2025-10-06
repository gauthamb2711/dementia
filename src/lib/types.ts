import type { AnalyzeMiniGameResponseOutput } from "@/ai/flows/analyze-mini-game-response";
import type { AnalyzeVoiceBiometricsOutput } from "@/ai/flows/analyze-voice-biometrics";
import type { AnalyzeClockDrawingOutput } from "@/ai/flows/analyze-clock-drawing";
import type { AnalyzeStoryCompletionOutput } from "@/ai/flows/analyze-story-completion";
import type { AnalyzeSpeechAndTextOutput } from "@/ai/flows/analyze-user-input-for-dementia-signs";

export type AnalysisReportData = (
    | AnalyzeMiniGameResponseOutput
    | AnalyzeVoiceBiometricsOutput
    | AnalyzeClockDrawingOutput
    | AnalyzeStoryCompletionOutput
    | AnalyzeSpeechAndTextOutput
) & { title: string };

export type AssessmentModule = 
  | 'dashboard'
  | 'mindy-chat'
  | 'clock-drawing'
  | 'vocal-analysis'
  | 'story-builder'
  | 'focus-pulse'
  | 'reverse-recall-challenge'
  | 'sound-recall'
  | 'creative-spark'
  | 'reality-swap'
  | 'word-maze';
