import { AITaxInsightsForm } from './ai-tax-insights-form';

export default function AIInsightsPage() {
  return (
    <div>
        <div className="mb-6">
          <h1 className="text-3xl font-bold font-headline tracking-tight">AI Tax Insights Tool</h1>
          <p className="text-muted-foreground">
            Leverage AI to forecast tax liabilities and optimize your financial strategy.
          </p>
        </div>
      <AITaxInsightsForm />
    </div>
  );
}
