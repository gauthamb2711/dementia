'use server';

/**
 * @fileOverview A story completion analysis AI agent.
 * 
 * - analyzeStoryCompletion - A function that handles the story completion analysis process.
 * - AnalyzeStoryCompletionInput - The input type for the analyzeStoryCompletion function.
 * - AnalyzeStoryCompletionOutput - The return type for the analyzeStoryCompletion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeStoryCompletionInputSchema = z.object({
  storyStarter: z.string().describe('The initial story starter provided to the user.'),
  storyCompletion: z.string().describe('The user-provided completion of the story.'),
});
export type AnalyzeStoryCompletionInput = z.infer<typeof AnalyzeStoryCompletionInputSchema>;

const AnalyzeStoryCompletionOutputSchema = z.object({
  logic: z.string().describe('An analysis of the logic and reasoning in the story completion.'),
  coherence: z.string().describe('An analysis of the coherence and flow of the story completion.'),
  creativity: z.string().describe('An assessment of the creativity and originality in the story completion.'),
  recall: z.string().describe('An evaluation of the user\'s recall of details from the story starter.'),
  overallAssessment: z.string().describe('An overall assessment of the story completion in relation to cognitive abilities.'),
});
export type AnalyzeStoryCompletionOutput = z.infer<typeof AnalyzeStoryCompletionOutputSchema>;

export async function analyzeStoryCompletion(input: AnalyzeStoryCompletionInput): Promise<AnalyzeStoryCompletionOutput> {
  return analyzeStoryCompletionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeStoryCompletionPrompt',
  input: { schema: AnalyzeStoryCompletionInputSchema },
  output: { schema: AnalyzeStoryCompletionOutputSchema },
  prompt: `You are an AI expert in analyzing stories for cognitive abilities.\n
  Analyze the following story completion based on the provided story starter. Assess the logic, coherence, creativity, and recall of details from the starter.\n
  Story Starter: {{{storyStarter}}}\n  Story Completion: {{{storyCompletion}}}\n
  Provide a detailed analysis of each aspect (logic, coherence, creativity, recall) and an overall assessment.\n
  Format your response as a JSON object with the following keys:\n  - logic: Analysis of the logic and reasoning in the story completion.\n  - coherence: Analysis of the coherence and flow of the story completion.\n  - creativity: Assessment of the creativity and originality in the story completion.\n  - recall: Evaluation of the user\'s recall of details from the story starter.\n  - overallAssessment: Overall assessment of the story completion in relation to cognitive abilities.`,
});

const analyzeStoryCompletionFlow = ai.defineFlow(
  {
    name: 'analyzeStoryCompletionFlow',
    inputSchema: AnalyzeStoryCompletionInputSchema,
    outputSchema: AnalyzeStoryCompletionOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);
