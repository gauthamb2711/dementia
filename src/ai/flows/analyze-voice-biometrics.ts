'use server';
/**
 * @fileOverview Analyzes voice biometrics for cognitive assessment.
 *
 * - analyzeVoiceBiometrics - Analyzes an audio recording for acoustic properties.
 * - AnalyzeVoiceBiometricsInput - The input type for the analyzeVoiceBiometrics function.
 * - AnalyzeVoiceBiometricsOutput - The return type for the analyzeVoiceBiometrics function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeVoiceBiometricsInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      'An audio recording as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});
export type AnalyzeVoiceBiometricsInput = z.infer<typeof AnalyzeVoiceBiometricsInputSchema>;

const AnalyzeVoiceBiometricsOutputSchema = z.object({
  pitchVariability: z
    .number()
    .describe('A measure of how much the pitch of the voice varies.'),
  speechRate: z.number().describe('The rate of speech in words per minute.'),
  vocalStability: z
    .number()
    .describe('A measure of the stability of the voice, including jitter and shimmer.'),
  cognitiveRiskScore: z
    .number()
    .describe('A risk score (0-100) indicating potential cognitive issues based on vocal analysis.'),
  observations: z
    .string()
    .describe('Detailed observations about the voice biometrics analysis.'),
  recommendation: z
    .string()
    .describe("A recommendation based on the analysis: 'Normal', 'Monitor', or 'Needs Clinical Referral'."),
});
export type AnalyzeVoiceBiometricsOutput = z.infer<typeof AnalyzeVoiceBiometricsOutputSchema>;

export async function analyzeVoiceBiometrics(
  input: AnalyzeVoiceBiometricsInput
): Promise<AnalyzeVoiceBiometricsOutput> {
  return analyzeVoiceBiometricsFlow(input);
}

const analyzeVoiceBiometricsPrompt = ai.definePrompt({
  name: 'analyzeVoiceBiometricsPrompt',
  input: {schema: AnalyzeVoiceBiometricsInputSchema},
  output: {schema: AnalyzeVoiceBiometricsOutputSchema},
  prompt: `You are an expert in analyzing voice biometrics to assess cognitive function.

You will receive an audio recording of a user speaking. Analyze the recording for acoustic properties such as pitch variability, speech rate, and vocal stability (jitter/shimmer).

Based on your analysis, provide a cognitive risk score (0-100), detailed observations, and a recommendation ('Normal', 'Monitor', or 'Needs Clinical Referral').

Audio: {{media url=audioDataUri}}

Consider the following factors when analyzing the audio:
- Pitch Variability: Significant changes in pitch may indicate emotional or cognitive instability.
- Speech Rate: Atypical speech rates (too fast or too slow) can be indicative of cognitive impairment.
- Vocal Stability: Jitter and shimmer (variations in frequency and amplitude) can suggest neurological issues.

Ensure that your observations are clear, concise, and avoid using overly technical jargon. Frame your feedback in a supportive and empathetic manner.
`,
});

const analyzeVoiceBiometricsFlow = ai.defineFlow(
  {
    name: 'analyzeVoiceBiometricsFlow',
    inputSchema: AnalyzeVoiceBiometricsInputSchema,
    outputSchema: AnalyzeVoiceBiometricsOutputSchema,
  },
  async input => {
    const {output} = await analyzeVoiceBiometricsPrompt(input);
    return output!;
  }
);
