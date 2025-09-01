"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, ExternalLink, Square } from "lucide-react";
import { getAiResponse } from "@/app/actions";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Typewriter } from "./Typewriter";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  isServiceQuery?: boolean;
}

const BreathingBallIndicator = () => (
    <div className="w-4 h-4 bg-primary rounded-full animate-breathing-ball" />
);

const linkify = (text: string) => {
    const chohanSpaceRegex = /Chohan Space/g;
    const parts = text.split(chohanSpaceRegex);
  
    return parts.flatMap((part, index) => {
      if (index === parts.length - 1) {
        return part;
      }
      return [
        part,
        <Link key={index} href="https://thechohan.space" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline-offset-4 hover:underline">
          Chohan Space<ExternalLink className="inline-block h-3 w-3 ml-1" />
        </Link>
      ];
    });
};


export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const stopGenerationRef = useRef(false);
  
  const scrollToBottom = useCallback(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, []);

  useEffect(() => {
    setMessages([
      {
        id: "greeting",
        role: "assistant",
        content: "Hello! I'm Chohan AI Assist, a large language model trained by Chohan Space. I can answer questions about our services or general web development topics. How can I help you today?",
      },
    ]);
  }, []);

  useEffect(() => {
    if (!isLoading) {
        scrollToBottom();
    }
  }, [messages, isLoading, scrollToBottom]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    stopGenerationRef.current = false;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const { answer, isServiceQuery } = await getAiResponse(userMessage.content);
      if (!stopGenerationRef.current) {
        const assistantMessage: Message = {
            id: (Date.now() + 1).toString(),
            role: "assistant",
            content: answer,
            isServiceQuery
        };
        setMessages((prev) => [...prev, assistantMessage]);
      }
    } catch (error) {
        if (!stopGenerationRef.current) {
            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: "Sorry, I ran into an issue. Please try again.",
            };
            setMessages((prev) => [...prev, errorMessage]);
        }
    } finally {
      setIsLoading(false);
      stopGenerationRef.current = false;
    }
  };

  const handleStopGeneration = () => {
    stopGenerationRef.current = true;
    setIsLoading(false);
  }
  
  const [typingFinished, setTypingFinished] = useState<Record<string, boolean>>({});
  const onTypingFinished = useCallback((id: string) => {
    setTypingFinished(prev => ({...prev, [id]: true}));
  }, []);


  return (
    <Card className="w-full max-w-2xl mx-auto flex flex-col h-full shadow-2xl shadow-primary/10">
      <CardHeader className="border-b">
        <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold font-headline">Chohan AI Assist</h2>
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-0 overflow-hidden">
        <ScrollArea className="h-full" viewportRef={scrollAreaRef}>
          <div className="p-4 md:p-6 space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex items-start gap-3",
                  message.role === "user" && "justify-end"
                )}
              >
                <div
                  className={cn(
                    "max-w-[75%] rounded-lg p-3 text-sm shadow-md",
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border"
                  )}
                >
                  {message.role === 'assistant' ? (
                    <Typewriter 
                      text={message.content}
                      onFinished={() => onTypingFinished(message.id)}
                      onCharacterTyped={scrollToBottom}
                      renderText={linkify}
                    />
                  ) : (
                    <p className="whitespace-pre-wrap">{message.content}</p>
                  )}
                   {message.role === 'assistant' && message.isServiceQuery && typingFinished[message.id] && (
                    <div className="mt-3 pt-3 border-t">
                      <p className="text-xs text-muted-foreground mb-2">Need more details?</p>
                      <Button asChild variant="outline" size="sm">
                        <Link href="https://thechohan.space/contact" target="_blank">
                          Contact Us
                          <ExternalLink className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-3">
                <BreathingBallIndicator />
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="p-4 border-t">
        <form onSubmit={handleSendMessage} className="flex w-full items-center gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about our services..."
            autoComplete="off"
            disabled={isLoading}
            className="flex-1"
          />
          {isLoading ? (
            <Button type="button" size="icon" onClick={handleStopGeneration} variant="destructive">
              <Square className="h-5 w-5" />
              <span className="sr-only">Stop</span>
            </Button>
          ) : (
            <Button type="submit" size="icon" disabled={!input.trim()}>
              <Send className="h-5 w-5" />
              <span className="sr-only">Send</span>
            </Button>
          )}
        </form>
      </CardFooter>
    </Card>
  );
}
