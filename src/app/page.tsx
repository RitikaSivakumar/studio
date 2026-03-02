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
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="max-w-4xl w-full text-center mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles className="h-12 w-12 text-primary" />
          <h1 className="text-6xl font-bold tracking-tight text-primary font-headline">Yugam</h1>
        </div>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Your holistic sanctuary for psychological wellness. Enter your private space to begin your journey.
        </p>
      </div>

      <div className="w-full max-w-md">
        <Card 
          className="group cursor-pointer hover:shadow-xl transition-all duration-300 border-none shadow-sm hover:-translate-y-1"
          onClick={() => setIsAuthOpen(true)}
        >
          <CardHeader className="flex flex-col items-center text-center space-y-4">
            <div className="p-4 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
              <ShieldCheck className="h-10 w-10" />
            </div>
            <div>
              <CardTitle className="text-3xl font-headline">Secure Access</CardTitle>
              <CardDescription className="mt-2 text-base italic">
                "Small steps every day lead to big changes."
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="flex justify-center pb-8">
            <Button size="lg" className="rounded-xl px-10 group-hover:translate-x-1 transition-transform">
              Sign In to Dashboard <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </CardContent>
        </Card>
      </div>

      <footer className="mt-16 text-sm text-muted-foreground flex flex-col items-center gap-2">
        <div className="flex items-center gap-4">
          <span>© 2024 Yugam</span>
          <span className="w-1 h-1 bg-muted-foreground rounded-full"></span>
          <span>Secure & Anonymous</span>
        </div>
        <p className="text-xs opacity-50">Verified Clinical Support</p>
      </footer>

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        role="USER" 
      />
    </div>
  );
}
