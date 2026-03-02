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
  { label: 'Happy', icon: Smile, color: 'text-emerald-400', bg: 'bg-emerald-500/20', value: 5 },
  { label: 'Okay', icon: Meh, color: 'text-blue-400', bg: 'bg-blue-500/20', value: 3 },
  { label: 'Stressed', icon: Frown, color: 'text-amber-400', bg: 'bg-amber-500/20', value: 2 },
  { label: 'Sad', icon: Frown, color: 'text-rose-400', bg: 'bg-rose-500/20', value: 1 },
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
          <Card className="border-primary/10 bg-card/60 backdrop-blur-sm shadow-xl">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">How are you today?</CardTitle>
              <CardDescription className="text-muted-foreground/70">Pour your heart out. This is a private, encrypted space.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label className="text-primary/80 uppercase tracking-widest text-xs font-bold">Select your mood</Label>
                <div className="flex flex-wrap gap-3">
                  {MOODS.map((m) => (
                    <Button
                      key={m.label}
                      variant="outline"
                      className={`h-16 px-6 flex items-center gap-3 rounded-xl transition-all border-primary/10 ${
                        selectedMood === m.label ? `${m.bg} border-primary/40 ring-2 ring-primary/20 scale-105 shadow-lg` : 'hover:bg-primary/10'
                      }`}
                      onClick={() => setSelectedMood(m.label)}
                    >
                      <m.icon className={`h-6 w-6 ${m.color}`} />
                      <span className={`font-bold ${selectedMood === m.label ? 'text-white' : 'text-muted-foreground'}`}>{m.label}</span>
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="entry" className="text-primary/80 uppercase tracking-widest text-xs font-bold">Write your entry</Label>
                <Textarea 
                  id="entry" 
                  placeholder="Today I felt..." 
                  className="min-h-[180px] resize-none border-primary/10 bg-background/50 focus-visible:ring-1 focus-visible:ring-primary p-6 text-lg font-light leading-relaxed"
                  value={entryText}
                  onChange={(e) => setEntryText(e.target.value)}
                />
              </div>

              <div className="flex justify-end pt-4">
                <Button className="rounded-xl px-10 h-12 text-lg shadow-lg shadow-primary/20" onClick={handleSubmit}>
                  Save Entry <Plus className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold font-headline flex items-center gap-2 text-primary">
              <BookOpen className="h-6 w-6" />
              Past Entries
            </h2>
            {diary.length === 0 ? (
              <div className="text-center py-20 bg-card/20 rounded-2xl border border-dashed border-primary/20">
                <BookOpen className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
                <p className="text-muted-foreground italic">No entries yet. Start writing your story today.</p>
              </div>
            ) : (
              <div className="grid gap-6">
                {diary.map((e) => {
                  const mood = MOODS.find(m => m.label === e.mood);
                  return (
                    <Card key={e.id} className="border-primary/5 bg-card/40 hover:bg-card/60 transition-all group">
                      <CardContent className="p-8">
                        <div className="flex justify-between items-start mb-6">
                          <div className="flex items-center gap-4">
                            <div className={`p-3 rounded-xl ${mood?.bg} border border-primary/10`}>
                              {mood && <mood.icon className={`h-6 w-6 ${mood.color}`} />}
                            </div>
                            <div>
                              <p className="text-lg font-bold text-primary">{mood?.label}</p>
                              <p className="text-sm text-muted-foreground opacity-70">{format(new Date(e.date), 'PPPP')}</p>
                            </div>
                          </div>
                        </div>
                        <p className="text-base leading-relaxed text-muted-foreground font-light whitespace-pre-wrap">{e.entry}</p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-8">
          <Card className="border-primary/10 bg-card/60 backdrop-blur-sm shadow-xl">
            <CardHeader>
              <CardTitle className="text-xl font-headline flex items-center gap-2 text-primary">
                <CalendarIcon className="h-5 w-5" />
                Mood Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              {chartData.length < 2 ? (
                <div className="h-48 flex items-center justify-center text-center p-6 border border-dashed border-primary/10 rounded-xl">
                  <p className="text-sm text-muted-foreground">Keep journaling for at least 2 days to see trends.</p>
                </div>
              ) : (
                <div className="h-56">
                   <ChartContainer config={chartConfig}>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData}>
                        <CartesianGrid stroke="hsl(var(--primary)/0.1)" strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="date" hide />
                        <YAxis domain={[0, 5]} hide />
                        <ChartTooltip content={<ChartTooltipContent className="bg-card border-primary/20" />} />
                        <Line 
                          type="monotone" 
                          dataKey="moodValue" 
                          stroke="hsl(var(--primary))" 
                          strokeWidth={4} 
                          dot={{ r: 6, fill: "hsl(var(--primary))", strokeWidth: 2, stroke: "white" }} 
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-primary/10 border-primary/20 shadow-xl overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-150 transition-transform">
              <Sparkles className="h-20 w-20 text-primary" />
            </div>
            <CardHeader>
              <CardTitle className="text-xl font-headline text-primary">Wellness Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 bg-background/40 rounded-xl border border-primary/10 backdrop-blur-sm">
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1 font-bold">Weekly Mood</p>
                <p className="font-bold text-2xl text-emerald-400">Stable</p>
              </div>
              <div className="p-4 bg-background/40 rounded-xl border border-primary/10 backdrop-blur-sm">
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1 font-bold">Journal Frequency</p>
                <p className="font-bold text-2xl text-primary">Daily</p>
              </div>
              <p className="text-sm text-muted-foreground italic mt-6 text-center font-light leading-relaxed">
                "Small steps every day lead to big changes. You are doing great."
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}