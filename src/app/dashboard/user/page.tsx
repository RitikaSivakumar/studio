"use client";

import React, { useEffect, useState } from 'react';
import { useStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  ClipboardCheck, 
  MessageCircle, 
  BookHeart, 
  Users, 
  Calendar, 
  TrendingUp, 
  Baby,
  ArrowRight
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';

export default function UserDashboard() {
  const { user } = useStore();
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && !user) {
      router.push('/');
    }
  }, [user, router, isMounted]);

  if (!isMounted || !user) {
    return null;
  }

  const mainActions = [
    {
      title: 'Mental Health Assessments',
      desc: 'Take GAD-7 or PHQ-9 tests to track your well-being.',
      icon: ClipboardCheck,
      color: 'bg-blue-500/20 text-blue-400',
      link: '/dashboard/user/assessments',
    },
    {
      title: 'AI Emotional Support',
      desc: 'Chat with Sugam AI for empathetic conversations.',
      icon: MessageCircle,
      color: 'bg-purple-500/20 text-purple-400',
      link: '/dashboard/user/chat',
    },
    {
      title: 'Digital Wellness Diary',
      desc: 'Journal your thoughts and track your daily moods.',
      icon: BookHeart,
      color: 'bg-rose-500/20 text-rose-400',
      link: '/dashboard/user/diary',
    },
    {
      title: 'Consult a Specialist',
      desc: 'Connect with certified doctors for professional guidance.',
      icon: Calendar,
      color: 'bg-indigo-500/20 text-indigo-400',
      link: '/dashboard/user/doctors',
    },
    {
      title: 'Peer Support Forum',
      desc: 'Connect anonymously with people sharing similar struggles.',
      icon: Users,
      color: 'bg-teal-500/20 text-teal-400',
      link: '/dashboard/user/community',
    },
  ];

  const showMaternal = user.maternal_support;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-6 py-10">
        <header className="mb-10">
          <h1 className="text-3xl font-bold font-headline mb-2 text-primary">
            Hello, {user.name} 
            <span className="text-sm font-normal text-muted-foreground ml-2 opacity-60">({user.anonymous_id})</span>
          </h1>
          <p className="text-muted-foreground italic text-lg font-light">"Your mind is a garden. Your thoughts are the seeds. You can grow flowers, or you can grow weeds."</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mainActions.map((action, idx) => (
            <Card key={idx} className="hover:shadow-2xl hover:shadow-primary/10 transition-all cursor-pointer border-primary/10 bg-card/60 backdrop-blur-sm group" onClick={() => router.push(action.link)}>
              <CardHeader className="flex flex-row items-center space-x-4">
                <div className={`p-4 rounded-xl ${action.color} group-hover:scale-110 transition-transform`}>
                  <action.icon className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="text-xl font-headline group-hover:text-primary transition-colors">{action.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4 text-muted-foreground/80">{action.desc}</CardDescription>
                <Button variant="ghost" size="sm" className="p-0 text-primary hover:bg-transparent hover:translate-x-1 transition-all">
                  Explore <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}

          {showMaternal && (
            <Card 
              className="hover:shadow-2xl hover:shadow-primary/20 transition-all cursor-pointer border-2 border-primary/20 bg-primary/10 shadow-lg group"
              onClick={() => router.push('/dashboard/user/maternal')}
            >
              <CardHeader className="flex flex-row items-center space-x-4">
                <div className="p-4 rounded-xl bg-primary/20 text-primary group-hover:scale-110 transition-transform">
                  <Baby className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="text-xl font-headline">Maternal Support</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4 text-muted-foreground/90">
                  {user.gender === 'Female' 
                    ? 'Tailored pregnancy wellness, nutrition, and emotional guidance.' 
                    : 'Guidance on supporting your partner and financial planning.'}
                </CardDescription>
                <Button variant="default" size="sm" className="bg-primary text-primary-foreground shadow-lg shadow-primary/20 group-hover:px-6 transition-all">
                  Enter Maternal Portal <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        <section className="mt-12">
          <Card className="border-primary/10 bg-card/40 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <TrendingUp className="h-5 w-5 text-primary" />
                Recent Wellness Stats
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
                <div className="p-6 bg-secondary/30 rounded-xl border border-primary/5">
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2 font-semibold">Assessment Status</p>
                  <p className="font-bold text-xl text-primary">Up to date</p>
                </div>
                <div className="p-6 bg-secondary/30 rounded-xl border border-primary/5">
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2 font-semibold">Journal Streak</p>
                  <p className="font-bold text-xl text-primary">2 Days</p>
                </div>
                <div className="p-6 bg-secondary/30 rounded-xl border border-primary/5">
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2 font-semibold">Next Appointment</p>
                  <p className="font-bold text-xl text-primary">None scheduled</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}