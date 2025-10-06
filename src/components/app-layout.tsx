'use client';

import React, { useState } from 'react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import type { AnalysisReportData, AssessmentModule } from '@/lib/types';
import { NAV_ITEMS } from '@/lib/constants';
import { Logo } from '@/components/logo';
import { Button } from './ui/button';
import { ExternalLink } from 'lucide-react';
import { Skeleton } from './ui/skeleton';

// Dynamic imports for assessment components
import { CognitiveAssessment } from './assessments/cognitive-assessment';
import { MindyChat } from './assessments/mindy-chat';
import { ClockDrawingTest } from './assessments/clock-drawing-test';
import { VocalAnalysisTest } from './assessments/vocal-analysis-test';
import { StoryBuilder } from './assessments/story-builder';
import { AnalysisReport } from './analysis-report';
import { FocusPulse } from './assessments/mini-games/focus-pulse';
import { ReverseRecallChallenge } from './assessments/mini-games/reverse-recall-challenge';
import { SoundRecall } from './assessments/mini-games/sound-recall';
import { CreativeSpark } from './assessments/mini-games/creative-spark';
import { RealitySwap } from './assessments/mini-games/reality-swap';
import { WordMaze } from './assessments/mini-games/word-maze';

export function AppLayout() {
  const [activeModule, setActiveModule] = useState<AssessmentModule>('dashboard');
  const [analysisResult, setAnalysisResult] = useState<AnalysisReportData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSetAnalysisResult = (result: AnalysisReportData | null) => {
    setAnalysisResult(result);
  };
  
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="p-8 space-y-6">
            <Skeleton className="h-10 w-1/3" />
            <Skeleton className="h-6 w-2/3" />
            <div className="space-y-4 pt-4">
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
            </div>
        </div>
      );
    }

    if (analysisResult) {
      return <AnalysisReport data={analysisResult} onBack={() => setAnalysisResult(null)} />;
    }

    const props = { setIsLoading, setAnalysisResult: handleSetAnalysisResult };

    switch (activeModule) {
      case 'dashboard':
        return <CognitiveAssessment {...props} />;
      case 'mindy-chat':
        return <MindyChat />;
      case 'clock-drawing':
        return <ClockDrawingTest {...props} />;
      case 'vocal-analysis':
        return <VocalAnalysisTest {...props} />;
      case 'story-builder':
        return <StoryBuilder {...props} />;
      case 'focus-pulse':
        return <FocusPulse {...props} />;
      case 'reverse-recall-challenge':
        return <ReverseRecallChallenge {...props} />;
      case 'sound-recall':
        return <SoundRecall {...props} />;
      case 'creative-spark':
        return <CreativeSpark {...props} />;
      case 'reality-swap':
        return <RealitySwap {...props} />;
      case 'word-maze':
        return <WordMaze {...props} />;
      default:
        return <CognitiveAssessment {...props} />;
    }
  };

  const handleNavClick = (id: AssessmentModule) => {
    setActiveModule(id);
    setAnalysisResult(null); // Clear previous results when switching modules
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2" data-sidebar="header-content">
            <Logo className="w-8 h-8 text-primary" />
            <h1 className="text-xl font-semibold font-headline">ClarityCog</h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {NAV_ITEMS.map((item) => (
              <SidebarMenuItem key={item.id}>
                <SidebarMenuButton
                  onClick={() => handleNavClick(item.id)}
                  isActive={activeModule === item.id}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
            <SidebarMenu>
                <SidebarMenuItem>
                    <a href="https://firebase.google.com/docs/app-hosting" target="_blank" rel="noopener noreferrer">
                        <SidebarMenuButton tooltip="Learn about Firebase">
                            <ExternalLink />
                            <span>Learn about Firebase</span>
                        </SidebarMenuButton>
                    </a>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center justify-between p-2 border-b">
            <SidebarTrigger />
            <h2 className="font-semibold">{NAV_ITEMS.find(i => i.id === activeModule)?.label}</h2>
            <div className="w-7 h-7" />
        </header>
        <main className="flex-1 overflow-auto bg-muted/30">
            {renderContent()}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
