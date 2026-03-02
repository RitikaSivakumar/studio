
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Wind, 
  Video, 
  Gamepad2, 
  Music,
  Volume2,
  Sparkles,
  Zap,
  RefreshCw
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export default function RelaxationHub() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [breathStage, setBreathStage] = useState<'Inhale' | 'Hold' | 'Exhale' | 'Wait'>('Inhale');
  const [breathProgress, setBreathProgress] = useState(0);

  const playlist = [
    { title: "Misty Mountains", duration: "4:20", artist: "Zenith Soundscapes" },
    { title: "Ocean Echoes", duration: "6:15", artist: "Tidal Peace" },
    { title: "Forest Rain", duration: "3:45", artist: "Nature's Whisper" }
  ];

  // Simple Breathing Exercise Animation Logic
  useEffect(() => {
    let interval: NodeJS.Timeout;
    const stages = [
      { name: 'Inhale', duration: 4000 },
      { name: 'Hold', duration: 4000 },
      { name: 'Exhale', duration: 4000 },
      { name: 'Wait', duration: 4000 }
    ] as const;

    let currentStageIndex = 0;
    let startTime = Date.now();

    interval = setInterval(() => {
      const stage = stages[currentStageIndex];
      const elapsed = Date.now() - startTime;
      const progress = Math.min((elapsed / stage.duration) * 100, 100);

      setBreathProgress(progress);

      if (elapsed >= stage.duration) {
        currentStageIndex = (currentStageIndex + 1) % stages.length;
        setBreathStage(stages[currentStageIndex].name);
        startTime = Date.now();
      }
    }, 16);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative p-8 md:p-16 max-w-7xl mx-auto space-y-12 animate-in fade-in duration-1000">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div>
          <h1 className="text-6xl font-black font-headline mb-4 text-white tracking-tighter">Relaxation Hub</h1>
          <p className="text-muted-foreground/60 text-xl font-light">Decompress and find your center with curated sensory protocols.</p>
        </div>
        <div className="p-6 bg-primary/10 rounded-[2rem] border border-primary/20 flex items-center gap-4">
           <Wind className="h-8 w-8 text-primary animate-pulse" />
           <div className="text-right">
             <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Zen Mode Active</p>
             <p className="text-white font-bold">12:40 PM Session</p>
           </div>
        </div>
      </header>

      <Tabs defaultValue="music" className="w-full">
        <TabsList className="bg-white/5 border border-white/10 p-1 rounded-[2rem] h-20 mb-12">
          <TabsTrigger value="music" className="rounded-full h-full data-[state=active]:bg-primary data-[state=active]:text-white px-10 text-lg font-black tracking-tight">
            <Music className="mr-3 h-5 w-5" /> Audio Sanctuary
          </TabsTrigger>
          <TabsTrigger value="videos" className="rounded-full h-full data-[state=active]:bg-primary data-[state=active]:text-white px-10 text-lg font-black tracking-tight">
            <Video className="mr-3 h-5 w-5" /> Visual Meditations
          </TabsTrigger>
          <TabsTrigger value="games" className="rounded-full h-full data-[state=active]:bg-primary data-[state=active]:text-white px-10 text-lg font-black tracking-tight">
            <Gamepad2 className="mr-3 h-5 w-5" /> Mindful Exercises
          </TabsTrigger>
        </TabsList>

        <TabsContent value="music" className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <Card className="lg:col-span-7 glass-card border-none rounded-[3rem] p-10 flex flex-col items-center text-center space-y-8">
              <div className="h-64 w-64 bg-primary/20 rounded-[3rem] border-2 border-primary/40 flex items-center justify-center relative overflow-hidden group">
                <Music className="h-24 w-24 text-primary group-hover:scale-110 transition-transform duration-700" />
                {isPlaying && (
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-primary animate-pulse" />
                )}
              </div>
              <div className="space-y-2">
                <h3 className="text-4xl font-black text-white tracking-tighter">{playlist[currentTrack].title}</h3>
                <p className="text-primary font-bold uppercase tracking-widest text-xs">{playlist[currentTrack].artist}</p>
              </div>
              
              <div className="w-full space-y-4 pt-4">
                <Progress value={isPlaying ? 45 : 0} className="h-2 bg-white/10" />
                <div className="flex justify-between text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                  <span>1:45</span>
                  <span>{playlist[currentTrack].duration}</span>
                </div>
              </div>

              <div className="flex items-center gap-10 pt-6">
                <Button variant="ghost" size="icon" className="h-14 w-14 rounded-full text-white/40 hover:text-white" onClick={() => setCurrentTrack((prev) => (prev - 1 + playlist.length) % playlist.length)}>
                  <SkipBack className="h-8 w-8" />
                </Button>
                <Button className="h-24 w-24 rounded-full bg-primary hover:bg-primary/90 text-white shadow-2xl shadow-primary/40" onClick={() => setIsPlaying(!isPlaying)}>
                  {isPlaying ? <Pause className="h-10 w-10" /> : <Play className="h-10 w-10 ml-1" />}
                </Button>
                <Button variant="ghost" size="icon" className="h-14 w-14 rounded-full text-white/40 hover:text-white" onClick={() => setCurrentTrack((prev) => (prev + 1) % playlist.length)}>
                  <SkipForward className="h-8 w-8" />
                </Button>
              </div>
            </Card>

            <div className="lg:col-span-5 space-y-6">
              <h4 className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] px-4">Up Next in Your Sanctuary</h4>
              {playlist.map((track, i) => (
                <div 
                  key={i} 
                  className={`p-6 rounded-[2rem] border transition-all cursor-pointer flex items-center justify-between group ${
                    currentTrack === i ? 'bg-primary/10 border-primary/40' : 'bg-white/5 border-white/5 hover:border-white/20'
                  }`}
                  onClick={() => { setCurrentTrack(i); setIsPlaying(true); }}
                >
                  <div className="flex items-center gap-5">
                    <div className="h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center font-black text-primary">0{i+1}</div>
                    <div>
                      <p className={`font-black text-lg ${currentTrack === i ? 'text-white' : 'text-white/60'}`}>{track.title}</p>
                      <p className="text-xs text-muted-foreground font-bold">{track.artist}</p>
                    </div>
                  </div>
                  <Volume2 className={`h-5 w-5 ${currentTrack === i ? 'text-primary' : 'text-white/20 opacity-0 group-hover:opacity-100'}`} />
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="videos" className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { id: 'relax-forest', title: 'Deep Forest Immersion', tag: 'Nature' },
              { id: 'relax-ocean', title: 'Eternal Tide Reflection', tag: 'Water' },
              { id: 'relax-stars', title: 'Stellar Night Meditation', tag: 'Cosmos' }
            ].map((vid) => (
              <Card key={vid.id} className="glass-card border-none rounded-[2.5rem] overflow-hidden group cursor-pointer hover:-translate-y-2 transition-all">
                <div className="aspect-video relative overflow-hidden">
                  <img src={`https://picsum.photos/seed/${vid.id}/800/600`} alt={vid.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2000ms]" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="h-16 w-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
                      <Play className="h-8 w-8 text-white fill-current" />
                    </div>
                  </div>
                  <Badge className="absolute top-4 left-4 bg-primary text-white font-black uppercase text-[10px] tracking-widest border-none">
                    {vid.tag}
                  </Badge>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-black text-white tracking-tight mb-2">{vid.title}</h3>
                  <p className="text-muted-foreground text-sm font-light">15 minutes of immersive 4K sensory landscapes.</p>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="games" className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Box Breathing Game */}
            <Card className="glass-card border-none rounded-[3rem] p-12 text-center flex flex-col items-center justify-center min-h-[500px] space-y-12">
              <div className="space-y-4">
                <h3 className="text-4xl font-black text-white tracking-tighter">Box Breathing</h3>
                <p className="text-muted-foreground font-light text-lg">Follow the circle to regulate your nervous system.</p>
              </div>

              <div className="relative h-64 w-64 flex items-center justify-center">
                {/* Breathing Circle */}
                <div 
                  className="bg-primary/20 rounded-full border-4 border-primary/40 shadow-[0_0_80px_rgba(59,130,246,0.2)] transition-all duration-[1000ms] ease-in-out"
                  style={{ 
                    width: breathStage === 'Inhale' || breathStage === 'Hold' ? '100%' : '30%',
                    height: breathStage === 'Inhale' || breathStage === 'Hold' ? '100%' : '30%',
                    opacity: 0.2 + (breathProgress / 100) * 0.8
                  }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <p className="text-3xl font-black text-white tracking-tighter mb-2">{breathStage}</p>
                  <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">{Math.ceil((100 - breathProgress) / 25)}s</p>
                </div>
              </div>

              <div className="w-full max-w-sm space-y-4">
                <div className="flex justify-between text-[10px] font-black text-white/30 uppercase tracking-widest">
                  <span className={breathStage === 'Inhale' ? 'text-primary' : ''}>Inhale</span>
                  <span className={breathStage === 'Hold' ? 'text-primary' : ''}>Hold</span>
                  <span className={breathStage === 'Exhale' ? 'text-primary' : ''}>Exhale</span>
                  <span className={breathStage === 'Wait' ? 'text-primary' : ''}>Rest</span>
                </div>
                <Progress value={breathProgress} className="h-1.5 bg-white/5" />
              </div>
            </Card>

            {/* Stress Popper Game */}
            <Card className="glass-card border-none rounded-[3rem] p-12 text-center flex flex-col items-center justify-center space-y-10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:scale-150 transition-transform">
                <Zap className="h-32 w-32 text-primary" />
              </div>
              
              <div className="space-y-4 relative z-10">
                <h3 className="text-4xl font-black text-white tracking-tighter">Stress Popper</h3>
                <p className="text-muted-foreground font-light text-lg">Release tension by popping these digital anxiety bubbles.</p>
              </div>

              <div className="grid grid-cols-4 gap-6 relative z-10">
                {Array.from({ length: 16 }).map((_, i) => (
                  <button 
                    key={i} 
                    className="h-16 w-16 rounded-full bg-white/5 border-2 border-white/10 hover:bg-primary hover:border-primary/40 hover:scale-110 active:scale-95 transition-all shadow-xl flex items-center justify-center group/bubble"
                    onClick={(e) => {
                      const btn = e.currentTarget;
                      btn.style.opacity = '0';
                      setTimeout(() => btn.style.opacity = '1', 2000);
                    }}
                  >
                    <div className="h-4 w-4 rounded-full bg-white/20 group-hover/bubble:bg-white/80 transition-colors" />
                  </button>
                ))}
              </div>

              <Button variant="outline" className="rounded-2xl h-14 px-10 border-white/10 text-white font-black uppercase tracking-widest text-xs hover:bg-white/5 relative z-10">
                <RefreshCw className="mr-2 h-4 w-4" /> Reset Environment
              </Button>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
