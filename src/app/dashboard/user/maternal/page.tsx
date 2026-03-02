
"use client";

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { useStore } from '@/lib/store';
import { 
  Baby, 
  Utensils, 
  HeartPulse, 
  Calendar, 
  Wallet, 
  HelpingHand,
  TrendingUp,
  MessageCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

export default function MaternalDashboard() {
  const { user } = useStore();

  if (!user || !user.maternal_support) return null;

  const isFemale = user.gender === 'Female';

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-10">
        <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline text-primary flex items-center gap-2">
              <Baby className="h-8 w-8" />
              {isFemale ? 'Maternal Wellness Portal' : 'Partner Support Portal'}
            </h1>
            <p className="text-muted-foreground mt-2">
              {isFemale ? 'Your comprehensive guide through the pregnancy journey.' : 'How to be the best emotional and financial support system.'}
            </p>
          </div>
          <div className="p-4 bg-primary/10 rounded-2xl flex items-center gap-4 border border-primary/10">
            <div>
              <p className="text-xs uppercase tracking-widest text-primary font-bold">Estimated Stage</p>
              <p className="text-lg font-bold">2nd Trimester</p>
            </div>
            <Progress value={45} className="w-24 h-2" />
          </div>
        </header>

        {isFemale ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Utensils className="h-5 w-5 text-emerald-500" />
                  Dietary Plans
                </CardTitle>
                <CardDescription>Nutrition tailored for your current stage.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-100">
                  <p className="text-xs font-bold text-emerald-700 uppercase">Pro-tip</p>
                  <p className="text-sm">Increase folic acid and iron intake this month. Focus on leafy greens.</p>
                </div>
                <Button variant="outline" className="w-full">View Detailed Menu</Button>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HeartPulse className="h-5 w-5 text-rose-500" />
                  Mental Wellness
                </CardTitle>
                <CardDescription>Managing emotional shifts and anxiety.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">Practicing prenatal meditation can reduce stress by up to 30% for both you and your baby.</p>
                <Button variant="outline" className="w-full">Guided Meditation</Button>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-purple-500" />
                  Maternal AI Chat
                </CardTitle>
                <CardDescription>Ask pregnancy related questions 24/7.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">Get instant answers about symptoms, safety, and care.</p>
                <Button className="w-full bg-purple-600 hover:bg-purple-700">Start AI Consultation</Button>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-8">
              <Card className="border-none shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <HelpingHand className="h-5 w-5 text-primary" />
                    Emotional Support Guide
                  </CardTitle>
                  <CardDescription>Understanding your partner's changes.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-3 bg-primary/5 rounded-lg border border-primary/10">
                      <p className="font-bold text-sm">Active Listening</p>
                      <p className="text-xs text-muted-foreground">Sometimes she doesn't need solutions, just a listening ear for her physical discomforts.</p>
                    </div>
                    <div className="p-3 bg-primary/5 rounded-lg border border-primary/10">
                      <p className="font-bold text-sm">Managing Mood Swings</p>
                      <p className="text-xs text-muted-foreground">Hormonal shifts are intense. Stay patient and offer reassurance often.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-accent" />
                    Appointment Tracker
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">Sync with her medical calendar to never miss a prenatal checkup.</p>
                  <Button variant="outline" className="w-full">Sync Calendars</Button>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-8">
              <Card className="border-none shadow-sm overflow-hidden">
                <div className="bg-emerald-600 p-6 text-white">
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Wallet className="h-5 w-5" />
                    Financial Planning
                  </CardTitle>
                  <p className="text-emerald-100 text-sm mt-1">Plan for the future with confidence.</p>
                </div>
                <CardContent className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-slate-50 border">
                      <p className="text-xs text-muted-foreground uppercase tracking-widest">Savings Goal</p>
                      <p className="text-xl font-bold">$5,000</p>
                      <Progress value={65} className="mt-2 h-1.5" />
                    </div>
                    <div className="p-4 rounded-xl bg-slate-50 border">
                      <p className="text-xs text-muted-foreground uppercase tracking-widest">Month Expense</p>
                      <p className="text-xl font-bold">$840</p>
                      <p className="text-[10px] text-emerald-600 mt-1">↓ 12% vs last month</p>
                    </div>
                  </div>
                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">Open Budget Assistant</Button>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-amber-500" />
                    Market Insights
                  </CardTitle>
                  <CardDescription>Trending baby products and cost tracking.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Diaper prices are expected to rise by 5% next month. Consider stocking up now.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        <div className="mt-12 text-center">
          <p className="text-xs text-muted-foreground max-w-lg mx-auto italic">
            "The most important work you will ever do will be within the walls of your own home." — Harold B. Lee
          </p>
        </div>
      </main>
    </div>
  );
}
