
"use client";

import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function AstroVisual() {
  const [stars, setStars] = useState<{ top: number; left: number; size: number; delay: number }[]>([]);

  useEffect(() => {
    const newStars = Array.from({ length: 50 }).map(() => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 5,
    }));
    setStars(newStars);
  }, []);

  return (
    <div className="galaxy-container h-[400px] flex flex-col items-center justify-center relative p-8">
      {stars.map((star, i) => (
        <div
          key={i}
          className="star"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
      
      {/* Central Nebula Effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 via-blue-500/10 to-transparent blur-3xl rounded-full scale-150 animate-pulse" />
      
      {/* Moving Galaxy Orbit */}
      <div className="absolute w-40 h-40 border border-white/10 rounded-full animate-orbit" />
      <div className="absolute w-60 h-60 border border-white/5 rounded-full animate-orbit" style={{ animationDirection: 'reverse', animationDuration: '30s' }} />

      <div className="relative z-10 text-center space-y-4">
        <div className="flex justify-center">
          <Sparkles className="h-16 w-16 text-primary animate-bounce" />
        </div>
        <h2 className="text-3xl font-bold text-white font-headline">Registration Successful!</h2>
        <p className="text-slate-300 max-w-sm mx-auto">
          "The stars are aligned for your wellness journey. Welcome to ZenithMind."
        </p>
        <div className="pt-4">
          <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-primary animate-progress w-full transition-all duration-5000 ease-linear" />
          </div>
          <p className="text-[10px] text-slate-500 mt-2 uppercase tracking-widest">Entering Your Sanctuary...</p>
        </div>
      </div>
    </div>
  );
}
