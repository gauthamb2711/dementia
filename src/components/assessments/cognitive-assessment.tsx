'use client';
import type { FC } from 'react';
import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Mic, MicOff, StopCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { analyzeSpeechAndText } from '@/ai/flows/analyze-user-input-for-dementia-signs';
import type { AnalysisReportData } from '@/lib/types';
import { MEMORY_WORDS } from '@/lib/constants';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useAudioRecorder } from '@/hooks/use-audio-recorder';
import { transcribeAudio } from '@/ai/flows/transcribe-audio';

interface CognitiveAssessmentProps {
  setIsLoading: (isLoading: boolean) => void;
  setAnalysisResult: (result: AnalysisReportData | null) => void;
}

const blobToDataURL = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

export const CognitiveAssessment: FC<CognitiveAssessmentProps> = ({ setIsLoading, setAnalysisResult }) => {
  const [text, setText] = useState('');
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [isMemoryTaskActive, setIsMemoryTaskActive] = useState(false);
  const [memoryTaskStage, setMemoryTaskStage] = useState<'idle' | 'memorizing' | 'recalling'>('idle');
  const [countdown, setCountdown] = useState(15);
  const { toast } = useToast();
  const countdownIntervalRef = useRef<NodeJS.Timeout>();
  const { isRecording, startRecording, stopRecording, audioBlob, resetRecording } = useAudioRecorder();


  useEffect(() => {
    return () => {
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
      }
    };
  }, []);

  const handleRecord = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  useEffect(() => {
    async function transcribe() {
      if (!audioBlob) return;
      
      setIsTranscribing(true);
      try {
        const audioDataUri = await blobToDataURL(audioBlob);
        const result = await transcribeAudio({ audioDataUri });
        setText((prev) => (prev ? `${prev}\n${result.transcription}` : result.transcription));
        toast({
          title: 'Transcription Complete',
          description: 'Your spoken words have been added to the text area.',
        });
      } catch (error) {
        console.error('Transcription failed:', error);
        toast({
          title: 'Transcription Failed',
          description: 'Could not transcribe audio. Please try again.',
          variant: 'destructive',
        });
      } finally {
        setIsTranscribing(false);
        resetRecording();
      }
    }
    transcribe();
  }, [audioBlob, toast, resetRecording]);
  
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
          <Button onClick={startMemoryTask} className="w-full md:w-auto mt-4" disabled={isRecording || isTranscribing}>
            Start 15-Second Memory Task
          </Button>
        );
    }
  };
  
  const getRecordButtonContent = () => {
    if (isRecording) return <><StopCircle /> Stop Recording</>;
    if (isTranscribing) return 'Transcribing...';
    return <><Mic /> Record Audio</>;
  }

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
              disabled={memoryTaskStage === 'memorizing' || isRecording || isTranscribing}
            />
          </div>
          <div className="flex flex-col md:flex-row gap-2 justify-between items-center">
            <div className="flex gap-2">
              <Button onClick={handleRecord} variant={isRecording ? 'destructive' : 'outline'} disabled={isTranscribing}>
                {getRecordButtonContent()}
              </Button>
            </div>
            {renderMemoryTask()}
          </div>
        </CardContent>
      </Card>
      <div className="mt-4 flex justify-end">
        <Button onClick={handleSubmit} size="lg" disabled={isRecording || isTranscribing}>Submit for Analysis</Button>
      </div>
    </div>
  );
};
