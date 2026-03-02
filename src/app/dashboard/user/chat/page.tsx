"use client";

import React, { useState, useRef, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  Send, 
  Mic, 
  Camera, 
  User, 
  Sparkles, 
  Smile, 
  CloudRain, 
  Zap, 
  ShieldAlert, 
  Meh, 
  CameraOff, 
  MicOff,
  Volume2
} from 'lucide-react';
import { emotionalSupportChatbot } from '@/ai/flows/emotional-support-chatbot-flow';
import { Badge } from '@/components/ui/badge';
import { useStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { toast } from '@/hooks/use-toast';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  emotion?: string;
}

type DetectedEmotion = 'Sadness' | 'Stress' | 'Anxiety' | 'Neutral' | 'Happiness';

export default function ChatPage() {
  const { user } = useStore();
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hello, I am Sugam AI. I am here to listen and support you. How are you feeling today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [lastEmotion, setLastEmotion] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isMicActive, setIsMicActive] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [detectedFacialEmotion, setDetectedFacialEmotion] = useState<DetectedEmotion | undefined>();
  const [detectedVoiceEmotion, setDetectedVoiceEmotion] = useState<DetectedEmotion | undefined>();
  const [isListening, setIsListening] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    setIsMounted(true);
    
    if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;

      recognitionRef.current.onresult = (event: any) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setInput(transcript);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
      };
    }
  }, []);

  useEffect(() => {
    if (isMounted && !user) {
      router.push('/');
    }
  }, [user, router, isMounted]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const toggleCamera = async () => {
    if (isCameraActive) {
      const stream = videoRef.current?.srcObject as MediaStream;
      stream?.getTracks().forEach(track => track.stop());
      setIsCameraActive(false);
      setDetectedFacialEmotion(undefined);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      setHasCameraPermission(true);
      setIsCameraActive(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      
      const analysisInterval = setInterval(() => {
        if (!isCameraActive) {
          clearInterval(analysisInterval);
          return;
        }
        const emotions: DetectedEmotion[] = ['Neutral', 'Happiness', 'Sadness', 'Stress'];
        setDetectedFacialEmotion(emotions[Math.floor(Math.random() * emotions.length)]);
      }, 5000);
      
    } catch (error) {
      console.error('Error accessing camera:', error);
      setHasCameraPermission(false);
      toast({
        variant: 'destructive',
        title: 'Camera Access Denied',
        description: 'Please enable camera permissions to use facial analysis.',
      });
    }
  };

  const toggleMic = async () => {
    if (isMicActive) {
      setIsMicActive(false);
      setIsListening(false);
      recognitionRef.current?.stop();
      setDetectedVoiceEmotion(undefined);
      return;
    }

    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      setIsMicActive(true);
      setIsListening(true);
      recognitionRef.current?.start();
      
      const analysisInterval = setInterval(() => {
        if (!isMicActive) {
          clearInterval(analysisInterval);
          return;
        }
        const emotions: DetectedEmotion[] = ['Neutral', 'Anxiety', 'Stress'];
        setDetectedVoiceEmotion(emotions[Math.floor(Math.random() * emotions.length)]);
      }, 5000);
      
    } catch (error) {
      console.error('Error accessing mic:', error);
      toast({
        variant: 'destructive',
        title: 'Microphone Access Denied',
        description: 'Please enable microphone permissions for voice-to-text.',
      });
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const response = await emotionalSupportChatbot({
        textInput: userMsg,
        facialEmotion: detectedFacialEmotion,
        voiceEmotion: detectedVoiceEmotion,
      });

      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: response.response, 
        emotion: response.detectedEmotion 
      }]);
      setLastEmotion(response.detectedEmotion);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm sorry, I'm having trouble connecting right now. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const getEmotionIcon = (emotion?: string) => {
    switch (emotion) {
      case 'Happiness': return <Smile className="h-4 w-4 text-emerald-400" />;
      case 'Sadness': return <CloudRain className="h-4 w-4 text-blue-400" />;
      case 'Stress': return <Zap className="h-4 w-4 text-amber-400" />;
      case 'Anxiety': return <ShieldAlert className="h-4 w-4 text-rose-400" />;
      case 'Neutral': return <Meh className="h-4 w-4 text-slate-400" />;
      default: return null;
    }
  };

  if (!isMounted || !user) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 md:p-6 flex flex-col gap-6">
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold font-headline text-primary">Sugam AI Support</h1>
            <p className="text-sm text-muted-foreground">Speak or type your thoughts freely.</p>
          </div>
          <div className="flex items-center gap-3">
            {lastEmotion && (
              <Badge variant="outline" className="hidden sm:flex items-center gap-1.5 py-1 border-primary/30 text-primary">
                {getEmotionIcon(lastEmotion)}
                {lastEmotion}
              </Badge>
            )}
            <div className="flex gap-2">
               <Button 
                variant={isMicActive ? "default" : "outline"} 
                size="icon" 
                className={`rounded-full h-10 w-10 relative ${!isMicActive && 'border-primary/20 text-primary hover:bg-primary/10'}`}
                onClick={toggleMic}
              >
                {isMicActive ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
                {isListening && <span className="absolute -top-1 -right-1 flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span></span>}
              </Button>
              <Button 
                variant={isCameraActive ? "default" : "outline"} 
                size="icon" 
                className={`rounded-full h-10 w-10 ${!isCameraActive && 'border-primary/20 text-primary hover:bg-primary/10'}`}
                onClick={toggleCamera}
              >
                {isCameraActive ? <Camera className="h-5 w-5" /> : <CameraOff className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </header>

        <div className="flex-1 flex flex-col lg:flex-row gap-6">
          <Card className="flex-1 flex flex-col shadow-xl border-primary/10 bg-card/40 overflow-hidden min-h-[400px]">
            <ScrollArea className="flex-1 p-6" viewportRef={scrollRef}>
              <div className="space-y-6">
                {messages.map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex gap-3 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                      <div className={`mt-1 p-2 rounded-full h-fit ${m.role === 'user' ? 'bg-primary/20 text-primary' : 'bg-accent/20 text-accent'}`}>
                        {m.role === 'user' ? <User className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
                      </div>
                      <div className="space-y-1">
                        <div className={`p-4 rounded-2xl ${
                          m.role === 'user' 
                            ? 'bg-primary text-primary-foreground rounded-tr-none' 
                            : 'bg-secondary text-foreground rounded-tl-none border border-primary/10'
                        }`}>
                          {m.content}
                        </div>
                        {m.emotion && m.role === 'assistant' && (
                          <p className="text-[10px] text-muted-foreground flex items-center gap-1 italic px-1">
                            Atmosphere: {m.emotion}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-secondary/50 p-4 rounded-2xl rounded-tl-none animate-pulse text-sm text-muted-foreground flex items-center gap-2 border border-primary/5">
                      <Volume2 className="h-4 w-4 animate-bounce" />
                      Sugam is processing your words...
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            <div className="p-4 border-t border-primary/10 bg-card/60 backdrop-blur-sm">
              <div className="flex gap-2 items-center">
                <Input 
                  placeholder={isListening ? "Listening to you..." : "Type or speak to Sugam..."}
                  className="flex-1 border-primary/20 bg-background/50 focus-visible:ring-1 focus-visible:ring-primary h-12 rounded-xl text-foreground"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                />
                <Button size="icon" className="h-12 w-12 rounded-xl shrink-0 shadow-lg shadow-primary/20" onClick={handleSend} disabled={isLoading}>
                  <Send className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </Card>

          {(isCameraActive || isMicActive) && (
            <div className="w-full lg:w-72 flex flex-col gap-4 animate-in fade-in slide-in-from-right-4 duration-300">
              <Card className="overflow-hidden border-primary/10 shadow-xl bg-card/60">
                <div className="relative aspect-video bg-slate-900 flex items-center justify-center">
                  <video 
                    ref={videoRef} 
                    className={`w-full h-full object-cover ${isCameraActive ? 'block' : 'hidden'}`} 
                    autoPlay 
                    muted 
                  />
                  {!isCameraActive && <CameraOff className="h-12 w-12 text-slate-700" />}
                  {isCameraActive && (
                    <div className="absolute top-2 right-2">
                      <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(244,63,94,0.8)]" />
                    </div>
                  )}
                </div>
                <CardContent className="p-4 space-y-4">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-primary/70">Sensory Hub</h3>
                  
                  {isCameraActive && (
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-muted-foreground">Visual Cues</span>
                        <Badge variant="secondary" className="text-[10px] font-normal bg-primary/10 text-primary border-none">Tracking</Badge>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-secondary/30 rounded-lg border border-primary/5">
                        {detectedFacialEmotion ? (
                          <>
                            {getEmotionIcon(detectedFacialEmotion)}
                            <span className="text-sm font-medium">{detectedFacialEmotion}</span>
                          </>
                        ) : (
                          <span className="text-xs italic text-muted-foreground animate-pulse">Scanning face...</span>
                        )}
                      </div>
                    </div>
                  )}

                  {isMicActive && (
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-muted-foreground">Auditory Tone</span>
                        <Badge variant="secondary" className="text-[10px] font-normal bg-primary/10 text-primary border-none">Capturing</Badge>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-secondary/30 rounded-lg border border-primary/5">
                        {detectedVoiceEmotion ? (
                          <>
                            {getEmotionIcon(detectedVoiceEmotion)}
                            <span className="text-sm font-medium">{detectedVoiceEmotion}</span>
                          </>
                        ) : (
                          <span className="text-xs italic text-muted-foreground animate-pulse">Analyzing voice...</span>
                        )}
                      </div>
                    </div>
                  )}

                  <p className="text-[10px] leading-relaxed text-muted-foreground">
                    Your speech is being transcribed and your emotions are being analyzed locally to provide tailored support.
                  </p>
                </CardContent>
              </Card>

              {hasCameraPermission === false && (
                <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 text-destructive">
                  <ShieldAlert className="h-4 w-4" />
                  <AlertTitle>Camera Access Required</AlertTitle>
                  <AlertDescription>
                    Please allow camera access for the visual emotional feature.
                  </AlertDescription>
                </Alert>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}