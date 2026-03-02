"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, ChevronRight, ShieldCheck, Heart, Zap, Globe } from 'lucide-react';
import { useStore } from '@/lib/store';
import AuthModal from '@/components/auth/AuthModal';

export default function Home() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const { user } = useStore();
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && user) {
      const rolePath = user.role.toLowerCase();
      router.push(`/dashboard/${rolePath}`);
    }
  }, [user, router, isMounted]);

  if (!isMounted) return null;

  return (
    <div className="min-h-screen bg-background relative flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[150px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent/10 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />

      <div className="max-w-5xl w-full text-center mb-16 animate-in fade-in slide-in-from-top-8 duration-1000 relative z-10">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="p-3 bg-primary/10 rounded-2xl border border-primary/20 shadow-[0_0_20px_rgba(59,130,246,0.3)]">
            <Sparkles className="h-12 w-12 text-primary animate-pulse" />
          </div>
          <h1 className="text-8xl font-black tracking-tighter text-white font-headline">
            Sugam
          </h1>
        </div>
        <p className="text-2xl text-muted-foreground max-w-3xl mx-auto font-light leading-relaxed tracking-wide">
          Your holistic <span className="text-primary font-medium">sanctuary</span> for psychological wellness. 
          Experience a private space designed for your mind's growth and recovery.
        </p>
      </div>

      <div className="w-full max-w-md relative z-10 group">
        <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-[2rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        <Card 
          className="relative glass-card cursor-pointer rounded-[2rem] border-none overflow-hidden hover:-translate-y-2 transition-all duration-500"
          onClick={() => setIsAuthOpen(true)}
        >
          <CardHeader className="flex flex-col items-center text-center space-y-6 pt-12">
            <div className="p-6 rounded-3xl bg-primary/10 text-primary group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-500 border border-primary/20">
              <ShieldCheck className="h-16 w-16" />
            </div>
            <div>
              <CardTitle className="text-4xl font-headline text-white font-bold">Secure Access</CardTitle>
              <CardDescription className="mt-4 text-lg italic text-muted-foreground/80 font-light">
                "Your wellness journey begins with a single step."
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="flex justify-center pb-12 pt-6">
            <Button size="lg" className="rounded-2xl px-12 h-16 text-xl font-bold shadow-2xl shadow-primary/40 group-hover:px-14 transition-all duration-500 bg-primary hover:bg-primary/90 text-primary-foreground">
              Enter Sanctuary <ChevronRight className="ml-3 h-7 w-7" />
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 max-w-5xl w-full z-10">
        {[
          { icon: Heart, title: "Compassionate AI", desc: "Empathetic support available 24/7" },
          { icon: Zap, title: "Real-time Insights", desc: "Live emotional and tone analysis" },
          { icon: Globe, title: "Global Community", desc: "Connect anonymously with peers" }
        ].map((feat, i) => (
          <div key={i} className="flex flex-col items-center text-center space-y-3 p-6 glass-card rounded-3xl animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: `${i * 200}ms` }}>
            <div className="p-3 bg-white/5 rounded-xl border border-white/10">
              <feat.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-bold text-white">{feat.title}</h3>
            <p className="text-sm text-muted-foreground">{feat.desc}</p>
          </div>
        ))}
      </div>

      <footer className="mt-20 text-sm text-muted-foreground flex flex-col items-center gap-6 relative z-10 opacity-60 hover:opacity-100 transition-opacity">
        <div className="flex items-center gap-8 font-light">
          <span>© 2024 Sugam Wellness</span>
          <span className="w-1.5 h-1.5 bg-primary/40 rounded-full"></span>
          <span>End-to-End Encrypted</span>
        </div>
        <div className="flex items-center gap-3 px-6 py-2 rounded-full bg-primary/5 border border-primary/20 backdrop-blur-sm">
          <ShieldCheck className="h-4 w-4 text-primary" />
          <p className="text-xs uppercase tracking-[0.2em] font-bold">Verified Clinical Standards</p>
        </div>
      </footer>

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        role="USER" 
      />
    </div>
  );
}