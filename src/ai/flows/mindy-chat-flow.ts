'use server';

/**
 * @fileOverview A Mindy Chat chatbot flow for cognitive assessment.
 *
 * - analyzeChatTurn - A function that analyzes a single turn of the Mindy Chat conversation.
 * - MindyChatInput - The input type for the analyzeChatTurn function.
 * - MindyChatOutput - The return type for the analyzeChatTurn function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MindyChatInputSchema = z.object({
  userInput: z.string().describe('The user input to be analyzed.'),
  previousContext: z.string().optional().describe('The previous context of the conversation.'),
});

export type MindyChatInput = z.infer<typeof MindyChatInputSchema>;

const MindyChatOutputSchema = z.object({
  analysis: z.object({
    memoryClarity: z.string().describe('Analysis of the user input for memory clarity.'),
    emotionalTone: z.string().describe('Analysis of the user input for emotional tone.'),
    logicalConsistency: z.string().describe('Analysis of the user input for logical consistency.'),
    observation: z.string().describe('Private observation for internal analysis.'),
  }),
  feedback: z.string().describe('Supportive feedback for the user.'),
  followUpQuestion: z.string().describe('A relevant follow-up question to continue the conversation.'),
});

export type MindyChatOutput = z.infer<typeof MindyChatOutputSchema>;

export async function analyzeChatTurn(input: MindyChatInput): Promise<MindyChatOutput> {
  return mindyChatFlow(input);
}

const mindyChatPrompt = ai.definePrompt({
  name: 'mindyChatPrompt',
  input: {schema: MindyChatInputSchema},
  output: {schema: MindyChatOutputSchema},
  prompt: `You are Mindy, a friendly and empathetic AI chatbot designed to help assess cognitive function. Analyze the user's input for memory clarity, emotional tone, and logical consistency. Provide supportive feedback and generate a relevant follow-up question. Also, create a private observation for internal analysis.

Previous Context: {{{previousContext}}}

User Input: {{{userInput}}}

Output in JSON format:
{
  "analysis": {
    "memoryClarity": "Analysis of the user input for memory clarity.",
    "emotionalTone": "Analysis of the user input for emotional tone.",
    "logicalConsistency": "Analysis of the user input for logical consistency.",
    "observation": "Private observation for internal analysis."
  },
  "feedback": "Supportive feedback for the user.",
  "followUpQuestion": "A relevant follow-up question to continue the conversation."
}
`,
});

const mindyChatFlow = ai.defineFlow(
  {
    name: 'mindyChatFlow',
    inputSchema: MindyChatInputSchema,
    outputSchema: MindyChatOutputSchema,
  },
  async input => {
    const {output} = await mindyChatPrompt(input);
    return output!;
  }
);
