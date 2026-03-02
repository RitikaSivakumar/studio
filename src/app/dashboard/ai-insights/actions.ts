'use server';

import { predictTaxLiability, PredictTaxLiabilityInput, PredictTaxLiabilityOutput } from '@/ai/flows/ai-powered-tax-insights';
import { z } from 'zod';

const formSchema = z.object({
  historicalTaxData: z.string().min(10, 'Historical data must be at least 10 characters.'),
  currentTrends: z.string().min(10, 'Current trends must be at least 10 characters.'),
});

export type AIFormState = {
    data?: PredictTaxLiabilityOutput;
    error?: string;
    fieldErrors?: {
        historicalTaxData?: string[];
        currentTrends?: string[];
    }
}

export async function getTaxPrediction(
    prevState: AIFormState,
    formData: FormData
): Promise<AIFormState> {
  const rawFormData = {
    historicalTaxData: formData.get('historicalTaxData'),
    currentTrends: formData.get('currentTrends'),
  };

  const validatedFields = formSchema.safeParse(rawFormData);

  if (!validatedFields.success) {
    return {
      error: 'Invalid input provided.',
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await predictTaxLiability(validatedFields.data as PredictTaxLiabilityInput);
    return { data: result };
  } catch (error) {
    console.error(error);
    return {
      error: 'An unexpected error occurred while fetching the AI prediction.',
    };
  }
}
