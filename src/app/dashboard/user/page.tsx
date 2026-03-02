'use client';

import React, { useState, useEffect } from 'react';
import { useStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  PhoneCall,
  Clock,
  Heart,
  CheckCircle2,
  Circle,
  Sparkles,
  LayoutGrid,
  Zap,
  ArrowRight
} from 'lucide-react';
import ConsultationRoom from '@/components/shared/ConsultationRoom';

export default function UserDashboard() {
  const { user, activeCall, setActiveCall, routines, toggleRoutine, medications, toggleMedication } = useStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !user) return null;

  const handleJoinCall = () => {
    if (activeCall) {
      setActiveCall({ ...activeCall, status: 'CONNECTED' });
    }
  };

  return (
    <div className="relative p-8 md:p-16 max-w-7xl mx-auto space-y-12 animate-in fade-in duration-1000">
      <ConsultationRoom />
      
      {/* Incoming Call Highlight */}
      {activeCall && activeCall.status === 'CALLING' && (
        <Card className="bg-primary/20 border-2 border-primary/50 shadow-[0_0_60px_rgba(59,130,246,0.4)] rounded-[3rem] overflow-hidden group">
          <div className="p-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-8">
              <div className="h-20 w-20 bg-primary rounded-[2rem] flex items-center justify-center animate-bounce shadow-2xl">
                <PhoneCall className="h-10 w-10 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-black font-headline text-white tracking-tight">Consultation Incoming</h2>
                <p className="text-primary font-black uppercase tracking-[0.2em] text-[10px] mt-2">Professional Specialist Connection Active</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Button variant="ghost" className="text-white/60 hover:bg-white/10 rounded-2xl h-16 px-10 font-bold" onClick={() => setActiveCall(null)}>Decline</Button>
              <Button className="bg-primary hover:bg-primary/90 text-white rounded-2xl h-16 px-12 font-black text-xl shadow-2xl" onClick={handleJoinCall}>Join Sanctuary</Button>
            </div>
          </div>
        </Card>
      )}

      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div>
          <h1 className="text-6xl font-black font-headline mb-4 text-white tracking-tighter">Sanctuary Overview</h1>
          <div className="flex items-center gap-4">
            <span className="px-5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black tracking-[0.3em] uppercase">
              Encrypted: {user.anonymous_id}
            </span>
            <p className="text-muted-foreground/60 italic font-light text-lg">Your biometric and emotional data is stored locally.</p>
          </div>
        </div>
        <div className="flex gap-6">
          <div className="p-8 glass-card rounded-[2.5rem] flex items-center gap-6 premium-border">
            <div className="p-4 bg-emerald-500/20 rounded-2xl">
              <Heart className="h-8 w-8 text-emerald-400" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-black mb-1">Wellness Score</p>
              <p className="text-4xl font-black text-white">92%</p>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column - Core Management */}
        <div className="lg:col-span-8 space-y-10">
          <Card className="glass-card border-none rounded-[3rem] overflow-hidden p-10">
            <div className="flex justify-between items-center mb-10">
              <div>
                <CardTitle className="font-headline text-3xl text-white tracking-tight">Routine & Discipline</CardTitle>
                <CardDescription className="text-lg text-muted-foreground/60 mt-1">Small daily rituals lead to profound mental clarity.</CardDescription>
              </div>
              <Button variant="outline" className="rounded-2xl h-12 px-6 border-white/10 text-white hover:bg-white/5">
                Edit Protocol <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {routines.map((r) => (
                <div 
                  key={r.id} 
                  className={`p-6 rounded-[2rem] border-2 transition-all cursor-pointer flex items-center justify-between group ${
                    r.completed ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-white/5 border-white/5 hover:border-primary/40'
                  }`}
                  onClick={() => toggleRoutine(r.id)}
                >
                  <div className="flex items-center gap-5">
                    {r.completed ? (
                      <div className="p-2 bg-emerald-500/20 rounded-full"><CheckCircle2 className="h-6 w-6 text-emerald-400" /></div>
                    ) : (
                      <div className="p-2 bg-white/5 rounded-full"><Circle className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" /></div>
                    )}
                    <span className={`font-bold text-lg ${r.completed ? 'text-emerald-400 line-through opacity-50' : 'text-white'}`}>{r.title}</span>
                  </div>
                  <span className="text-[10px] font-black uppercase text-muted-foreground/40 tracking-widest">Protocol {r.day}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="glass-card border-none rounded-[3rem] overflow-hidden p-10">
            <div className="flex items-center justify-between mb-10">
              <div>
                <CardTitle className="font-headline text-3xl text-white tracking-tight">Therapeutic Schedule</CardTitle>
                <CardDescription className="text-lg text-muted-foreground/60 mt-1">Active medication and supplement tracking.</CardDescription>
              </div>
              <Button className="rounded-2xl h-12 px-8 font-black">Add Record</Button>
            </div>
            {medications.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground/30 border-2 border-dashed border-white/5 rounded-[2.5rem] italic">
                No active records in your sanctuary.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {medications.map(m => (
                  <div key={m.id} className="p-6 bg-white/5 rounded-[2rem] flex items-center justify-between border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="flex items-center gap-6">
                      <div className={`h-14 w-14 rounded-2xl flex items-center justify-center ${m.taken ? 'bg-emerald-500/20 text-emerald-400' : 'bg-primary/20 text-primary'}`}>
                        <LayoutGrid className="h-7 w-7" />
                      </div>
                      <div>
                        <p className="font-black text-xl text-white">{m.name}</p>
                        <p className="text-sm font-bold text-primary uppercase tracking-widest">{m.time}</p>
                      </div>
                    </div>
                    <Button 
                      variant={m.taken ? "ghost" : "default"} 
                      className={`h-14 px-8 rounded-2xl font-black ${m.taken ? 'text-emerald-400 bg-emerald-500/5' : ''}`}
                      onClick={() => toggleMedication(m.id)}
                    >
                      {m.taken ? 'Confirmed' : 'Take Now'}
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Right Column - Intelligence & Escalation */}
        <div className="lg:col-span-4 space-y-10">
          <Card className="bg-primary border-none rounded-[3rem] overflow-hidden shadow-[0_0_60px_rgba(59,130,246,0.2)] relative group">
            <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-125 transition-transform duration-1000">
              <Sparkles className="h-32 w-32 text-white" />
            </div>
            <div className="p-10 space-y-8 relative z-10">
              <h3 className="text-2xl font-black font-headline text-white flex items-center gap-3">
                <Zap className="h-6 w-6 text-white" />
                Sanctuary AI Alert
              </h3>
              <div className="bg-white/10 backdrop-blur-xl p-8 rounded-[2rem] border border-white/20">
                <p className="text-white font-medium text-lg leading-relaxed italic">
                  "Sugam has noticed a pattern in your avoidance signals. Consistency is the foundation of peace. Would you like to check-in with your AI guide?"
                </p>
                <Button 
                  className="w-full mt-8 h-16 rounded-2xl bg-white text-primary hover:bg-white/90 font-black text-xl shadow-2xl" 
                  onClick={() => router.push('/dashboard/user/chat')}
                >
                  Enter Chat Hub
                </Button>
              </div>

              <div className="space-y-6">
                <p className="text-[10px] font-black text-white/50 uppercase tracking-[0.3em]">Atmosphere Analysis</p>
                <div className="space-y-5">
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold text-white uppercase tracking-widest">
                      <span>Consistency</span>
                      <span>85%</span>
                    </div>
                    <Progress value={85} className="h-2 bg-white/10" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold text-white uppercase tracking-widest">
                      <span>Rest Quality</span>
                      <span className="text-rose-300">Signal Low</span>
                    </div>
                    <Progress value={30} className="h-2 bg-white/10" />
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="glass-card border-none rounded-[3rem] p-10 text-center group cursor-pointer hover:bg-rose-500/5 transition-all" onClick={() => router.push('/dashboard/user/doctors')}>
             <div className="h-20 w-20 bg-rose-500/20 text-rose-400 rounded-[2rem] flex items-center justify-center mx-auto mb-6 border-2 border-rose-500/20 group-hover:scale-110 transition-transform shadow-2xl shadow-rose-500/10">
                <PhoneCall className="h-10 w-10" />
             </div>
             <h3 className="text-2xl font-black text-white mb-2">Clinical Escalation</h3>
             <p className="text-muted-foreground/60 mb-8 font-light leading-relaxed">If the sanctuary feels overwhelmed, connect to a licensed specialist immediately.</p>
             <Button variant="outline" className="w-full h-14 rounded-2xl border-rose-500/20 text-rose-400 hover:bg-rose-500/10 font-bold text-lg">
                Request Priority Link
             </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}