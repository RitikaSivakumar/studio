"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, ChevronRight, ShieldCheck } from 'lucide-react';
import { useStore } from '@/lib/store';
import AuthModal from '@/components/auth/AuthModal';

export default function Home() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const { user } = useStore();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      if (user.role === 'USER') router.push('/dashboard/user');
      else if (user.role === 'DOCTOR') router.push('/dashboard/doctor');
      else if (user.role === 'NGO') router.push('/dashboard/ngo');
    }
  }, [user, router]);

  return (
    <div className="min-h-screen bg-background relative flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Decorative gradient blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />

      <div className="max-w-4xl w-full text-center mb-12 animate-in fade-in slide-in-from-top-4 duration-700 relative z-10">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles className="h-16 w-16 text-primary" />
          <h1 className="text-7xl font-bold tracking-tight text-white font-headline">Sugam</h1>
        </div>
        <p className="text-2xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
          Your holistic sanctuary for psychological wellness. Enter your private space to begin your journey.
        </p>
      </div>

      <div className="w-full max-w-md relative z-10">
        <Card 
          className="group cursor-pointer hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 border-primary/10 bg-card/40 backdrop-blur-xl shadow-xl hover:-translate-y-2"
          onClick={() => setIsAuthOpen(true)}
        >
          <CardHeader className="flex flex-col items-center text-center space-y-4 pt-10">
            <div className="p-5 rounded-2xl bg-primary/20 text-primary group-hover:scale-110 group-hover:bg-primary/30 transition-all duration-300">
              <ShieldCheck className="h-12 w-12" />
            </div>
            <div>
              <CardTitle className="text-4xl font-headline text-white">Secure Access</CardTitle>
              <CardDescription className="mt-4 text-lg italic text-muted-foreground/80">
                "Small steps every day lead to big changes."
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="flex justify-center pb-12 pt-4">
            <Button size="lg" className="rounded-xl px-12 h-14 text-lg shadow-lg shadow-primary/20 group-hover:px-14 transition-all duration-300">
              Sign In to Dashboard <ChevronRight className="ml-2 h-6 w-6" />
            </Button>
          </CardContent>
        </Card>
      </div>

      <footer className="mt-20 text-sm text-muted-foreground flex flex-col items-center gap-4 relative z-10 opacity-70">
        <div className="flex items-center gap-6">
          <span>© 2024 Sugam</span>
          <span className="w-1.5 h-1.5 bg-primary/40 rounded-full"></span>
          <span>Secure & Anonymous</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10">
          <ShieldCheck className="h-4 w-4 text-primary" />
          <p className="text-xs uppercase tracking-widest font-semibold">Verified Clinical Support</p>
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