'use server';

/**
 * @fileOverview An AI agent to analyze clock drawings for cognitive assessment.
 *
 * - analyzeClockDrawing - A function that analyzes a clock drawing.
 * - AnalyzeClockDrawingInput - The input type for the analyzeClockDrawing function.
 * - AnalyzeClockDrawingOutput - The return type for the analyzeClockDrawing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeClockDrawingInputSchema = z.object({
  drawingDataUri: z
    .string()
    .describe(
      "A clock drawing, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeClockDrawingInput = z.infer<typeof AnalyzeClockDrawingInputSchema>;

const AnalyzeClockDrawingOutputSchema = z.object({
  numberPlacement: z.string().describe('Analysis of number placement on the clock.'),
  handPosition: z.string().describe('Analysis of the clock hands positions.'),
  overallStructure: z.string().describe('Analysis of the overall clock structure.'),
  cognitiveAssessment: z.string().describe('Overall cognitive assessment based on the clock drawing.'),
});
export type AnalyzeClockDrawingOutput = z.infer<typeof AnalyzeClockDrawingOutputSchema>;

export async function analyzeClockDrawing(input: AnalyzeClockDrawingInput): Promise<AnalyzeClockDrawingOutput> {
  return analyzeClockDrawingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeClockDrawingPrompt',
  input: {schema: AnalyzeClockDrawingInputSchema},
  output: {schema: AnalyzeClockDrawingOutputSchema},
  prompt: `You are an expert in cognitive assessment, specializing in analyzing clock drawings for signs of cognitive impairment.

You will receive a clock drawing as a data URI. Analyze the drawing based on the following criteria:

1.  Number Placement: Examine the placement of numbers on the clock face. Are they in the correct order? Are they evenly spaced? Are any numbers missing or duplicated?
2.  Hand Position: Determine if the clock hands are pointing to the correct positions to represent the time. Note any errors in the hand positions.
3.  Overall Structure: Assess the overall structure of the clock. Is it circular? Are the numbers and hands clearly drawn?

Based on your analysis, provide a cognitive assessment.

Drawing: {{media url=drawingDataUri}}

Output your analysis for each criteria as requested by the output schema.
`,
});

const analyzeClockDrawingFlow = ai.defineFlow(
  {
    name: 'analyzeClockDrawingFlow',
    inputSchema: AnalyzeClockDrawingInputSchema,
    outputSchema: AnalyzeClockDrawingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
