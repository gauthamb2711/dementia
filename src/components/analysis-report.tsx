'use client';
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, CheckCircle, AlertTriangle, List, Star, TrendingDown, Check } from 'lucide-react';
import type { AnalysisReportData } from '@/lib/types';
import { RiskScoreChart } from './risk-score-chart';
import { Separator } from './ui/separator';
import { PerformanceSummary } from './performance-summary';
import { cn } from '@/lib/utils';

interface AnalysisReportProps {
  data: AnalysisReportData;
  onBack: () => void;
}

function getRecommendationInfo(recommendation: string | undefined) {
    switch (recommendation) {
        case 'Normal':
            return { icon: CheckCircle, color: 'text-green-400', text: 'Normal Cognitive Function' };
        case 'Monitor':
            return { icon: AlertTriangle, color: 'text-yellow-400', text: 'Monitoring Recommended' };
        case 'Needs Clinical Referral':
            return { icon: AlertTriangle, color: 'text-red-400', text: 'Clinical Referral Recommended' };
        default:
            return { icon: List, color: 'text-primary', text: 'Analysis Complete' };
    }
}

const getPerformanceScore = (data: AnalysisReportData): number | null => {
    if ('concentrationScore' in data) { // MiniGame
        const scores = [data.concentrationScore, data.processingSpeedScore, data.memoryRecallScore, data.creativityScore].filter(s => typeof s === 'number');
        if (scores.length > 0) {
            return scores.reduce((a, b) => a + b, 0) / scores.length;
        }
    }
    if ('memoryRecall' in data && 'riskScore' in data) { // Speech & Text
        const baseScore = data.memoryRecall;
        // Simple heuristic: performance is inversely related to risk, but starts with memory recall
        const score = Math.max(0, baseScore - (data.riskScore / 2));
        return Math.min(100, score);
    }
    if ('cognitiveRiskScore' in data) { // Vocal
        return 100 - data.cognitiveRiskScore;
    }
    // For clock and story, we can derive a score from the text analysis length
    if('numberPlacement' in data){ // Clock
        const totalLength = data.numberPlacement.length + data.handPosition.length + data.overallStructure.length;
        return Math.min(100, Math.max(0, totalLength / 10)); // Heuristic
    }
    if('logic' in data){ // Story
         const totalLength = data.logic.length + data.coherence.length + data.creativity.length + data.recall.length;
        return Math.min(100, Math.max(0, totalLength / 20)); // Heuristic
    }
    return null;
}

export function AnalysisReport({ data, onBack }: AnalysisReportProps) {
  const riskScore = 'riskScore' in data ? data.riskScore : ('cognitiveRiskScore' in data ? data.cognitiveRiskScore : null);
  const recommendation = 'recommendation' in data ? data.recommendation : undefined;
  const observations = 'observations' in data ? data.observations : ('cognitiveObservations' in data ? data.cognitiveObservations : ('observation' in data ? data.observation : null));
  const strengths = 'strengths' in data ? data.strengths : [];
  const weaknesses = 'weaknesses' in data ? data.weaknesses : [];
  const nextSteps = 'nextSteps' in data ? data.nextSteps : [];
  
  const recommendationInfo = getRecommendationInfo(recommendation);
  const performanceScore = getPerformanceScore(data);

  return (
    <div className="p-4 md:p-6 max-w-5xl mx-auto">
      <Button onClick={onBack} variant="ghost" className="mb-4 hover:bg-white/10 hover:neon-text">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Test
      </Button>
      <div className="neon-glow-border">
      <Card className="overflow-hidden bg-transparent glassmorphism-card !rounded-lg">
        <CardHeader className="bg-black/20">
          <CardTitle className="text-3xl font-bold font-headline neon-text tracking-wider">{data.title}</CardTitle>
          <div className="flex items-center gap-2 pt-2">
            <recommendationInfo.icon className={`h-6 w-6 ${recommendationInfo.color}`} />
            <CardDescription className={`text-lg font-semibold ${recommendationInfo.color}`}>
              {recommendationInfo.text}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-6 grid gap-8 md:grid-cols-3">
          <div className="md:col-span-1 flex flex-col items-center justify-start gap-8">
            {performanceScore !== null && <PerformanceSummary score={performanceScore} />}
            {riskScore !== null && (
                <div className="flex flex-col items-center justify-center w-full glassmorphism-card p-4">
                <h3 className="text-lg font-semibold mb-4 text-center neon-text">Cognitive Risk Score</h3>
                <RiskScoreChart score={riskScore} />
                <p className="text-center text-muted-foreground text-xs mt-4 font-mono">
                    This score is an AI-powered estimate and not a clinical diagnosis.
                </p>
                </div>
            )}
          </div>
          
          <div className="md:col-span-2 space-y-6 glassmorphism-card p-6 holographic-glow">
              {observations && (
                <div>
                  <h3 className="text-xl font-semibold mb-2 neon-text">Observations</h3>
                  <p className="text-muted-foreground text-base">{observations}</p>
                </div>
              )}
               {(strengths.length > 0 || weaknesses.length > 0) && <Separator className="bg-white/10" />}

                 {strengths.length > 0 && (
                        <div className="space-y-3">
                            <h3 className="text-lg font-semibold flex items-center text-green-400 neon-text"><Star className="mr-2 h-5 w-5" /> Strengths</h3>
                            <div className="flex flex-wrap gap-2">
                                {strengths.map(s => <Badge key={s} variant="secondary" className="text-base bg-green-500/10 text-green-300 border-green-500/30">{s}</Badge>)}
                            </div>
                        </div>
                    )}
                    {weaknesses.length > 0 && (
                        <div className="space-y-3">
                            <h3 className="text-lg font-semibold flex items-center text-orange-400 neon-text"><TrendingDown className="mr-2 h-5 w-5" /> Areas for Attention</h3>
                             <div className="flex flex-wrap gap-2">
                                {weaknesses.map(w => <Badge key={w} variant="outline" className="text-base bg-orange-500/10 text-orange-300 border-orange-500/30">{w}</Badge>)}
                            </div>
                        </div>
                    )}

               {(Object.keys(data).length > 0) && <Separator className="bg-white/10" />}

              {Object.entries(data).map(([key, value]) => {
                if (['title', 'riskScore', 'cognitiveRiskScore', 'recommendation', 'strengths', 'weaknesses', 'nextSteps', 'observation', 'observations', 'cognitiveObservations', 'concentrationScore', 'processingSpeedScore', 'memoryRecallScore', 'creativityScore', 'memoryRecall'].includes(key)) return null;

                const formattedKey = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
                
                return (
                    <div key={key}>
                        <h4 className="font-semibold text-primary">{formattedKey}</h4>
                        <p className="text-muted-foreground">{String(value)}</p>
                    </div>
                );
              })}
          </div>
        </CardContent>
        
        {nextSteps.length > 0 && (
          <CardFooter className="bg-black/20 p-6 flex-col items-start">
             <h3 className="text-lg font-semibold mb-2 neon-text">Recommended Next Steps</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                {nextSteps.map((step, i) => <li key={i} className="flex items-center gap-2"><Check className="text-green-400"/><span>{step}</span></li>)}
              </ul>
          </CardFooter>
        )}
      </Card>
      </div>
    </div>
  );
}
