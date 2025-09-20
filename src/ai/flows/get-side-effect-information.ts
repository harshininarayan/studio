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
  sideEffects: z.array(z.string()).describe('A list of potential side effects.'),
  isSafeToTake: z
    .boolean()
    .describe('A boolean indicating if the product is generally considered safe for the user.'),
  recommendation: z
    .string()
    .describe(
      'A detailed recommendation, including whether the product is safe to take and what precautions should be taken. This is not medical advice.'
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
  prompt: `You are a medical expert providing information about drug side effects. This is not medical advice. Based on the following product and user characteristics, provide a list of potential side effects, a determination of whether the product is generally safe to take for the user, and a detailed recommendation.

Product: {{productName}}
User Characteristics: {{{userCharacteristics}}}

Provide your analysis in the structured output format.`,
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
