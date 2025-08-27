'use client';

import { useState } from 'react';
import type { App } from '@/lib/data';
import { suggestAppGroupings, type SuggestAppGroupingsOutput } from '@/ai/flows/suggest-app-groupings';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles, Wand2 } from 'lucide-react';
import { Badge } from './ui/badge';

interface AiLayoutSuggesterProps {
  apps: App[];
}

type SuggestedGrouping = SuggestAppGroupingsOutput['suggestedGroupings'][0];

export default function AiLayoutSuggester({ apps }: AiLayoutSuggesterProps) {
  const [suggestions, setSuggestions] = useState<SuggestedGrouping[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleAiSuggest = async () => {
    setIsLoading(true);
    setSuggestions(null);
    try {
      const appList = apps.map((app) => app.name);
      const result = await suggestAppGroupings({ appList, industry: 'General Business' });
      if (result.suggestedGroupings && result.suggestedGroupings.length > 0) {
        setSuggestions(result.suggestedGroupings);
      } else {
        toast({
          title: 'No suggestions found',
          description: 'The AI could not generate new groupings at this time.',
        });
      }
    } catch (error) {
      console.error('AI suggestion error:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to get AI suggestions. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="bg-card/80 border-dashed border-primary/50">
      <CardHeader className="flex-row items-center gap-4">
        <div className="bg-primary/20 text-primary p-3 rounded-full">
          <Wand2 className="h-6 w-6" />
        </div>
        <div>
          <CardTitle className="flex items-center gap-2">
            AI-Powered Organization
            <Badge variant="outline" className="border-primary/50 text-primary">New</Badge>
          </CardTitle>
          <CardDescription>Let our magical AI suggest new ways to group your apps.</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <Button onClick={handleAiSuggest} disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          {isLoading ? 'Thinking...' : 'Generate Suggestions'}
        </Button>

        {suggestions && (
          <div className="mt-6">
            <h3 className="font-semibold mb-2">Suggested Groupings:</h3>
            <Accordion type="single" collapsible className="w-full">
              {suggestions.map((group) => (
                <AccordionItem value={group.groupName} key={group.groupName}>
                  <AccordionTrigger>{group.groupName}</AccordionTrigger>
                  <AccordionContent>
                    <ul className="list-disc pl-5 text-muted-foreground">
                      {group.apps.map((appName) => (
                        <li key={appName}>{appName}</li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
