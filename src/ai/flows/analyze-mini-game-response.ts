'use server';

/**
 * @fileOverview Analyzes user responses to cognitive mini-games to assess cognitive functions.
 *
 * - analyzeMiniGameResponse - A function that handles the analysis of mini-game responses.
 * - AnalyzeMiniGameResponseInput - The input type for the analyzeMiniGameResponse function.
 * - AnalyzeMiniGameResponseOutput - The return type for the analyzeMiniGameResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeMiniGameResponseInputSchema = z.object({
  gameType: z.string().describe('The type of mini-game played (e.g., Focus Pulse, Reverse Recall).'),
  userResponse: z.string().describe('The user\u2019s response to the mini-game challenge.'),
  challenge: z.string().optional().describe('The AI generated challenge presented to the user, for context.'),
});
export type AnalyzeMiniGameResponseInput = z.infer<typeof AnalyzeMiniGameResponseInputSchema>;

const AnalyzeMiniGameResponseOutputSchema = z.object({
  concentrationScore: z.number().describe('A score indicating the user\u2019s level of concentration during the game.'),
  processingSpeedScore: z.number().describe('A score reflecting the user\u2019s processing speed.'),
  memoryRecallScore: z.number().describe('A score indicating the user\u2019s memory recall ability, if relevant to the game.'),
  creativityScore: z.number().describe('A score reflecting the user\u2019s creativity, if relevant to the game.'),
  cognitiveObservations: z.string().describe('Detailed observations about the user\u2019s cognitive performance.'),
  strengths: z.array(z.string()).describe('List of cognitive strengths demonstrated by the user.'),
  weaknesses: z.array(z.string()).describe('List of areas where the user may need cognitive support.'),
});
export type AnalyzeMiniGameResponseOutput = z.infer<typeof AnalyzeMiniGameResponseOutputSchema>;

export async function analyzeMiniGameResponse(input: AnalyzeMiniGameResponseInput): Promise<AnalyzeMiniGameResponseOutput> {
  return analyzeMiniGameResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeMiniGameResponsePrompt',
  input: {schema: AnalyzeMiniGameResponseInputSchema},
  output: {schema: AnalyzeMiniGameResponseOutputSchema},
  prompt: `You are an AI cognitive assessment specialist analyzing user responses to mini-games.

  Analyze the user's response to the {{gameType}} mini-game, also considering the original challenge presented to the user if available: {{challenge}}

  User Response: {{{userResponse}}}

  Based on their response, assess their concentration, processing speed, memory recall (if applicable), and creativity (if applicable).
  Provide a concentrationScore, processingSpeedScore, memoryRecallScore and creativityScore out of 100.
  Generate cognitiveObservations, list strengths, and weaknesses based on the assessment.
  Follow the schema output format strictly and include descriptions in the generated JSON.`, 
});

const analyzeMiniGameResponseFlow = ai.defineFlow(
  {
    name: 'analyzeMiniGameResponseFlow',
    inputSchema: AnalyzeMiniGameResponseInputSchema,
    outputSchema: AnalyzeMiniGameResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
