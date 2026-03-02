'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { AIFormState, getTaxPrediction } from './actions';
import { Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const initialState: AIFormState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        'Predict Liability'
      )}
    </Button>
  );
}

export function AITaxInsightsForm() {
  const [state, formAction] = useActionState(getTaxPrediction, initialState);
  const { toast } = useToast();
  
  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    }
  }, [state, toast]);


  return (
    <div className="space-y-8">
      <form action={formAction}>
        <Card>
          <CardHeader>
            <CardTitle>AI-Powered Tax Insights</CardTitle>
            <CardDescription>
              Analyze historical data and current trends to predict future tax
              liabilities and get optimization strategies.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="historicalTaxData">Historical Tax Data</Label>
              <Textarea
                id="historicalTaxData"
                name="historicalTaxData"
                placeholder='e.g., {"2022": {"income": 500000, "tax_paid": 75000}, "2023": {"income": 550000, "tax_paid": 82500}}'
                className="min-h-32 font-code"
                required
              />
              {state.fieldErrors?.historicalTaxData && <p className="text-sm text-destructive">{state.fieldErrors.historicalTaxData.join(', ')}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="currentTrends">Current Financial & Market Trends</Label>
              <Textarea
                id="currentTrends"
                name="currentTrends"
                placeholder="e.g., Revenue growth at 15% YoY, new government tax incentives for digital services, increased operational costs due to inflation."
                className="min-h-32"
                required
              />
              {state.fieldErrors?.currentTrends && <p className="text-sm text-destructive">{state.fieldErrors.currentTrends.join(', ')}</p>}
            </div>
          </CardContent>
          <CardFooter className="flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Our AI will analyze the data to provide actionable insights.
            </p>
            <SubmitButton />
          </CardFooter>
        </Card>
      </form>

      {state.data && (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold font-headline flex items-center gap-2">
                <Sparkles className="text-primary"/>
                Analysis Results
            </h2>
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Predicted Tax Liability</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm dark:prose-invert max-w-none">
                <p>{state.data.predictedTaxLiability}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Optimization Strategies</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm dark:prose-invert max-w-none">
                <p>{state.data.optimizationStrategies}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
