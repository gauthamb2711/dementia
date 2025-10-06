'use server';

/**
 * @fileOverview Generates challenges for cognitive mini-games.
 *
 * This file defines a Genkit flow that creates varied and engaging challenges for cognitive mini-games, such as math puzzles, word jumbles, and memory tasks.
 *
 * @exports generateMiniGameChallenge - A function that initiates the challenge generation process.
 * @exports GenerateMiniGameChallengeInput - The input type for the generateMiniGameChallenge function.
 * @exports GenerateMiniGameChallengeOutput - The return type for the generateMiniGameChallenge function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMiniGameChallengeInputSchema = z.object({
  gameType: z.enum([
    'focus-pulse',
    'reverse-recall-challenge',
    'sound-recall',
    'creative-spark',
    'reality-swap',
    'word-maze',
  ]),
  difficulty: z.enum(['easy', 'medium', 'hard']).default('medium'),
});

export type GenerateMiniGameChallengeInput = z.infer<
  typeof GenerateMiniGameChallengeInputSchema
>;

const GenerateMiniGameChallengeOutputSchema = z.object({
  challenge: z.string().describe('The generated challenge for the mini-game.'),
  solution: z.string().optional().describe('The solution to the challenge, if applicable.'),
  instructions: z
    .string()
    .optional()
    .describe('Specific instructions for the user to complete the challenge.'),
});

export type GenerateMiniGameChallengeOutput = z.infer<
  typeof GenerateMiniGameChallengeOutputSchema
>;

export async function generateMiniGameChallenge(
  input: GenerateMiniGameChallengeInput
): Promise<GenerateMiniGameChallengeOutput> {
  return generateMiniGameChallengeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMiniGameChallengePrompt',
  input: {schema: GenerateMiniGameChallengeInputSchema},
  output: {schema: GenerateMiniGameChallengeOutputSchema},
  prompt: `You are a mini-game challenge generator. You will generate a challenge for a specific type of cognitive mini-game, given the game type and difficulty.\n\nGame Type: {{{gameType}}}\nDifficulty: {{{difficulty}}}\n\nInstructions: always include clear instructions for the user.\n\nReturn a json object with the challenge, the solution (if applicable) and instructions. Make sure the challenge can be easily presented to the user in a web application.\n\nSpecifically, return JSON matching these examples:\n
{
  {
  "gameType": "focus-pulse",
  "challenge": "Solve this: 15 + 23 - 8 = ?",
  "solution": "30",
  "instructions": "Solve the math problem."
  },
  {
  "gameType": "reverse-recall-challenge",
  "challenge": "Remember: \"Birds can fly high in the sky.\"",
  "solution": \"sky the in high fly can Birds\"",
  "instructions": "Type the sentence backwards, word for word."
  },
  {
  "gameType": "sound-recall",
  "challenge": "Imagine a crackling campfire.",
  "solution": null,
  "instructions": "Describe the memory or feeling it evokes."
  },
  {
  "gameType": "creative-spark",
  "challenge": "If laughter had a shape, what would it look like?",
  "solution": null,
  "instructions": "Answer with your most creative response."
  },
  {
  "gameType": "reality-swap",
  "challenge": "Scenario 1: A cat meows at midnight under a full moon. Scenario 2: A man once piloted a submarine powered by peanut butter. Which is real?",
  "solution": "Scenario 1",
  "instructions": "Identify the real scenario."
  },
  {
  "gameType": "word-maze",
  "challenge": "Sun, Moon, Stars, Comet...",
  "solution": "Galaxy",
  "instructions": "What comes next?"
  }
}\n\nFormat your response as a JSON object.\n`,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
    ],
  },
});

const generateMiniGameChallengeFlow = ai.defineFlow(
  {
    name: 'generateMiniGameChallengeFlow',
    inputSchema: GenerateMiniGameChallengeInputSchema,
    outputSchema: GenerateMiniGameChallengeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
