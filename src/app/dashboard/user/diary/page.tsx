
"use client";

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useStore, DiaryEntry } from '@/lib/store';
import { format } from 'date-fns';
import { 
  Smile, 
  Meh, 
  Frown, 
  Plus, 
  Calendar as CalendarIcon,
  BookOpen
} from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { useRouter } from 'next/navigation';

const MOODS = [
  { label: 'Happy', icon: Smile, color: 'text-emerald-500', bg: 'bg-emerald-100', value: 5 },
  { label: 'Okay', icon: Meh, color: 'text-blue-500', bg: 'bg-blue-100', value: 3 },
  { label: 'Stressed', icon: Frown, color: 'text-amber-500', bg: 'bg-amber-100', value: 2 },
  { label: 'Sad', icon: Frown, color: 'text-rose-500', bg: 'bg-rose-100', value: 1 },
];

export default function DiaryPage() {
  const { user, diary, addDiaryEntry } = useStore();
  const router = useRouter();
  const [entryText, setEntryText] = useState('');
  const [selectedMood, setSelectedMood] = useState('Happy');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  const handleSubmit = () => {
    if (!entryText.trim()) return;
    const newEntry: DiaryEntry = {
      id: Math.random().toString(36).substr(2, 9),
      user_id: user?.id!,
      entry: entryText,
      mood: selectedMood,
      date: new Date().toISOString()
    };
    addDiaryEntry(newEntry);
    setEntryText('');
    setSelectedMood('Happy');
  };

  const chartData = diary.slice().reverse().map(e => ({
    date: format(new Date(e.date), 'MM/dd'),
    moodValue: MOODS.find(m => m.label === e.mood)?.value || 3
  }));

  const chartConfig = {
    moodValue: {
      label: "Mood Score",
      color: "hsl(var(--primary))",
    },
  };

  if (!isMounted || !user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="font-headline">How are you today?</CardTitle>
              <CardDescription>Pour your heart out. This is a private, encrypted space.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label>Select your mood</Label>
                <div className="flex flex-wrap gap-3">
                  {MOODS.map((m) => (
                    <Button
                      key={m.label}
                      variant="outline"
                      className={`h-14 px-6 flex items-center gap-2 rounded-xl transition-all ${
                        selectedMood === m.label ? `${m.bg} border-${m.color.split('-')[1]}-500 shadow-sm scale-105` : 'hover:bg-muted'
                      }`}
                      onClick={() => setSelectedMood(m.label)}
                    >
                      <m.icon className={`h-5 w-5 ${m.color}`} />
                      <span className="font-medium">{m.label}</span>
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="entry">Write your entry</Label>
                <Textarea 
                  id="entry" 
                  placeholder="Today I felt..." 
                  className="min-h-[150px] resize-none border-none bg-muted/30 focus-visible:ring-1 focus-visible:ring-primary p-4"
                  value={entryText}
                  onChange={(e) => setEntryText(e.target.value)}
                />
              </div>

              <div className="flex justify-end">
                <Button className="rounded-xl px-8" onClick={handleSubmit}>
                  Save Entry <Plus className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <h2 className="text-xl font-bold font-headline flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              Past Entries
            </h2>
            {diary.length === 0 ? (
              <p className="text-muted-foreground italic">No entries yet. Start writing your story today.</p>
            ) : (
              <div className="grid gap-4">
                {diary.map((e) => {
                  const mood = MOODS.find(m => m.label === e.mood);
                  return (
                    <Card key={e.id} className="border-none shadow-sm hover:shadow-md transition-all">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${mood?.bg}`}>
                              {mood && <mood.icon className={`h-5 w-5 ${mood.color}`} />}
                            </div>
                            <div>
                              <p className="text-sm font-medium">{mood?.label}</p>
                              <p className="text-xs text-muted-foreground">{format(new Date(e.date), 'PPP')}</p>
                            </div>
                          </div>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-700 whitespace-pre-wrap">{e.entry}</p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-8">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-headline flex items-center gap-2">
                <CalendarIcon className="h-5 w-5 text-primary" />
                Mood Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              {chartData.length < 2 ? (
                <div className="h-40 flex items-center justify-center text-center p-4">
                  <p className="text-sm text-muted-foreground">Keep journaling for at least 2 days to see trends.</p>
                </div>
              ) : (
                <div className="h-48">
                   <ChartContainer config={chartConfig}>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="date" hide />
                        <YAxis domain={[0, 5]} hide />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Line 
                          type="monotone" 
                          dataKey="moodValue" 
                          stroke="hsl(var(--primary))" 
                          strokeWidth={3} 
                          dot={{ r: 4, fill: "hsl(var(--primary))" }} 
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-headline">Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-white rounded-lg border border-primary/10">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Weekly Mood</p>
                <p className="font-bold text-lg text-emerald-600">Stable</p>
              </div>
              <div className="p-3 bg-white rounded-lg border border-primary/10">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Journal Frequency</p>
                <p className="font-bold text-lg">Daily</p>
              </div>
              <p className="text-xs text-muted-foreground italic mt-4 text-center">
                "Small steps every day lead to big changes."
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
