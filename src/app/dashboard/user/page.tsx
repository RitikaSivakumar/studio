
"use client";

import React, { useEffect, useState } from 'react';
import { useStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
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
  PhoneCall,
  Clock,
  LayoutGrid,
  Heart,
  CheckCircle2,
  Circle
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import ConsultationRoom from '@/components/shared/ConsultationRoom';

export default function UserDashboard() {
  const { user, activeCall, setActiveCall, routines, toggleRoutine, medications, toggleMedication } = useStore();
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

  if (!isMounted || !user) return null;

  const handleJoinCall = () => {
    if (activeCall) {
      setActiveCall({ ...activeCall, status: 'CONNECTED' });
    }
  };

  const wellnessFeatures = [
    { title: 'Self-Checks', icon: ClipboardCheck, link: '/dashboard/user/assessments', color: 'text-blue-400' },
    { title: 'Sugam AI', icon: MessageCircle, link: '/dashboard/user/chat', color: 'text-purple-400' },
    { title: 'Diary', icon: BookHeart, link: '/dashboard/user/diary', color: 'text-rose-400' },
    { title: 'Community', icon: Users, link: '/dashboard/user/community', color: 'text-emerald-400' },
  ];

  return (
    <div className="min-h-screen bg-background relative">
      <Navbar />
      <ConsultationRoom />
      
      <main className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        
        {/* Incoming Call Alert */}
        {activeCall && activeCall.status === 'CALLING' && (
          <div className="mb-12 animate-in slide-in-from-top-4 duration-500">
            <Card className="glass-card border-2 border-primary/50 shadow-[0_0_50px_rgba(59,130,246,0.3)] bg-primary/10">
              <div className="p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                  <div className="h-16 w-16 bg-primary rounded-3xl flex items-center justify-center animate-pulse shadow-lg">
                    <PhoneCall className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black font-headline text-white">Your Doctor is Calling</h2>
                    <p className="text-primary font-bold uppercase tracking-widest text-xs mt-1">Ready for your secure consultation</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Button variant="ghost" className="text-white hover:bg-white/10 rounded-2xl h-14 px-8 font-bold" onClick={() => setActiveCall(null)}>Decline</Button>
                  <Button className="bg-primary hover:bg-primary/90 text-white rounded-2xl h-14 px-10 font-black text-lg" onClick={handleJoinCall}>Join Consultation</Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        <header className="mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="animate-in slide-in-from-left-4 duration-700">
            <h1 className="text-5xl font-black font-headline mb-4 text-white">Welcome, {user.name}</h1>
            <div className="flex items-center gap-3">
              <span className="px-4 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase">
                {user.anonymous_id}
              </span>
              <p className="text-muted-foreground italic font-light">Detecting signals. Protecting wellness.</p>
            </div>
          </div>
          <div className="flex gap-4 animate-in slide-in-from-right-4 duration-700">
            <div className="p-4 glass-card rounded-2xl flex items-center gap-4">
              <div className="p-3 bg-emerald-500/10 rounded-xl">
                <Heart className="h-6 w-6 text-emerald-400" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Health Score</p>
                <p className="text-xl font-bold text-white">92%</p>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Wellness Tools */}
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {wellnessFeatures.map((f, i) => (
                <Card 
                  key={i} 
                  className="glass-card border-none hover:-translate-y-1 transition-all cursor-pointer group rounded-3xl"
                  onClick={() => router.push(f.link)}
                >
                  <CardContent className="p-6 text-center">
                    <f.icon className={`h-8 w-8 mx-auto mb-3 ${f.color} group-hover:scale-110 transition-transform`} />
                    <p className="text-sm font-bold text-white">{f.title}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="glass-card border-none rounded-[2rem] overflow-hidden">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 font-headline text-2xl text-white">
                  <Clock className="h-6 w-6 text-primary" />
                  7-Day Peace & Routine Builder
                </CardTitle>
                <CardDescription className="text-muted-foreground">Stay consistent with small daily wins.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {routines.map((r) => (
                    <div 
                      key={r.id} 
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                        r.completed ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-white/5 border-white/10 hover:border-primary/30'
                      }`}
                      onClick={() => toggleRoutine(r.id)}
                    >
                      <div className="flex items-center gap-3">
                        {r.completed ? <CheckCircle2 className="h-5 w-5 text-emerald-400" /> : <Circle className="h-5 w-5 text-muted-foreground" />}
                        <span className={`font-medium ${r.completed ? 'text-emerald-400 line-through opacity-70' : 'text-white'}`}>{r.title}</span>
                      </div>
                      <span className="text-[10px] font-bold uppercase text-muted-foreground">Day {r.day}</span>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full h-12 rounded-xl border-white/10 text-muted-foreground hover:text-white">Customize Routine</Button>
              </CardContent>
            </Card>

            <Card className="glass-card border-none rounded-[2rem] overflow-hidden">
               <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="font-headline text-2xl text-white">Medication & Smart Alerts</CardTitle>
                  <CardDescription>Never miss a health milestone.</CardDescription>
                </div>
                <Button size="sm" className="rounded-xl">Add New</Button>
              </CardHeader>
              <CardContent>
                {medications.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground/50 border border-dashed border-white/10 rounded-2xl">
                    No medications added yet.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {medications.map(m => (
                       <div key={m.id} className="p-4 bg-white/5 rounded-2xl flex items-center justify-between border border-white/5">
                        <div className="flex items-center gap-4">
                          <div className={`h-10 w-10 rounded-full flex items-center justify-center ${m.taken ? 'bg-emerald-500/20 text-emerald-400' : 'bg-primary/20 text-primary'}`}>
                            <LayoutGrid className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="font-bold text-white">{m.name}</p>
                            <p className="text-xs text-muted-foreground">{m.time}</p>
                          </div>
                        </div>
                        <Button 
                          variant={m.taken ? "ghost" : "default"} 
                          size="sm" 
                          className="rounded-xl"
                          onClick={() => toggleMedication(m.id)}
                        >
                          {m.taken ? 'Taken' : 'Mark as Taken'}
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Side Alerts / Early Warning */}
          <div className="space-y-8">
            <Card className="bg-primary/10 border-2 border-primary/20 rounded-[2rem] overflow-hidden shadow-2xl">
              <CardHeader>
                <CardTitle className="text-xl font-headline text-primary flex items-center gap-2">
                  <Sparkles className="h-5 w-5" />
                  Sanctuary Alerts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-6 bg-background/60 rounded-2xl border border-primary/10">
                  <p className="text-xs font-black uppercase text-primary tracking-[0.2em] mb-3">Step 1: Private Alert</p>
                  <p className="text-white font-medium leading-relaxed">
                    "We've noticed you haven't journaled for 3 days. Consistency is key to early signal detection. Would you like to chat with Sugam?"
                  </p>
                  <Button className="w-full mt-4 h-12 rounded-xl bg-primary hover:bg-primary/90">Chat with Sugam AI</Button>
                </div>

                <div className="space-y-4">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Wellness Trends</p>
                  <div className="space-y-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-white">Engagement Rate</span>
                      <span className="text-primary">85%</span>
                    </div>
                    <Progress value={85} className="h-1.5" />
                    
                    <div className="flex justify-between text-xs mb-1 mt-4">
                      <span className="text-white">Sleep Consistency</span>
                      <span className="text-rose-400">Low</span>
                    </div>
                    <Progress value={30} className="h-1.5 bg-rose-500/20" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-none rounded-[2rem] p-6 text-center group cursor-pointer" onClick={() => router.push('/dashboard/user/doctors')}>
               <div className="h-16 w-16 bg-rose-500/20 text-rose-400 rounded-3xl flex items-center justify-center mx-auto mb-4 border border-rose-500/20 group-hover:scale-110 transition-transform">
                  <PhoneCall className="h-8 w-8" />
               </div>
               <h3 className="text-lg font-bold text-white mb-1">Emergency Escalation</h3>
               <p className="text-sm text-muted-foreground mb-4">Immediate connection to a specialist if needed.</p>
               <Button variant="outline" className="w-full rounded-xl border-rose-500/20 text-rose-400 hover:bg-rose-500/10">Request Call</Button>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
