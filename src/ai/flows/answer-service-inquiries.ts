'use server';
/**
 * @fileOverview A Genkit flow for answering service inquiries about Chohan Space.
 *
 * - answerServiceInquiries - A function that handles service inquiries and provides helpful answers.
 * - AnswerServiceInquiriesInput - The input type for the answerServiceInquiries function.
 * - AnswerServiceInquiriesOutput - The return type for the answerServiceInquiries function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerServiceInquiriesInputSchema = z.object({
  query: z.string().describe('The service inquiry question from the user.'),
});
export type AnswerServiceInquiriesInput = z.infer<
  typeof AnswerServiceInquiriesInputSchema
>;

const AnswerServiceInquiriesOutputSchema = z.object({
  answer: z.string().describe('The answer to the service inquiry.'),
});
export type AnswerServiceInquiriesOutput = z.infer<
  typeof AnswerServiceInquiriesOutputSchema
>;

export async function answerServiceInquiries(
  input: AnswerServiceInquiriesInput
): Promise<AnswerServiceInquiriesOutput> {
  return answerServiceInquiriesFlow(input);
}

const getWebDevelopmentOfferings = ai.defineTool({
  name: 'getWebDevelopmentOfferings',
  description: 'Returns the current web development offerings of Chohan Space.',
  inputSchema: z.object({}),
  outputSchema: z.string(),
},
async () => {
  // TODO: Implement the actual logic to fetch web development offerings from Chohan Space
  return "Chohan Space offers a range of web development services, including custom website design, e-commerce solutions, and website maintenance.";
}
);

const prompt = ai.definePrompt({
  name: 'answerServiceInquiriesPrompt',
  input: {schema: AnswerServiceInquiriesInputSchema},
  output: {schema: AnswerServiceInquiriesOutputSchema},
  tools: [getWebDevelopmentOfferings],
  prompt: `You are a chatbot for Chohan Space, a web development company. You are a large language model trained by Chohan Space. Answer the following question about Chohan Space's services:

Question: {{{query}}}

If the question asks about web development offerings, use the getWebDevelopmentOfferings tool to get the current offerings.`,
});

const answerServiceInquiriesFlow = ai.defineFlow(
  {
    name: 'answerServiceInquiriesFlow',
    inputSchema: AnswerServiceInquiriesInputSchema,
    outputSchema: AnswerServiceInquiriesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
