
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
  ArrowRight,
  Sparkles,
  Video,
  PhoneCall
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import ConsultationRoom from '@/components/shared/ConsultationRoom';

export default function UserDashboard() {
  const { user, activeCall, setActiveCall } = useStore();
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

  const handleJoinCall = () => {
    if (activeCall) {
      setActiveCall({ ...activeCall, status: 'CONNECTED' });
    }
  };

  const mainActions = [
    {
      title: 'Mental Health Assessments',
      desc: 'Track your well-being with clinical tests.',
      icon: ClipboardCheck,
      color: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      link: '/dashboard/user/assessments',
    },
    {
      title: 'AI Emotional Support',
      desc: 'Speak to Sugam AI for real-time analysis.',
      icon: MessageCircle,
      color: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      link: '/dashboard/user/chat',
    },
    {
      title: 'Digital Wellness Diary',
      desc: 'Journal thoughts and monitor daily moods.',
      icon: BookHeart,
      color: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
      link: '/dashboard/user/diary',
    },
    {
      title: 'Consult a Specialist',
      desc: 'Book sessions with certified professionals.',
      icon: Calendar,
      color: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
      link: '/dashboard/user/doctors',
    },
    {
      title: 'Peer Support Sanctuary',
      desc: 'Connect anonymously with the community.',
      icon: Users,
      color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      link: '/dashboard/user/community',
    },
  ];

  return (
    <div className="min-h-screen bg-background relative">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />
      <Navbar />
      <ConsultationRoom />
      
      <main className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        
        {/* Incoming Call Alert */}
        {activeCall && activeCall.status === 'CALLING' && (
          <div className="mb-12 animate-in slide-in-from-top-4 duration-500">
            <Card className="glass-card border-2 border-primary/50 shadow-[0_0_50px_rgba(59,130,246,0.3)] bg-primary/10 overflow-hidden">
              <div className="p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <div className="h-16 w-16 bg-primary rounded-3xl flex items-center justify-center animate-pulse">
                      <PhoneCall className="h-8 w-8 text-white" />
                    </div>
                    <div className="absolute -top-1 -right-1 h-4 w-4 bg-emerald-500 rounded-full border-2 border-background" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black font-headline text-white">Your Doctor is Calling</h2>
                    <p className="text-primary font-bold uppercase tracking-widest text-xs mt-1">Ready for your secure consultation</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Button variant="ghost" className="text-white hover:bg-white/10 rounded-2xl h-14 px-8 font-bold" onClick={() => setActiveCall(null)}>
                    Decline
                  </Button>
                  <Button className="bg-primary hover:bg-primary/90 text-white rounded-2xl h-14 px-10 font-black text-lg shadow-xl shadow-primary/20" onClick={handleJoinCall}>
                    Join Consultation
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        <header className="mb-12 flex flex-col md:flex-row justify-between items-end gap-6 animate-in fade-in slide-in-from-left-4 duration-700">
          <div>
            <h1 className="text-5xl font-black font-headline mb-4 text-white">
              Welcome back, {user.name}
            </h1>
            <div className="flex items-center gap-3">
              <span className="px-4 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase">
                {user.anonymous_id}
              </span>
              <p className="text-muted-foreground italic font-light">
                "Quiet the mind, and the soul will speak."
              </p>
            </div>
          </div>
          <div className="p-4 glass-card rounded-2xl flex items-center gap-4 animate-in fade-in slide-in-from-right-4 duration-700">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Wellness Pulse</p>
              <p className="text-xl font-bold text-white">High Clarity</p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mainActions.map((action, idx) => (
            <Card 
              key={idx} 
              className="glass-card border-none hover:shadow-[0_0_40px_rgba(59,130,246,0.15)] hover:-translate-y-2 transition-all duration-500 cursor-pointer group rounded-3xl" 
              onClick={() => router.push(action.link)}
            >
              <CardHeader className="flex flex-row items-center space-x-5 pt-8">
                <div className={`p-5 rounded-2xl ${action.color} border group-hover:scale-110 transition-all duration-500 shadow-lg`}>
                  <action.icon className="h-7 w-7" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-headline group-hover:text-primary transition-colors text-white">{action.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pb-8">
                <CardDescription className="mb-6 text-muted-foreground text-base leading-relaxed">{action.desc}</CardDescription>
                <div className="flex items-center text-primary font-bold group-hover:translate-x-2 transition-transform">
                  Explore Sanctuary <ArrowRight className="ml-2 h-5 w-5" />
                </div>
              </CardContent>
            </Card>
          ))}

          {user.maternal_support && (
            <Card 
              className="relative overflow-hidden glass-card border-2 border-primary/30 rounded-3xl hover:-translate-y-2 transition-all duration-500 cursor-pointer group shadow-[0_0_50px_rgba(59,130,246,0.2)]"
              onClick={() => router.push('/dashboard/user/maternal')}
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-125 transition-transform duration-700">
                <Baby className="h-32 w-32 text-primary" />
              </div>
              <CardHeader className="flex flex-row items-center space-x-5 pt-8">
                <div className="p-5 rounded-2xl bg-primary text-primary-foreground group-hover:scale-110 transition-all duration-500 shadow-xl shadow-primary/20">
                  <Baby className="h-7 w-7" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-headline text-white">Maternal Portal</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pb-8 relative z-10">
                <CardDescription className="mb-6 text-muted-foreground text-base leading-relaxed">
                  {user.gender === 'Female' 
                    ? 'Specialized prenatal wellness, nutrition, and mental care.' 
                    : 'Guidance on supporting your partner and future planning.'}
                </CardDescription>
                <Button variant="default" className="w-full h-12 rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg shadow-xl shadow-primary/30">
                  Enter Portal <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        <section className="mt-16 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <Card className="glass-card border-none rounded-3xl overflow-hidden shadow-2xl">
            <div className="h-2 bg-gradient-to-r from-primary via-accent to-primary animate-gradient" />
            <CardHeader className="pt-10">
              <CardTitle className="flex items-center gap-3 font-headline text-3xl text-white">
                <TrendingUp className="h-8 w-8 text-primary" />
                Wellness Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="pb-12">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                {[
                  { label: "Assessment Status", value: "Optimal", color: "text-emerald-400" },
                  { label: "Journal Streak", value: "2 Days", color: "text-primary" },
                  { label: "Active Connections", value: "3 Members", color: "text-accent" }
                ].map((stat, i) => (
                  <div key={i} className="p-8 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-all text-center group">
                    <p className="text-xs text-muted-foreground uppercase tracking-[0.2em] mb-4 font-bold opacity-70 group-hover:opacity-100">{stat.label}</p>
                    <p className={`text-3xl font-black ${stat.color} group-hover:scale-110 transition-transform`}>{stat.value}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
