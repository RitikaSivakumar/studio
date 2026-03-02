
"use client";

import React, { useRef, useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PhoneOff, Mic, MicOff, Camera, CameraOff, Sparkles, User } from 'lucide-react';
import { useStore } from '@/lib/store';

export default function ConsultationRoom() {
  const { activeCall, setActiveCall, user } = useStore();
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const [hasPermission, setHasPermission] = useState(false);

  useEffect(() => {
    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
          setHasPermission(true);
        }
      } catch (err) {
        console.error("Error accessing camera/mic", err);
      }
    }

    if (activeCall && activeCall.status === 'CONNECTED') {
      startCamera();
    }

    return () => {
      const stream = localVideoRef.current?.srcObject as MediaStream;
      stream?.getTracks().forEach(track => track.stop());
    };
  }, [activeCall]);

  if (!activeCall || activeCall.status !== 'CONNECTED') return null;

  const handleEndCall = () => {
    setActiveCall(null);
  };

  return (
    <div className="fixed inset-0 z-[200] bg-background/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-8">
      <div className="max-w-6xl w-full h-full max-h-[800px] grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Main Remote Video View */}
        <div className="lg:col-span-3 relative rounded-[2rem] overflow-hidden bg-slate-900 border border-white/10 shadow-2xl">
          <div className="absolute inset-0 flex items-center justify-center text-white/20">
            <User className="h-40 w-40" />
            <p className="absolute bottom-10 font-headline text-lg opacity-50">
              {user?.role === 'DOCTOR' ? 'Patient Feed' : 'Doctor Feed'} (Simulated)
            </p>
          </div>
          
          {/* Overlay UI */}
          <div className="absolute top-6 left-6 flex items-center gap-3">
            <div className="px-4 py-2 bg-primary/20 backdrop-blur-md rounded-full border border-primary/20 flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-xs font-bold text-white uppercase tracking-widest">Secure Consultation</span>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/40 backdrop-blur-xl p-4 rounded-3xl border border-white/10">
            <Button 
              variant="outline" 
              size="icon" 
              className={`rounded-2xl h-14 w-14 border-white/10 ${!isMicOn ? 'bg-destructive/20 text-destructive' : 'text-white'}`}
              onClick={() => setIsMicOn(!isMicOn)}
            >
              {isMicOn ? <Mic className="h-6 w-6" /> : <MicOff className="h-6 w-6" />}
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className={`rounded-2xl h-14 w-14 border-white/10 ${!isCameraOn ? 'bg-destructive/20 text-destructive' : 'text-white'}`}
              onClick={() => setIsCameraOn(!isCameraOn)}
            >
              {isCameraOn ? <Camera className="h-6 w-6" /> : <CameraOff className="h-6 w-6" />}
            </Button>
            <Button 
              variant="destructive" 
              className="rounded-2xl h-14 px-8 font-bold text-lg shadow-xl shadow-destructive/20"
              onClick={handleEndCall}
            >
              <PhoneOff className="h-6 w-6 mr-2" /> End
            </Button>
          </div>
        </div>

        {/* Sidebar / Local Feed / Notes */}
        <div className="space-y-6 flex flex-col">
          <Card className="glass-card border-none rounded-3xl overflow-hidden aspect-video relative">
            <video 
              ref={localVideoRef} 
              autoPlay 
              muted 
              className={`w-full h-full object-cover transition-opacity duration-500 ${isCameraOn && hasPermission ? 'opacity-100' : 'opacity-0'}`}
            />
            {!isCameraOn && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-900 text-muted-foreground">
                <CameraOff className="h-8 w-8" />
              </div>
            )}
            <div className="absolute bottom-4 left-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/50 bg-black/40 px-2 py-1 rounded-md">Your Camera</span>
            </div>
          </Card>

          <Card className="glass-card border-none rounded-3xl flex-1 p-6 space-y-4">
            <h3 className="font-headline font-bold text-primary flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              Real-time Notes
            </h3>
            <div className="text-sm text-muted-foreground/80 font-light leading-relaxed">
              System is monitoring session quality and providing end-to-end encryption. 
              {user?.role === 'DOCTOR' ? (
                <div className="mt-4 space-y-2">
                  <p className="text-xs font-bold text-white/50 uppercase">Clinical Focus</p>
                  <p className="bg-white/5 p-3 rounded-xl border border-white/10 text-xs italic">
                    Focus on patient's anxiety markers and PHQ-9 trends from last assessment.
                  </p>
                </div>
              ) : (
                <p className="mt-4 italic">You are in a safe space. Please speak freely with your professional.</p>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
