
"use client";

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { useStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

const PHQ9_QUESTIONS = [
  "Little interest or pleasure in doing things",
  "Feeling down, depressed, or hopeless",
  "Trouble falling or staying asleep, or sleeping too much",
  "Feeling tired or having little energy",
  "Poor appetite or overeating",
  "Feeling bad about yourself — or that you are a failure",
  "Trouble concentrating on things, such as reading the newspaper or watching television",
  "Moving or speaking so slowly that other people could have noticed? Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual",
  "Thoughts that you would be better off dead or of hurting yourself in some way"
];

const GAD7_QUESTIONS = [
  "Feeling nervous, anxious or on edge",
  "Not being able to stop or control worrying",
  "Worrying too much about different things",
  "Trouble relaxing",
  "Being so restless that it is hard to sit still",
  "Becoming easily annoyed or irritable",
  "Feeling afraid as if something awful might happen"
];

const OPTIONS = [
  { label: "Not at all", value: 0 },
  { label: "Several days", value: 1 },
  { label: "More than half the days", value: 2 },
  { label: "Nearly every day", value: 3 }
];

export default function AssessmentPage() {
  const { user, addAssessment } = useStore();
  const router = useRouter();
  const [phq9Answers, setPhq9Answers] = useState<number[]>(new Array(PHQ9_QUESTIONS.length).fill(-1));
  const [gad7Answers, setGad7Answers] = useState<number[]>(new Array(GAD7_QUESTIONS.length).fill(-1));
  const [result, setResult] = useState<{ type: string; score: number; severity: string } | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  const calculateSeverity = (type: string, score: number) => {
    if (type === 'PHQ-9') {
      if (score <= 4) return 'Minimal';
      if (score <= 9) return 'Mild';
      if (score <= 14) return 'Moderate';
      if (score <= 19) return 'Moderately Severe';
      return 'Severe';
    } else {
      if (score <= 4) return 'Minimal';
      if (score <= 9) return 'Mild';
      if (score <= 14) return 'Moderate';
      return 'Severe';
    }
  };

  const submitAssessment = (type: string) => {
    const answers = type === 'PHQ-9' ? phq9Answers : gad7Answers;
    if (answers.includes(-1)) return alert("Please answer all questions");
    
    const score = answers.reduce((a, b) => a + b, 0);
    const severity = calculateSeverity(type, score);
    
    const assessment = {
      user_id: user?.id!,
      type: type as any,
      score,
      severity,
      date: new Date().toISOString()
    };

    addAssessment(assessment);
    setResult({ type, score, severity });
  };

  if (!isMounted || !user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-4xl mx-auto px-6 py-10">
        <header className="mb-8">
          <h1 className="text-3xl font-bold font-headline text-primary">Wellness Assessments</h1>
          <p className="text-muted-foreground mt-2">Standardized clinical tools to help identify and monitor symptoms.</p>
        </header>

        {result ? (
          <div className="space-y-6 animate-in zoom-in-95 duration-300">
            <Card className="border-2 border-primary/20 shadow-lg">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  {result.severity === 'Severe' || result.severity === 'Moderately Severe' ? (
                    <AlertCircle className="h-16 w-16 text-destructive" />
                  ) : (
                    <CheckCircle2 className="h-16 w-16 text-emerald-500" />
                  )}
                </div>
                <CardTitle className="text-2xl">{result.type} Result</CardTitle>
                <CardDescription>Your reported symptoms indicate</CardDescription>
                <div className="mt-4">
                  <span className={`text-3xl font-bold px-6 py-2 rounded-full ${
                    result.severity === 'Severe' || result.severity === 'Moderately Severe' ? 'bg-destructive/10 text-destructive' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    {result.severity} Symptoms
                  </span>
                </div>
              </CardHeader>
              <CardContent className="text-center pt-6">
                <p className="text-muted-foreground mb-4">Total Score: {result.score}</p>
                { (result.severity === 'Severe' || result.severity === 'Moderately Severe') && (
                  <Alert variant="destructive" className="max-w-md mx-auto text-left">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Critical Risk Alert</AlertTitle>
                    <AlertDescription>
                      Your mental health score indicates critical risk. We strongly recommend consulting a specialist immediately.
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
              <CardFooter className="flex justify-center pb-10 gap-4">
                <Button variant="outline" onClick={() => setResult(null)}>Take Another Test</Button>
                {(result.severity === 'Severe' || result.severity === 'Moderately Severe') ? (
                  <Button variant="default" className="bg-destructive hover:bg-destructive/90 text-white" onClick={() => router.push('/dashboard/user/doctors')}>
                    Book Doctor Appointment <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                ) : (
                  <Button variant="default" onClick={() => router.push('/dashboard/user')}>Return to Dashboard</Button>
                )}
              </CardFooter>
            </Card>
          </div>
        ) : (
          <Tabs defaultValue="phq9">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="phq9">PHQ-9 (Depression)</TabsTrigger>
              <TabsTrigger value="gad7">GAD-7 (Anxiety)</TabsTrigger>
            </TabsList>

            <TabsContent value="phq9">
              <Card className="border-none shadow-sm">
                <CardHeader>
                  <CardTitle>PHQ-9 Patient Health Questionnaire</CardTitle>
                  <CardDescription>Over the last 2 weeks, how often have you been bothered by any of the following problems?</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {PHQ9_QUESTIONS.map((q, qIdx) => (
                    <div key={qIdx} className="space-y-3">
                      <Label className="text-base font-medium leading-tight">{qIdx + 1}. {q}</Label>
                      <RadioGroup className="flex flex-col sm:flex-row gap-4 sm:gap-6 pt-2" onValueChange={(val) => {
                        const newAnswers = [...phq9Answers];
                        newAnswers[qIdx] = parseInt(val);
                        setPhq9Answers(newAnswers);
                      }}>
                        {OPTIONS.map((opt) => (
                          <div key={opt.value} className="flex items-center space-x-2">
                            <RadioGroupItem value={opt.value.toString()} id={`phq9-${qIdx}-${opt.value}`} />
                            <Label htmlFor={`phq9-${qIdx}-${opt.value}`} className="font-normal cursor-pointer">{opt.label}</Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>
                  ))}
                </CardContent>
                <CardFooter className="flex justify-end pt-6 border-t">
                  <Button onClick={() => submitAssessment('PHQ-9')}>Calculate Score</Button>
                </CardFooter>
              </Card>
            </TabsContent>

            <TabsContent value="gad7">
              <Card className="border-none shadow-sm">
                <CardHeader>
                  <CardTitle>GAD-7 Generalized Anxiety Disorder</CardTitle>
                  <CardDescription>Over the last 2 weeks, how often have you been bothered by the following problems?</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {GAD7_QUESTIONS.map((q, qIdx) => (
                    <div key={qIdx} className="space-y-3">
                      <Label className="text-base font-medium leading-tight">{qIdx + 1}. {q}</Label>
                      <RadioGroup className="flex flex-col sm:flex-row gap-4 sm:gap-6 pt-2" onValueChange={(val) => {
                        const newAnswers = [...gad7Answers];
                        newAnswers[qIdx] = parseInt(val);
                        setGad7Answers(newAnswers);
                      }}>
                        {OPTIONS.map((opt) => (
                          <div key={opt.value} className="flex items-center space-x-2">
                            <RadioGroupItem value={opt.value.toString()} id={`gad7-${qIdx}-${opt.value}`} />
                            <Label htmlFor={`gad7-${qIdx}-${opt.value}`} className="font-normal cursor-pointer">{opt.label}</Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>
                  ))}
                </CardContent>
                <CardFooter className="flex justify-end pt-6 border-t">
                  <Button onClick={() => submitAssessment('GAD-7')}>Calculate Score</Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        )}
      </main>
    </div>
  );
}
