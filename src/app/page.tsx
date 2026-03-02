
"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User, Stethoscope, Building2, Sparkles, LogIn, ChevronRight } from 'lucide-react';
import { useStore, UserRole } from '@/lib/store';
import AuthModal from '@/components/auth/AuthModal';

export default function Home() {
  const [role, setRole] = useState<UserRole | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const { user } = useStore();
  const router = useRouter();

  const handleRoleSelection = (selectedRole: UserRole) => {
    setRole(selectedRole);
    setIsAuthOpen(true);
  };

  if (user) {
    // Already logged in, redirect to correct dashboard
    if (user.role === 'USER') router.push('/dashboard/user');
    else if (user.role === 'DOCTOR') router.push('/dashboard/doctor');
    else if (user.role === 'NGO') router.push('/dashboard/ngo');
  }

  const roleCards = [
    {
      role: 'USER' as UserRole,
      title: 'For You',
      desc: 'Access wellness tools, AI support, and therapy.',
      icon: User,
      color: 'bg-primary/10 text-primary',
    },
    {
      role: 'DOCTOR' as UserRole,
      title: 'For Doctors',
      desc: 'Manage patient consultations and assessments.',
      icon: Stethoscope,
      color: 'bg-accent/10 text-accent',
    },
    {
      role: 'NGO' as UserRole,
      title: 'For NGOs',
      desc: 'Monitor community mental health trends.',
      icon: Building2,
      color: 'bg-emerald-500/10 text-emerald-600',
    },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="max-w-4xl w-full text-center mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles className="h-10 w-10 text-primary" />
          <h1 className="text-5xl font-bold tracking-tight text-primary font-headline">ZenithMind</h1>
        </div>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Your holistic sanctuary for psychological wellness. Choose your path to get started.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        {roleCards.map((item, idx) => (
          <Card 
            key={item.role} 
            className="group cursor-pointer hover:shadow-xl transition-all duration-300 border-none shadow-sm hover:-translate-y-1"
            onClick={() => handleRoleSelection(item.role)}
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <CardHeader className="flex flex-col items-center text-center space-y-4">
              <div className={`p-4 rounded-2xl ${item.color} group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className="h-8 w-8" />
              </div>
              <div>
                <CardTitle className="text-2xl font-headline">{item.title}</CardTitle>
                <CardDescription className="mt-2">{item.desc}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex justify-center pb-8">
              <Button variant="ghost" className="group-hover:translate-x-1 transition-transform">
                Sign In <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <footer className="mt-16 text-sm text-muted-foreground flex items-center gap-4">
        <span>© 2024 ZenithMind</span>
        <span className="w-1 h-1 bg-muted-foreground rounded-full"></span>
        <span>Secure & Anonymous</span>
      </footer>

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        role={role!} 
      />
    </div>
  );
}
