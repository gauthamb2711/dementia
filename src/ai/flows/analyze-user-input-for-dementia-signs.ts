'use server';

/**
 * @fileOverview Analyzes user input (typed and transcribed from audio) for memory recall,
 * speech patterns, and cognitive coherence to assess cognitive abilities.
 *
 * - analyzeSpeechAndText - A function that handles the analysis of speech and text input.
 * - AnalyzeSpeechAndTextInput - The input type for the analyzeSpeechAndText function.
 * - AnalyzeSpeechAndTextOutput - The return type for the analyzeSpeechAndText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSpeechAndTextInputSchema = z.object({
  textInput: z
    .string()
    .describe('The text input from the user, including typed text and transcribed audio.'),
});
export type AnalyzeSpeechAndTextInput = z.infer<typeof AnalyzeSpeechAndTextInputSchema>;

const AnalyzeSpeechAndTextOutputSchema = z.object({
  memoryRecall: z.number().describe('A score (0-100) indicating the quality of memory recall.'),
  speechPatterns: z
    .string()
    .describe('An analysis of speech patterns, including coherence and clarity.'),
  cognitiveCoherence: z
    .string()
    .describe('An assessment of cognitive coherence in the user input.'),
  observation: z.string().describe('A detailed observation of the user input for dementia signs.'),
  riskScore: z.number().describe('A risk score (0-100) indicating the likelihood of cognitive decline.'),
  recommendation: z
    .enum(['Normal', 'Monitor', 'Needs Clinical Referral'])
    .describe('The overall recommendation based on the analysis.'),
  strengths: z.array(z.string()).describe('List of cognitive strengths identified.'),
  weaknesses: z.array(z.string()).describe('List of areas needing attention.'),
  nextSteps: z.array(z.string()).describe('Actionable advice and exercises.'),
});
export type AnalyzeSpeechAndTextOutput = z.infer<typeof AnalyzeSpeechAndTextOutputSchema>;

export async function analyzeSpeechAndText(
  input: AnalyzeSpeechAndTextInput
): Promise<AnalyzeSpeechAndTextOutput> {
  return analyzeSpeechAndTextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSpeechAndTextPrompt',
  input: {schema: AnalyzeSpeechAndTextInputSchema},
  output: {schema: AnalyzeSpeechAndTextOutputSchema},
  prompt: `You are an AI assistant specializing in analyzing user input for signs of cognitive decline.

  Analyze the following text for memory recall, speech patterns, and cognitive coherence. Provide a detailed observation of the user input.

  Based on your analysis, provide a risk score (0-100), an overall recommendation (Normal, Monitor, Needs Clinical Referral), a list of cognitive strengths and weaknesses, and actionable advice and exercises.

  Text Input: {{{textInput}}}

  Please provide the analysis in a structured format as described in the output schema. Focus on providing a calm and supportive assessment. Do not be alarming.`,
});

const analyzeSpeechAndTextFlow = ai.defineFlow(
  {
    name: 'analyzeSpeechAndTextFlow',
    inputSchema: AnalyzeSpeechAndTextInputSchema,
    outputSchema: AnalyzeSpeechAndTextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
