'use server';
/**
 * @fileOverview An AI agent to provide information about web development topics.
 *
 * - provideWebDevInfo - A function that handles the process of providing web development information.
 * - ProvideWebDevInfoInput - The input type for the provideWebDevInfo function.
 * - ProvideWebDevInfoOutput - The return type for the provideWebDevInfo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideWebDevInfoInputSchema = z.object({
  query: z.string().describe('The user query about web development.'),
});
export type ProvideWebDevInfoInput = z.infer<typeof ProvideWebDevInfoInputSchema>;

const ProvideWebDevInfoOutputSchema = z.object({
  answer: z.string().describe('The answer to the user query about web development.'),
});
export type ProvideWebDevInfoOutput = z.infer<typeof ProvideWebDevInfoOutputSchema>;

export async function provideWebDevInfo(input: ProvideWebDevInfoInput): Promise<ProvideWebDevInfoOutput> {
  return provideWebDevInfoFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideWebDevInfoPrompt',
  input: {schema: ProvideWebDevInfoInputSchema},
  output: {schema: ProvideWebDevInfoOutputSchema},
  prompt: `You are a web development expert and a large language model trained by Chohan Space. Answer the following question about web development:

  {{query}}`,
});

const provideWebDevInfoFlow = ai.defineFlow(
  {
    name: 'provideWebDevInfoFlow',
    inputSchema: ProvideWebDevInfoInputSchema,
    outputSchema: ProvideWebDevInfoOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
