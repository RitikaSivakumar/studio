import { Chat } from './chat';

export default function ChatbotPage() {
  return (
    <div className="h-full flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          AI Chatbot
        </h1>
        <p className="text-muted-foreground">
          Ask me anything about the freshLabs app!
        </p>
      </div>
      <Chat />
    </div>
  );
}
