
"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Sparkles, Globe as GlobeIcon, ShieldCheck, ChevronRight } from 'lucide-react';
import { useStore } from '@/lib/store';
import AuthModal from '@/components/auth/AuthModal';
import Globe from '@/components/shared/Globe';

export default function Home() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isZooming, setIsZooming] = useState(false);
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

  const handleGlobeClick = () => {
    setIsZooming(true);
    setTimeout(() => {
      setIsAuthOpen(true);
      setIsZooming(false);
    }, 1500);
  };

  if (!isMounted) return null;

  return (
    <div className="min-h-screen bg-background relative flex flex-col items-center justify-center overflow-hidden">
      {/* 3D Globe Background */}
      <div className={`absolute inset-0 transition-transform duration-[1500ms] ease-in-out ${isZooming ? 'scale-[5] opacity-0' : 'scale-100 opacity-100'}`}>
        <Globe onRegionClick={handleGlobeClick} />
      </div>

      {/* Landing UI Overlay */}
      {!isZooming && (
        <div className="relative z-10 text-center animate-in fade-in zoom-in duration-1000">
          <div className="flex flex-col items-center gap-6 mb-12">
            <div className="p-4 bg-primary/10 rounded-full border border-primary/20 backdrop-blur-xl shadow-2xl animate-pulse">
                <Sparkles className="h-12 w-12 text-primary" />
            </div>
            <div>
              <h1 className="text-7xl font-black tracking-tighter text-white font-headline drop-shadow-2xl">
                Sugam
              </h1>
              <p className="text-xl text-muted-foreground mt-4 font-light tracking-widest uppercase">
                Human Early-Warning System
              </p>
            </div>
          </div>

          <div className="space-y-4">
             <Button 
              size="lg" 
              className="rounded-full px-12 h-16 text-xl font-bold bg-primary hover:bg-primary/90 text-white shadow-2xl shadow-primary/40 border border-primary/20 group"
              onClick={handleGlobeClick}
            >
              Explore Silent Failure Index <GlobeIcon className="ml-3 h-6 w-6 group-hover:rotate-45 transition-transform" />
            </Button>
            <p className="text-sm text-muted-foreground/60 italic">Tap the globe to zoom into your sanctuary</p>
          </div>
        </div>
      )}

      {/* Footer Info */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex items-center gap-6 opacity-40 hover:opacity-100 transition-opacity">
        <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 backdrop-blur-md">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">Privacy-First AI</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 backdrop-blur-md">
            <GlobeIcon className="h-4 w-4 text-primary" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">Global SDG Mapping</span>
        </div>
      </div>

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        role="USER" 
      />
    </div>
  );
}
