'use client';
import React, { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { generateMiniGameChallenge, type GenerateMiniGameChallengeOutput } from '@/ai/flows/generate-mini-game-challenge';
import { analyzeMiniGameResponse } from '@/ai/flows/analyze-mini-game-response';
import type { AnalysisReportData } from '@/lib/types';
import { Textarea } from '@/components/ui/textarea';
import { Skeleton } from '@/components/ui/skeleton';
import { BaseGameLayout } from './base-game-layout';

interface CreativeSparkProps {
  setIsLoading: (isLoading: boolean) => void;
  setAnalysisResult: (result: AnalysisReportData | null) => void;
}

export function CreativeSpark({ setIsLoading: setContainerLoading, setAnalysisResult }: CreativeSparkProps) {
  const [challengeData, setChallengeData] = useState<GenerateMiniGameChallengeOutput | null>(null);
  const [userResponse, setUserResponse] = useState('');
  const [isLoadingChallenge, setIsLoadingChallenge] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchChallenge() {
      setIsLoadingChallenge(true);
      try {
        const data = await generateMiniGameChallenge({ gameType: 'creative-spark', difficulty: 'medium' });
        setChallengeData(data);
      } catch (error) {
        toast({ title: 'Failed to load challenge', variant: 'destructive' });
      } finally {
        setIsLoadingChallenge(false);
      }
    }
    fetchChallenge();
  }, [toast]);

  const handleSubmit = async () => {
    if (!userResponse.trim()) {
      toast({ title: 'Please provide an answer.', variant: 'destructive' });
      return;
    }
    setContainerLoading(true);
    try {
      const result = await analyzeMiniGameResponse({
        gameType: 'Creative Spark',
        userResponse,
        challenge: challengeData?.challenge,
      });
      setAnalysisResult({ ...result, title: 'Creative Spark Analysis' });
    } catch (error) {
      toast({ title: 'Failed to analyze response', variant: 'destructive' });
    } finally {
      setContainerLoading(false);
    }
  };

  return (
    <BaseGameLayout
      title="Creative Spark"
      instructions={challengeData?.instructions || null}
      isLoadingChallenge={isLoadingChallenge}
      onSubmit={handleSubmit}
      isSubmitting={false}
      isInputDisabled={!challengeData}
    >
      {isLoadingChallenge ? (
        <Skeleton className="h-12 w-full" />
      ) : (
        <div className="p-4 rounded-lg bg-secondary text-center">
            <p className="text-xl font-semibold italic">"{challengeData?.challenge}"</p>
        </div>
      )}
      <Textarea
        value={userResponse}
        onChange={(e) => setUserResponse(e.target.value)}
        placeholder="Let your imagination flow..."
        className="mt-4"
        rows={5}
        disabled={isLoadingChallenge}
      />
    </BaseGameLayout>
  );
}
