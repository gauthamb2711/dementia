'use client';
import React, { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { generateMiniGameChallenge, type GenerateMiniGameChallengeOutput } from '@/ai/flows/generate-mini-game-challenge';
import { analyzeMiniGameResponse } from '@/ai/flows/analyze-mini-game-response';
import type { AnalysisReportData } from '@/lib/types';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { BaseGameLayout } from './base-game-layout';

interface RealitySwapProps {
  setIsLoading: (isLoading: boolean) => void;
  setAnalysisResult: (result: AnalysisReportData | null) => void;
}

export function RealitySwap({ setIsLoading: setContainerLoading, setAnalysisResult }: RealitySwapProps) {
  const [challengeData, setChallengeData] = useState<GenerateMiniGameChallengeOutput | null>(null);
  const [userResponse, setUserResponse] = useState('');
  const [scenarios, setScenarios] = useState<string[]>([]);
  const [isLoadingChallenge, setIsLoadingChallenge] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchChallenge() {
      setIsLoadingChallenge(true);
      try {
        const data = await generateMiniGameChallenge({ gameType: 'reality-swap', difficulty: 'medium' });
        setChallengeData(data);
        
        const parsedScenarios = data.challenge
          .split(/Scenario \d: /)
          .map(s => s.trim())
          .filter(s => s);
        
        setScenarios(parsedScenarios);

      } catch (error) {
        toast({ title: 'Failed to load challenge', variant: 'destructive' });
      } finally {
        setIsLoadingChallenge(false);
      }
    }
    fetchChallenge();
  }, [toast]);

  const handleSubmit = async () => {
    if (!userResponse) {
      toast({ title: 'Please select an answer.', variant: 'destructive' });
      return;
    }
    setContainerLoading(true);
    try {
      const result = await analyzeMiniGameResponse({
        gameType: 'Reality Swap',
        userResponse,
        challenge: challengeData?.challenge,
      });
      setAnalysisResult({ ...result, title: 'Reality Swap Analysis' });
    } catch (error) {
      toast({ title: 'Failed to analyze response', variant: 'destructive' });
    } finally {
      setContainerLoading(false);
    }
  };

  return (
    <BaseGameLayout
      title="Reality Swap"
      instructions={challengeData?.instructions || null}
      isLoadingChallenge={isLoadingChallenge}
      onSubmit={handleSubmit}
      isSubmitting={false}
      isInputDisabled={!challengeData || !userResponse}
    >
      {isLoadingChallenge ? (
        <div className="space-y-4">
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
        </div>
      ) : (
        <RadioGroup value={userResponse} onValueChange={setUserResponse} className="space-y-2">
          {scenarios.map((scenario, index) => (
             <Label key={index} htmlFor={`scenario-${index}`} className="flex items-start space-x-3 p-4 rounded-md border border-input has-[input:checked]:border-primary bg-secondary">
               <RadioGroupItem value={scenario} id={`scenario-${index}`} className="mt-1"/>
               <span className="font-normal text-secondary-foreground">{`Scenario ${index + 1}: ${scenario}`}</span>
             </Label>
          ))}
        </RadioGroup>
      )}
    </BaseGameLayout>
  );
}
