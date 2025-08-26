'use server';

/**
 * @fileOverview AI-powered log entry analysis flow.
 *
 * - analyzeLogEntry - Analyzes a log entry and provides debugging suggestions.
 * - AnalyzeLogEntryInput - The input type for the analyzeLogEntry function.
 * - AnalyzeLogEntryOutput - The return type for the analyzeLogEntry function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeLogEntryInputSchema = z.object({
  logEntry: z.string().describe('The log entry to analyze.'),
});
export type AnalyzeLogEntryInput = z.infer<typeof AnalyzeLogEntryInputSchema>;

const AnalyzeLogEntryOutputSchema = z.object({
  analysis: z.string().describe('The AI-powered analysis of the log entry.'),
  suggestions: z.string().describe('Debugging suggestions based on the log entry analysis.'),
});
export type AnalyzeLogEntryOutput = z.infer<typeof AnalyzeLogEntryOutputSchema>;

export async function analyzeLogEntry(input: AnalyzeLogEntryInput): Promise<AnalyzeLogEntryOutput> {
  return analyzeLogEntryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeLogEntryPrompt',
  input: {schema: AnalyzeLogEntryInputSchema},
  output: {schema: AnalyzeLogEntryOutputSchema},
  prompt: `You are an AI expert in debugging software.

You will analyze the provided log entry and provide a detailed analysis of the issue, along with suggestions for debugging the problem.

Log Entry:
{{logEntry}}`,
});

const analyzeLogEntryFlow = ai.defineFlow(
  {
    name: 'analyzeLogEntryFlow',
    inputSchema: AnalyzeLogEntryInputSchema,
    outputSchema: AnalyzeLogEntryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
