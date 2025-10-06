'use client';
import type { FC } from 'react';
import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Mic, MicOff } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { analyzeSpeechAndText } from '@/ai/flows/analyze-user-input-for-dementia-signs';
import type { AnalysisReportData } from '@/lib/types';
import { MEMORY_WORDS } from '@/lib/constants';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

interface CognitiveAssessmentProps {
  setIsLoading: (isLoading: boolean) => void;
  setAnalysisResult: (result: AnalysisReportData | null) => void;
}

const FAKE_TRANSCRIPTION = "I went to the park today and saw some birds. It was a beautiful day, the sun was shining. I remembered some of the words from the list, like river, sun, and house. It was a nice walk.";

export const CognitiveAssessment: FC<CognitiveAssessmentProps> = ({ setIsLoading, setAnalysisResult }) => {
  const [text, setText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isMemoryTaskActive, setIsMemoryTaskActive] = useState(false);
  const [memoryTaskStage, setMemoryTaskStage] = useState<'idle' | 'memorizing' | 'recalling'>('idle');
  const [countdown, setCountdown] = useState(15);
  const { toast } = useToast();
  const countdownIntervalRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    return () => {
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
      }
    };
  }, []);

  const handleRecord = () => {
    setIsRecording((prev) => !prev);
    if (!isRecording) {
      setTimeout(() => {
        setText((prev) => prev ? `${prev}\n${FAKE_TRANSCRIPTION}`: FAKE_TRANSCRIPTION);
        setIsRecording(false);
        toast({
          title: 'Transcription Complete',
          description: 'Your spoken words have been added to the text area.',
        });
      }, 3000);
    }
  };
  
  const startMemoryTask = () => {
    setIsMemoryTaskActive(true);
    setMemoryTaskStage('memorizing');
    setCountdown(15);
    countdownIntervalRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownIntervalRef.current);
          setMemoryTaskStage('recalling');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleSubmit = async () => {
    if (!text.trim()) {
      toast({
        title: 'Input Required',
        description: 'Please describe your day or complete a task before submitting.',
        variant: 'destructive',
      });
      return;
    }
    setIsLoading(true);
    try {
      const result = await analyzeSpeechAndText({ textInput: text });
      setAnalysisResult({ ...result, title: 'Speech & Text Analysis' });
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

  const renderMemoryTask = () => {
    switch (memoryTaskStage) {
      case 'memorizing':
        return (
          <Card className="my-4 bg-secondary">
            <CardHeader>
              <CardTitle>Memorize These Words</CardTitle>
              <CardDescription>You have {countdown} seconds remaining.</CardDescription>
              <Progress value={(countdown / 15) * 100} className="w-full" />
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {MEMORY_WORDS.map((word) => (
                <Badge key={word} variant="outline" className="text-lg py-1 px-3 bg-background">
                  {word}
                </Badge>
              ))}
            </CardContent>
          </Card>
        );
      case 'recalling':
        return (
          <Card className="my-4 border-primary">
            <CardHeader>
              <CardTitle>Time's Up!</CardTitle>
              <CardDescription>
                Please type the words you recall into the main text area below.
              </CardDescription>
            </CardHeader>
          </Card>
        );
      default:
        return (
          <Button onClick={startMemoryTask} className="w-full md:w-auto mt-4">
            Start 15-Second Memory Task
          </Button>
        );
    }
  };

  return (
    <div className="flex flex-col h-full p-4 md:p-6">
      <Card className="flex-grow flex flex-col">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Speech &amp; Text Analysis</CardTitle>
          <CardDescription>
            Describe your day, your thoughts, or complete a memory task. You can type or record your voice.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow flex flex-col gap-4">
          <div className="relative flex-grow">
            <Textarea
              placeholder="Start typing here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full h-full text-base resize-none"
              disabled={memoryTaskStage === 'memorizing'}
            />
          </div>
          <div className="flex flex-col md:flex-row gap-2 justify-between items-center">
            <div className="flex gap-2">
              <Button onClick={handleRecord} variant={isRecording ? 'destructive' : 'outline'}>
                {isRecording ? <MicOff /> : <Mic />}
                {isRecording ? 'Recording...' : 'Record Audio'}
              </Button>
            </div>
            {renderMemoryTask()}
          </div>
        </CardContent>
      </Card>
      <div className="mt-4 flex justify-end">
        <Button onClick={handleSubmit} size="lg">Submit for Analysis</Button>
      </div>
    </div>
  );
};
