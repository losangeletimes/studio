'use server';

/**
 * @fileOverview An AI-powered terminal command suggestion flow.
 *
 * - suggestAndExplainCommand - A function that suggests and explains terminal commands.
 * - SuggestAndExplainCommandInput - The input type for the suggestAndExplainCommand function.
 * - SuggestAndExplainCommandOutput - The return type for the suggestAndExplainCommand function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAndExplainCommandInputSchema = z.object({
  command: z.string().describe('The terminal command entered by the user.'),
  context: z
    .string()
    .describe(
      'The current context of the terminal, including the operating system, current directory, and recent commands.'
    ),
});
export type SuggestAndExplainCommandInput = z.infer<typeof SuggestAndExplainCommandInputSchema>;

const SuggestAndExplainCommandOutputSchema = z.object({
  suggestion: z.string().describe('A suggested command to try.'),
  explanation: z.string().describe('An explanation of the suggested command and how it can help.'),
});
export type SuggestAndExplainCommandOutput = z.infer<typeof SuggestAndExplainCommandOutputSchema>;

export async function suggestAndExplainCommand(
  input: SuggestAndExplainCommandInput
): Promise<SuggestAndExplainCommandOutput> {
  return suggestAndExplainCommandFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAndExplainCommandPrompt',
  input: {schema: SuggestAndExplainCommandInputSchema},
  output: {schema: SuggestAndExplainCommandOutputSchema},
  prompt: `You are an AI assistant helping a developer diagnose and fix issues using a terminal.
  The developer has entered the following command:
  {{command}}

  Given the following context:
  {{context}}

  Suggest a command to try and explain how it can help diagnose or fix the issue.
  Be concise and provide only the command and explanation.

  Suggestion:
  `, // Intentionally leave a space after "Suggestion:"
});

const suggestAndExplainCommandFlow = ai.defineFlow(
  {
    name: 'suggestAndExplainCommandFlow',
    inputSchema: SuggestAndExplainCommandInputSchema,
    outputSchema: SuggestAndExplainCommandOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    // The prompt is designed to have the LLM generate the text directly after "Suggestion:", so
    // we can post-process the string to split it into the command and the explanation.
    const suggestion = output!.text.split('\n')[0];
    const explanation = output!.text.split('\n').slice(1).join('\n');
    return {
      suggestion,
      explanation,
    };
  }
);
