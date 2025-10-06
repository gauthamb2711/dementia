'use client';
import React, { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { analyzeStoryCompletion } from '@/ai/flows/analyze-story-completion';
import type { AnalysisReportData } from '@/lib/types';
import { RefreshCcw } from 'lucide-react';

interface StoryBuilderProps {
  setIsLoading: (isLoading: boolean) => void;
  setAnalysisResult: (result: AnalysisReportData | null) => void;
}

const STORY_STARTERS = [
  "The old lighthouse keeper found a mysterious, glowing shell on the shore after the storm...",
  "In a city where everyone could fly, a young girl was born with the strange ability to walk on walls...",
  "The antique music box played a melody that wasn't on its cylinder, a tune only the cat seemed to recognize...",
  "Once a year, for a single hour, the statue in the center of town would come to life and answer one question...",
  "The last dragon on Earth wasn't a fearsome beast, but a tiny creature that lived in a teapot and drank only chamomile...",
];

export function StoryBuilder({ setIsLoading, setAnalysisResult }: StoryBuilderProps) {
  const [completion, setCompletion] = useState('');
  const [storyStarter, setStoryStarter] = useState(STORY_STARTERS[0]);
  const { toast } = useToast();

  const handleNewStarter = () => {
    let newStarter;
    do {
      newStarter = STORY_STARTERS[Math.floor(Math.random() * STORY_STARTERS.length)];
    } while (newStarter === storyStarter);
    setStoryStarter(newStarter);
    setCompletion('');
  };
  
  const handleSubmit = async () => {
    if (!completion.trim()) {
      toast({
        title: 'Input Required',
        description: 'Please continue the story before submitting.',
        variant: 'destructive',
      });
      return;
    }
    setIsLoading(true);
    try {
      const result = await analyzeStoryCompletion({ storyStarter, storyCompletion: completion });
      setAnalysisResult({ ...result, title: 'Story Builder Analysis' });
    } catch (error) {
      console.error('Analysis failed:', error);
      toast({
        title: 'Analysis Failed',
        description: 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full p-4 md:p-6">
      <Card className="flex-grow flex flex-col">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-2xl font-headline">Story Builder</CardTitle>
              <CardDescription>
                Continue the story below in your own words.
              </CardDescription>
            </div>
            <Button variant="ghost" size="icon" onClick={handleNewStarter} aria-label="New Story Starter">
              <RefreshCcw className="h-5 w-5" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="flex-grow flex flex-col gap-4">
          <div className="p-4 rounded-lg bg-secondary italic text-secondary-foreground">
            <p>{storyStarter}</p>
          </div>
          <Textarea
            placeholder="What happens next...?"
            value={completion}
            onChange={(e) => setCompletion(e.target.value)}
            className="w-full flex-grow text-base resize-none"
            rows={10}
          />
        </CardContent>
      </Card>
      <div className="mt-4 flex justify-end">
        <Button onClick={handleSubmit} size="lg">Submit for Analysis</Button>
      </div>
    </div>
  );
}
