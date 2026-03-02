'use client';

import { useState, useRef, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { askChatbot, AskChatbotInput, AskChatbotOutput } from '@/ai/flows/chatbot';
import { Loader2, Send, Bot, User } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { History } from 'genkit';

type Message = {
  role: 'user' | 'model' | 'tool';
  content: string | any;
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="icon" disabled={pending}>
      {pending ? (
        <Loader2 className="animate-spin" />
      ) : (
        <Send />
      )}
      <span className="sr-only">Send message</span>
    </Button>
  );
}

export function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const handleNewMessage = async (formData: FormData) => {
    const question = formData.get('question') as string;
    if (!question) return;

    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: question }]);

    const historyForAI = messages.map(msg => ({
        role: msg.role,
        content: [{text: msg.content as string}]
    })) as History;

    try {
        const result = await askChatbot({ question, history: historyForAI });
        setMessages((prev) => [...prev, { role: 'model', content: result.answer }]);
    } catch (error) {
        console.error(error);
        setMessages((prev) => [...prev, { role: 'model', content: 'Sorry, I had trouble getting a response. Please try again.' }]);
    }
  };

  return (
    <div className="flex flex-col h-full bg-background rounded-lg border">
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          {messages.map((msg, index) => (
            msg.role !== 'tool' && (
              <div
                key={index}
                className={cn(
                  'flex items-start gap-3',
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                )}
              >
                {msg.role === 'model' && (
                  <Avatar className="h-8 w-8 bg-primary text-primary-foreground">
                    <AvatarFallback><Bot size={16}/></AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    'max-w-xs sm:max-w-md md:max-w-lg rounded-lg p-3 text-sm prose prose-sm dark:prose-invert max-w-none',
                    msg.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  )}
                >
                  <div dangerouslySetInnerHTML={{ __html: msg.content.replace(/\n/g, '<br />') }} />
                </div>
                {msg.role === 'user' && (
                  <Avatar className="h-8 w-8">
                    <AvatarFallback><User size={16}/></AvatarFallback>
                  </Avatar>
                )}
              </div>
            )
          ))}
        </div>
      </ScrollArea>
      <div className="p-4 border-t">
        <form action={handleNewMessage} className="flex gap-2">
          <Input
            name="question"
            placeholder="Type your question here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            autoComplete="off"
          />
          <SubmitButton />
        </form>
      </div>
    </div>
  );
}
