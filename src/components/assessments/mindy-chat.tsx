'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Send, Bot, User } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { analyzeChatTurn } from '@/ai/flows/mindy-chat-flow';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'mindy';
}

const initialMessage: Message = {
    id: 1,
    text: "Hello! I'm Mindy, your friendly AI assistant. How are you feeling today? Feel free to share anything on your mind.",
    sender: 'mindy'
};

export function MindyChat() {
  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const newUserMessage: Message = { id: Date.now(), text: input, sender: 'user' };
    setMessages((prev) => [...prev, newUserMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const previousContext = messages
        .slice(-3)
        .map(m => `${m.sender}: ${m.text}`)
        .join('\n');
        
      const result = await analyzeChatTurn({ userInput: input, previousContext });
      
      const mindyResponseText = `${result.feedback} ${result.followUpQuestion}`;
      const newMindyMessage: Message = { id: Date.now() + 1, text: mindyResponseText, sender: 'mindy' };
      setMessages((prev) => [...prev, newMindyMessage]);

    } catch (error) {
      console.error('Chat analysis failed:', error);
      toast({
        title: 'Error',
        description: "I'm having a little trouble connecting. Please try again.",
        variant: 'destructive',
      });
      setMessages(prev => prev.slice(0, -1)); // remove user message on error
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full p-4 md:p-6">
       <Card className="flex-grow flex flex-col">
        <CardHeader>
          <CardTitle className="text-2xl font-headline flex items-center gap-2">
            <Bot className="text-primary"/> Mindy Chat
          </CardTitle>
          <CardDescription>
            Have a friendly chat with Mindy. She's here to listen.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow overflow-hidden">
          <ScrollArea className="h-full pr-4" ref={scrollAreaRef}>
            <div className="space-y-6">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    'flex items-start gap-3',
                    message.sender === 'user' && 'justify-end'
                  )}
                >
                  {message.sender === 'mindy' && (
                    <Avatar className="w-8 h-8 border-2 border-primary">
                      <AvatarFallback><Bot size={20} /></AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      'max-w-xs md:max-w-md lg:max-w-lg px-4 py-3 rounded-xl',
                      message.sender === 'mindy'
                        ? 'bg-secondary rounded-tl-none'
                        : 'bg-primary text-primary-foreground rounded-br-none'
                    )}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                  {message.sender === 'user' && (
                     <Avatar className="w-8 h-8 border-2 border-muted-foreground">
                      <AvatarFallback><User size={20}/></AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
               {isLoading && (
                  <div className="flex items-start gap-3">
                    <Avatar className="w-8 h-8 border-2 border-primary">
                       <AvatarFallback><Bot size={20} /></AvatarFallback>
                    </Avatar>
                    <div className="max-w-xs md:max-w-md lg:max-w-lg px-4 py-3 rounded-xl bg-secondary rounded-tl-none">
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-48" />
                        <Skeleton className="h-4 w-32" />
                      </div>
                    </div>
                  </div>
                )}
            </div>
          </ScrollArea>
        </CardContent>
        <CardFooter>
          <form onSubmit={handleSubmit} className="flex w-full items-center space-x-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              disabled={isLoading}
              className="flex-1"
              autoComplete="off"
            />
            <Button type="submit" size="icon" disabled={isLoading}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </CardFooter>
       </Card>
    </div>
  );
}
