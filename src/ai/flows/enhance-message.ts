'use server';

/**
 * @fileOverview An AI agent that enhances user messages to make them more professional.
 *
 * - enhanceMessage - A function that enhances the message.
 * - EnhanceMessageInput - The input type for the enhanceMessage function.
 * - EnhanceMessageOutput - The return type for the enhanceMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceMessageInputSchema = z.object({
  message: z.string().describe('The message to enhance.'),
});
export type EnhanceMessageInput = z.infer<typeof EnhanceMessageInputSchema>;

const EnhanceMessageOutputSchema = z.object({
  enhancedMessage: z.string().describe('The enhanced message.'),
});
export type EnhanceMessageOutput = z.infer<typeof EnhanceMessageOutputSchema>;

export async function enhanceMessage(input: EnhanceMessageInput): Promise<EnhanceMessageOutput> {
  return enhanceMessageFlow(input);
}

const enhanceMessagePrompt = ai.definePrompt({
  name: 'enhanceMessagePrompt',
  input: {schema: EnhanceMessageInputSchema},
  output: {schema: EnhanceMessageOutputSchema},
  prompt: `You are an AI assistant that enhances user messages to make them more professional. The user will provide a message, and you should return an enhanced version of the message that is more professional.  Do not change the meaning of the message, only make it sound more professional.

Original message: {{{message}}}`,
});

const enhanceMessageFlow = ai.defineFlow(
  {
    name: 'enhanceMessageFlow',
    inputSchema: EnhanceMessageInputSchema,
    outputSchema: EnhanceMessageOutputSchema,
  },
  async input => {
    const {output} = await enhanceMessagePrompt(input);
    return output!;
  }
);
