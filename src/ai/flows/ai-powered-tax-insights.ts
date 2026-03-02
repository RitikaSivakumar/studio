'use server';

/**
 * @fileOverview An AI-powered tax insights tool for predicting future tax liabilities.
 *
 * - predictTaxLiability - A function that predicts future tax liabilities.
 * - PredictTaxLiabilityInput - The input type for the predictTaxLiability function.
 * - PredictTaxLiabilityOutput - The return type for the predictTaxLiability function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictTaxLiabilityInputSchema = z.object({
  historicalTaxData: z.string().describe('Historical tax data in JSON format.'),
  currentTrends: z.string().describe('Current financial and market trends.'),
});
export type PredictTaxLiabilityInput = z.infer<typeof PredictTaxLiabilityInputSchema>;

const PredictTaxLiabilityOutputSchema = z.object({
  predictedTaxLiability: z
    .string()
    .describe('Predicted future tax liabilities with detailed explanations.'),
  optimizationStrategies: z
    .string()
    .describe('Tax optimization strategies based on the predictions.'),
});
export type PredictTaxLiabilityOutput = z.infer<typeof PredictTaxLiabilityOutputSchema>;

export async function predictTaxLiability(input: PredictTaxLiabilityInput): Promise<PredictTaxLiabilityOutput> {
  return predictTaxLiabilityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictTaxLiabilityPrompt',
  input: {schema: PredictTaxLiabilityInputSchema},
  output: {schema: PredictTaxLiabilityOutputSchema},
  prompt: `You are an AI-powered tax advisor. Analyze the provided historical tax data and current trends to predict future tax liabilities and suggest optimization strategies.

Historical Tax Data: {{{historicalTaxData}}}
Current Trends: {{{currentTrends}}}

Provide a detailed prediction of future tax liabilities and offer strategies to optimize tax planning.
`,
});

const predictTaxLiabilityFlow = ai.defineFlow(
  {
    name: 'predictTaxLiabilityFlow',
    inputSchema: PredictTaxLiabilityInputSchema,
    outputSchema: PredictTaxLiabilityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
