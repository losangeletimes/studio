'use client';

import { useState, useRef, useEffect, type FormEvent } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { suggestAndExplainCommand } from '@/ai/flows/ai-powered-terminal-commands';
import { Terminal, ChevronRight, Wand2 } from 'lucide-react';

interface HistoryItem {
  id: number;
  type: 'command' | 'response' | 'suggestion';
  content: string | { suggestion: string; explanation: string };
}

const initialMessage = `DebugVision Pro Terminal
Type a command to get an AI-powered analysis and suggestion.
Try 'htop' or 'netstat -tuln' to start.
`;

export default function TerminalInterface() {
  const [history, setHistory] = useState<HistoryItem[]>([
    { id: 1, type: 'response', content: initialMessage },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [history]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const command = inputValue.trim();
    const newHistory: HistoryItem[] = [
      ...history,
      { id: Date.now(), type: 'command', content: command },
    ];
    setHistory(newHistory);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await suggestAndExplainCommand({
        command: command,
        context: 'OS: Linux, Directory: /var/log, Recent Commands: ls -la',
      });
      setHistory((prev) => [
        ...prev,
        { id: Date.now() + 1, type: 'suggestion', content: response },
      ]);
    } catch (error) {
      setHistory((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          type: 'response',
          content: 'Error: Could not get suggestion.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-full flex-col rounded-lg border bg-card text-sm font-code">
      <div className="flex items-center gap-2 border-b p-3">
        <Terminal className="h-5 w-5" />
        <p className="font-semibold">AI-Powered Terminal</p>
      </div>
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          {history.map((item) => (
            <div key={item.id}>
              {item.type === 'command' && (
                <div className="flex items-center gap-2">
                  <span className="text-accent">
                    <ChevronRight className="h-4 w-4" />
                  </span>
                  <span>{item.content as string}</span>
                </div>
              )}
              {item.type === 'response' && (
                <div className="whitespace-pre-wrap text-muted-foreground">
                  {item.content as string}
                </div>
              )}
              {item.type === 'suggestion' && typeof item.content === 'object' && (
                <div className="rounded-md border border-primary/20 bg-primary/10 p-3">
                  <div className="flex items-center gap-2 font-semibold text-primary">
                    <Wand2 className="h-4 w-4" />
                    <span>AI Suggestion</span>
                  </div>
                  <div className="mt-2 text-foreground">
                    <span className="text-accent mr-2">&gt;</span>
                    <code>{(item.content as any).suggestion}</code>
                  </div>
                  <p className="mt-2 whitespace-pre-wrap text-muted-foreground">
                    {(item.content as any).explanation}
                  </p>
                </div>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <span className="text-accent">
                <ChevronRight className="h-4 w-4 animate-pulse" />
              </span>
              <span>Analyzing...</span>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="border-t p-2">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <ChevronRight className="h-4 w-4 text-accent" />
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter a command..."
            className="h-8 flex-1 border-none bg-transparent shadow-none ring-offset-0 focus-visible:ring-0"
            disabled={isLoading}
            autoFocus
          />
          <Button type="submit" size="sm" disabled={isLoading}>
            Run
          </Button>
        </form>
      </div>
    </div>
  );
}
