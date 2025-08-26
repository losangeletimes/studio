'use client';

import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { analyzeLogEntry } from '@/ai/flows/analyze-log-entry';
import type { AnalyzeLogEntryOutput } from '@/ai/flows/analyze-log-entry';
import type { Log } from '@/lib/data';
import { Wand2, Zap } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface LogInspectSheetProps {
  log: Log | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function LogInspectSheet({
  log,
  isOpen,
  onOpenChange,
}: LogInspectSheetProps) {
  const [analysis, setAnalysis] = useState<AnalyzeLogEntryOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleAnalyze = async () => {
    if (!log) return;
    setIsLoading(true);
    setAnalysis(null);
    try {
      const result = await analyzeLogEntry({ logEntry: JSON.stringify(log, null, 2) });
      setAnalysis(result);
    } catch (error) {
      console.error('AI analysis failed:', error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'The AI-powered analysis could not be completed.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-2xl">
        <SheetHeader>
          <SheetTitle>Inspect Log Entry</SheetTitle>
          <SheetDescription>
            View detailed information and run AI-powered analysis.
          </SheetDescription>
        </SheetHeader>
        <Separator className="my-4" />
        <ScrollArea className="h-[calc(100vh-12rem)]">
          <div className="space-y-6 pr-6">
            <div>
              <h3 className="mb-2 font-semibold">Log Data</h3>
              <pre className="mt-2 rounded-md bg-muted p-4 text-xs font-code text-muted-foreground">
                {log ? JSON.stringify(log, null, 2) : 'No log selected.'}
              </pre>
            </div>

            <Separator />

            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">AI Analysis</h3>
                <Button
                  onClick={handleAnalyze}
                  disabled={isLoading || !log}
                  size="sm"
                  variant="outline"
                >
                  {isLoading ? (
                    <Zap className="mr-2 h-4 w-4 animate-ping" />
                  ) : (
                    <Wand2 className="mr-2 h-4 w-4" />
                  )}
                  Analyze
                </Button>
              </div>

              {isLoading && (
                <div className="mt-4 space-y-4">
                   <div>
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="mt-2 h-16 w-full" />
                  </div>
                  <div>
                    <Skeleton className="h-4 w-48" />
                     <Skeleton className="mt-2 h-24 w-full" />
                  </div>
                </div>
              )}

              {analysis && (
                 <div className="mt-4 space-y-4 text-sm">
                   <div>
                     <h4 className="font-medium text-primary">Analysis</h4>
                     <p className="mt-1 text-muted-foreground">{analysis.analysis}</p>
                   </div>
                    <div>
                     <h4 className="font-medium text-primary">Suggestions</h4>
                     <p className="mt-1 text-muted-foreground">{analysis.suggestions}</p>
                   </div>
                 </div>
              )}
            </div>
          </div>
        </ScrollArea>
        <SheetFooter className="pt-4">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
