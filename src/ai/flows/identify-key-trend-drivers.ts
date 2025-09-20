// This file is machine-generated - edit with care!

'use server';

/**
 * @fileOverview Identifies key trend drivers affecting demand forecasts for products.
 *
 * - identifyKeyTrendDrivers - A function that identifies key trend drivers.
 * - IdentifyKeyTrendDriversInput - The input type for the identifyKeyTrendDrivers function.
 * - IdentifyKeyTrendDriversOutput - The return type for the identifyKeyTrendDrivers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdentifyKeyTrendDriversInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  location: z.string().describe('The geographical location for the forecast.'),
  timeframe: z.string().describe('The specific timeframe (e.g., weekly, monthly, quarterly).'),
  weatherPatterns: z.string().describe('Data related to weather patterns.'),
  diseaseOutbreaks: z.string().describe('Data related to disease outbreaks.'),
  seasonalVariations: z.string().describe('Data related to seasonal variations.'),
});
export type IdentifyKeyTrendDriversInput = z.infer<
  typeof IdentifyKeyTrendDriversInputSchema
>;

const IdentifyKeyTrendDriversOutputSchema = z.object({
  keyTrendDrivers: z
    .string()
    .describe(
      'A summary of the key trend drivers affecting demand forecasts for the product.'
    ),
});
export type IdentifyKeyTrendDriversOutput = z.infer<
  typeof IdentifyKeyTrendDriversOutputSchema
>;

export async function identifyKeyTrendDrivers(
  input: IdentifyKeyTrendDriversInput
): Promise<IdentifyKeyTrendDriversOutput> {
  return identifyKeyTrendDriversFlow(input);
}

const identifyKeyTrendDriversPrompt = ai.definePrompt({
  name: 'identifyKeyTrendDriversPrompt',
  input: {schema: IdentifyKeyTrendDriversInputSchema},
  output: {schema: IdentifyKeyTrendDriversOutputSchema},
  prompt: `You are an expert analyst identifying key trend drivers affecting demand forecasts for products.

  Based on the following data related to weather patterns, disease outbreaks, and seasonal variations, identify and summarize the key trend drivers influencing the demand forecasts for {{productName}} in {{location}} during the {{timeframe}}.

  Weather Patterns: {{{weatherPatterns}}}
  Disease Outbreaks: {{{diseaseOutbreaks}}}
  Seasonal Variations: {{{seasonalVariations}}}

  Key Trend Drivers Summary:`,
});

const identifyKeyTrendDriversFlow = ai.defineFlow(
  {
    name: 'identifyKeyTrendDriversFlow',
    inputSchema: IdentifyKeyTrendDriversInputSchema,
    outputSchema: IdentifyKeyTrendDriversOutputSchema,
  },
  async input => {
    const {output} = await identifyKeyTrendDriversPrompt(input);
    return output!;
  }
);
