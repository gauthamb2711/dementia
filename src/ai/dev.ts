import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-clock-drawing.ts';
import '@/ai/flows/analyze-mini-game-response.ts';
import '@/ai/flows/analyze-story-completion.ts';
import '@/ai/flows/analyze-user-input-for-dementia-signs.ts';
import '@/ai/flows/analyze-voice-biometrics.ts';
import '@/ai/flows/generate-mini-game-challenge.ts';
import '@/ai/flows/mindy-chat-flow.ts';
import '@/ai/flows/transcribe-audio.ts';
