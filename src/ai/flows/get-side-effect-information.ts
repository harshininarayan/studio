// This file is machine-generated - edit with care!

'use server';

/**
 * @fileOverview Provides information about potential side effects of a product based on user characteristics.
 *
 * - getSideEffectInformation - A function that gets side effect information.
 * - GetSideEffectInformationInput - The input type for the getSideEffectInformation function.
 * - GetSideEffectInformationOutput - The return type for the getSideEffectInformation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetSideEffectInformationInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  userCharacteristics: z
    .string()
    .describe('The characteristics of the user (e.g., age, pre-existing conditions).'),
});
export type GetSideEffectInformationInput = z.infer<
  typeof GetSideEffectInformationInputSchema
>;

const GetSideEffectInformationOutputSchema = z.object({
  sideEffects: z
    .string()
    .describe(
      'A summary of potential side effects for the given product and user characteristics.'
    ),
});
export type GetSideEffectInformationOutput = z.infer<
  typeof GetSideEffectInformationOutputSchema
>;

export async function getSideEffectInformation(
  input: GetSideEffectInformationInput
): Promise<GetSideEffectInformationOutput> {
  return getSideEffectInformationFlow(input);
}

const getSideEffectInformationPrompt = ai.definePrompt({
  name: 'getSideEffectInformationPrompt',
  input: {schema: GetSideEffectInformationInputSchema},
  output: {schema: GetSideEffectInformationOutputSchema},
  prompt: `You are a medical expert. Based on the following product and user characteristics, provide a summary of potential side effects.

  Product: {{productName}}
  User Characteristics: {{{userCharacteristics}}}

  Potential Side Effects:`,
});

const getSideEffectInformationFlow = ai.defineFlow(
  {
    name: 'getSideEffectInformationFlow',
    inputSchema: GetSideEffectInformationInputSchema,
    outputSchema: GetSideEffectInformationOutputSchema,
  },
  async input => {
    const {output} = await getSideEffectInformationPrompt(input);
    return output!;
  }
);
