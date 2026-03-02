"use client";

import React, { useState, useRef, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, Mic, Camera, User, Sparkles, Smile, CloudRain, Zap, ShieldAlert, Meh } from 'lucide-react';
import { emotionalSupportChatbot } from '@/ai/flows/emotional-support-chatbot-flow';
import { Badge } from '@/components/ui/badge';
import { useStore } from '@/lib/store';
import { useRouter } from 'next/navigation';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  emotion?: string;
}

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

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const response = await emotionalSupportChatbot({
        textInput: userMsg,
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
      <main className="flex-1 max-w-5xl w-full mx-auto p-6 flex flex-col gap-6">
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold font-headline text-primary">AI Emotional Support</h1>
            <p className="text-sm text-muted-foreground">Safe space for private conversations.</p>
          </div>
          {lastEmotion && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Detected:</span>
              <Badge variant="outline" className="flex items-center gap-1.5 py-1">
                {getEmotionIcon(lastEmotion)}
                {lastEmotion}
              </Badge>
            </div>
          )}
        </header>

        <Card className="flex-1 flex flex-col shadow-sm border-none overflow-hidden min-h-[500px]">
          <ScrollArea className="flex-1 p-6" viewportRef={scrollRef}>
            <div className="space-y-6">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex gap-3 max-w-[80%] ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`mt-1 p-2 rounded-full ${m.role === 'user' ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'}`}>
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
                        <p className="text-[10px] text-muted-foreground flex items-center gap-1 italic">
                          Sense of: {m.emotion}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-muted/30 p-4 rounded-2xl rounded-tl-none animate-pulse">
                    Thinking...
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          <div className="p-4 border-t bg-white">
            <div className="flex gap-2 items-center">
              <Button variant="ghost" size="icon" className="text-muted-foreground">
                <Mic className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-muted-foreground">
                <Camera className="h-5 w-5" />
              </Button>
              <Input 
                placeholder="Share what's on your mind..." 
                className="flex-1 border-none bg-muted/30 focus-visible:ring-1 focus-visible:ring-primary h-12"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />
              <Button size="icon" className="h-12 w-12 rounded-xl" onClick={handleSend} disabled={isLoading}>
                <Send className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
