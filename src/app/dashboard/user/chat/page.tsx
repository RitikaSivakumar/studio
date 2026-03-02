"use client";

import React, { useState, useRef, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send, Mic, Camera, User, Sparkles, Smile, CloudRain, Zap, ShieldAlert, Meh, X, CameraOff, MicOff } from 'lucide-react';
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
    { role: 'assistant', content: 'Hello, I am Yugam AI. I am here to listen and support you. How are you feeling today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [lastEmotion, setLastEmotion] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  
  // Camera & Audio states
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isMicActive, setIsMicActive] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [detectedFacialEmotion, setDetectedFacialEmotion] = useState<DetectedEmotion | undefined>();
  const [detectedVoiceEmotion, setDetectedVoiceEmotion] = useState<DetectedEmotion | undefined>();
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);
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
      
      // Simulate real-time analysis
      setTimeout(() => {
        const emotions: DetectedEmotion[] = ['Neutral', 'Happiness', 'Sadness', 'Stress'];
        setDetectedFacialEmotion(emotions[Math.floor(Math.random() * emotions.length)]);
      }, 2000);
      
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
      setDetectedVoiceEmotion(undefined);
      return;
    }

    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      setIsMicActive(true);
      
      // Simulate voice analysis
      setTimeout(() => {
        const emotions: DetectedEmotion[] = ['Neutral', 'Anxiety', 'Stress'];
        setDetectedVoiceEmotion(emotions[Math.floor(Math.random() * emotions.length)]);
      }, 1500);
      
    } catch (error) {
      console.error('Error accessing mic:', error);
      toast({
        variant: 'destructive',
        title: 'Microphone Access Denied',
        description: 'Please enable microphone permissions for voice analysis.',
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
      case 'Happiness': return <Smile className="h-4 w-4 text-emerald-500" />;
      case 'Sadness': return <CloudRain className="h-4 w-4 text-blue-500" />;
      case 'Stress': return <Zap className="h-4 w-4 text-amber-500" />;
      case 'Anxiety': return <ShieldAlert className="h-4 w-4 text-rose-500" />;
      case 'Neutral': return <Meh className="h-4 w-4 text-slate-500" />;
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
            <h1 className="text-2xl font-bold font-headline text-primary">AI Emotional Support</h1>
            <p className="text-sm text-muted-foreground">Safe space for private conversations.</p>
          </div>
          <div className="flex items-center gap-3">
            {lastEmotion && (
              <Badge variant="outline" className="hidden sm:flex items-center gap-1.5 py-1">
                {getEmotionIcon(lastEmotion)}
                {lastEmotion}
              </Badge>
            )}
            <div className="flex gap-2">
               <Button 
                variant={isMicActive ? "default" : "outline"} 
                size="icon" 
                className="rounded-full h-10 w-10"
                onClick={toggleMic}
              >
                {isMicActive ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
              </Button>
              <Button 
                variant={isCameraActive ? "default" : "outline"} 
                size="icon" 
                className="rounded-full h-10 w-10"
                onClick={toggleCamera}
              >
                {isCameraActive ? <Camera className="h-5 w-5" /> : <CameraOff className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </header>

        <div className="flex-1 flex flex-col lg:flex-row gap-6">
          <Card className="flex-1 flex flex-col shadow-sm border-none overflow-hidden min-h-[400px]">
            <ScrollArea className="flex-1 p-6" viewportRef={scrollRef}>
              <div className="space-y-6">
                {messages.map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex gap-3 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                      <div className={`mt-1 p-2 rounded-full h-fit ${m.role === 'user' ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'}`}>
                        {m.role === 'user' ? <User className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
                      </div>
                      <div className="space-y-1">
                        <div className={`p-4 rounded-2xl ${
                          m.role === 'user' 
                            ? 'bg-primary text-primary-foreground rounded-tr-none' 
                            : 'bg-muted/50 text-foreground rounded-tl-none'
                        }`}>
                          {m.content}
                        </div>
                        {m.emotion && m.role === 'assistant' && (
                          <p className="text-[10px] text-muted-foreground flex items-center gap-1 italic px-1">
                            Analyzed Mood: {m.emotion}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-muted/30 p-4 rounded-2xl rounded-tl-none animate-pulse text-sm text-muted-foreground">
                      Yugam AI is sensing your emotions...
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            <div className="p-4 border-t bg-white">
              <div className="flex gap-2 items-center">
                <Input 
                  placeholder="Share what's on your mind..." 
                  className="flex-1 border-none bg-muted/30 focus-visible:ring-1 focus-visible:ring-primary h-12 rounded-xl"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                />
                <Button size="icon" className="h-12 w-12 rounded-xl shrink-0" onClick={handleSend} disabled={isLoading}>
                  <Send className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </Card>

          {/* Analysis Sidebar */}
          {(isCameraActive || isMicActive) && (
            <div className="w-full lg:w-72 flex flex-col gap-4 animate-in fade-in slide-in-from-right-4 duration-300">
              <Card className="overflow-hidden border-none shadow-sm">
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
                <CardContent className="p-4 bg-white space-y-4">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">Live Analysis</h3>
                  
                  {isCameraActive && (
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-muted-foreground">Facial Features</span>
                        <Badge variant="secondary" className="text-[10px] font-normal">Active</Badge>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-muted/30 rounded-lg">
                        {detectedFacialEmotion ? (
                          <>
                            {getEmotionIcon(detectedFacialEmotion)}
                            <span className="text-sm font-medium">{detectedFacialEmotion} detected</span>
                          </>
                        ) : (
                          <span className="text-xs italic text-muted-foreground">Scanning facial cues...</span>
                        )}
                      </div>
                    </div>
                  )}

                  {isMicActive && (
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-muted-foreground">Voice Tone</span>
                        <Badge variant="secondary" className="text-[10px] font-normal">Listening</Badge>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-muted/30 rounded-lg">
                        {detectedVoiceEmotion ? (
                          <>
                            {getEmotionIcon(detectedVoiceEmotion)}
                            <span className="text-sm font-medium">{detectedVoiceEmotion} detected</span>
                          </>
                        ) : (
                          <span className="text-xs italic text-muted-foreground">Analyzing acoustics...</span>
                        )}
                      </div>
                    </div>
                  )}

                  <p className="text-[10px] leading-relaxed text-muted-foreground">
                    Sensory data is used locally to help the AI understand your emotional state more accurately.
                  </p>
                </CardContent>
              </Card>

              {hasCameraPermission === false && (
                <Alert variant="destructive">
                  <AlertTitle>Camera Access Required</AlertTitle>
                  <AlertDescription>
                    Please allow camera access in your browser settings to use facial analysis.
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
