'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Wand2, Loader2, AlertTriangle } from 'lucide-react';
import { getSuggestionsAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import type { KPI, Objective, OrganizationData, Perspective } from '@/lib/types';
import { ScrollArea } from './ui/scroll-area';

interface SuggestionsModalProps {
  kpi: KPI;
  objective: Objective;
  perspective: Perspective;
  organizationData: OrganizationData;
}

export default function SuggestionsModal({ kpi, objective, perspective, organizationData }: SuggestionsModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const { toast } = useToast();

  const handleGenerateSuggestions = async () => {
    setIsLoading(true);
    setSuggestions([]);
    
    const input = {
      kpiName: kpi.name,
      objective: objective.name,
      bscPerspective: perspective.name,
      currentValue: kpi.current,
      targetValue: kpi.target,
      actionPlans: objective.actionPlans.map(p => p.name),
      mission: organizationData.mission,
      vision: organizationData.vision,
      values: organizationData.values,
    };

    const result = await getSuggestionsAction(input);
    setIsLoading(false);

    if (result.success && result.suggestions) {
      setSuggestions(result.suggestions);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
      setIsOpen(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          <Wand2 className="mr-2 h-4 w-4" />
          Get Suggestions
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>AI Performance Suggestions</DialogTitle>
          <DialogDescription>
            AI-generated ideas to improve &quot;{kpi.name}&quot; based on your strategic context.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center space-y-4 h-64">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p className="text-muted-foreground">Generating suggestions...</p>
            </div>
          ) : suggestions.length > 0 ? (
            <ScrollArea className="h-64 pr-4">
                <ul className="space-y-3 list-decimal list-inside">
                    {suggestions.map((suggestion, index) => (
                        <li key={index} className="text-sm text-foreground/90 pl-2">{suggestion}</li>
                    ))}
                </ul>
            </ScrollArea>
          ) : (
            <div className="flex flex-col items-center justify-center space-y-4 h-64 text-center">
                <AlertTriangle className="h-12 w-12 text-muted-foreground/50"/>
                <p className="text-muted-foreground">Click the button below to generate suggestions.</p>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button type="button" onClick={handleGenerateSuggestions} disabled={isLoading}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            {suggestions.length > 0 ? 'Regenerate' : 'Generate'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
