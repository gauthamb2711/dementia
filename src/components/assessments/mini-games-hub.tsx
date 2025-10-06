'use client';
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { MINI_GAMES } from '@/lib/constants';
import type { AnalysisReportData } from '@/lib/types';
import { FocusPulse } from './mini-games/focus-pulse';
import { ReverseRecallChallenge } from './mini-games/reverse-recall-challenge';
import { SoundRecall } from './mini-games/sound-recall';
import { CreativeSpark } from './mini-games/creative-spark';
import { RealitySwap } from './mini-games/reality-swap';
import { WordMaze } from './mini-games/word-maze';

interface MiniGamesHubProps {
  setIsLoading: (isLoading: boolean) => void;
  setAnalysisResult: (result: AnalysisReportData | null) => void;
}

export function MiniGamesHub({ setIsLoading, setAnalysisResult }: MiniGamesHubProps) {
  const [activeGame, setActiveGame] = useState<string | null>(null);

  const renderActiveGame = () => {
    const props = { setIsLoading, setAnalysisResult };
    switch (activeGame) {
      case 'focus-pulse': return <FocusPulse {...props} />;
      case 'reverse-recall-challenge': return <ReverseRecallChallenge {...props} />;
      case 'sound-recall': return <SoundRecall {...props} />;
      case 'creative-spark': return <CreativeSpark {...props} />;
      case 'reality-swap': return <RealitySwap {...props} />;
      case 'word-maze': return <WordMaze {...props} />;
      default: return null;
    }
  };

  if (activeGame) {
    return (
      <div>
        <Button variant="ghost" onClick={() => setActiveGame(null)} className="m-4">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Mini-Games
        </Button>
        {renderActiveGame()}
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Cognitive Mini-Games</CardTitle>
          <CardDescription>Choose a game to test your cognitive skills in a fun and engaging way.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {MINI_GAMES.map((game) => (
            <Card key={game.id} className="flex flex-col">
              <CardHeader>
                <CardTitle>{game.name}</CardTitle>
                <CardDescription className="flex-grow">{game.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" onClick={() => setActiveGame(game.id)}>Play Now</Button>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
