'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useAudioRecorder } from '@/hooks/use-audio-recorder';
import { analyzeVoiceBiometrics } from '@/ai/flows/analyze-voice-biometrics';
import type { AnalysisReportData } from '@/lib/types';
import { Mic, StopCircle, Play, RotateCcw } from 'lucide-react';

interface VocalAnalysisTestProps {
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

export function VocalAnalysisTest({ setIsLoading, setAnalysisResult }: VocalAnalysisTestProps) {
  const { isRecording, audioURL, audioBlob, startRecording, stopRecording, resetRecording } = useAudioRecorder();
  const { toast } = useToast();
  const [recordingTime, setRecordingTime] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime((prevTime) => {
          if (prevTime >= 30) {
            stopRecording();
            return 30;
          }
          return prevTime + 1;
        });
      }, 1000);
    } else {
      setRecordingTime(0);
      if (interval) clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRecording, stopRecording]);

  const handleSubmit = async () => {
    if (!audioBlob) {
      toast({
        title: 'No Audio Recorded',
        description: 'Please record your voice before submitting.',
        variant: 'destructive',
      });
      return;
    }
    
    if (recordingTime < 15 && audioBlob) {
      toast({
        title: 'Recording Too Short',
        description: 'Please record for at least 15 seconds.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    try {
      const audioDataUri = await blobToDataURL(audioBlob);
      const result = await analyzeVoiceBiometrics({ audioDataUri });
      setAnalysisResult({ ...result, title: 'Vocal Biomarker Analysis' });
      resetRecording();
    } catch (error) {
      console.error('Vocal analysis failed:', error);
      toast({
        title: 'Analysis Failed',
        description: 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    resetRecording();
  }

  return (
    <div className="flex flex-col h-full p-4 md:p-6 items-center justify-center">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Vocal Biomarker Analysis</CardTitle>
          <CardDescription>
            Record yourself speaking freely for 15-30 seconds.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          <div className="w-24 h-24 rounded-full flex items-center justify-center bg-muted">
            {isRecording ? (
              <div className="flex flex-col items-center">
                <Mic className="h-10 w-10 text-destructive animate-pulse" />
                <span className="text-sm font-semibold mt-1">{recordingTime}s</span>
              </div>
            ) : (
              <Mic className="h-10 w-10 text-muted-foreground" />
            )}
          </div>
          
          {!audioURL && !isRecording && (
            <Button onClick={startRecording} size="lg">
              <Mic className="mr-2" /> Start Recording
            </Button>
          )}

          {isRecording && (
            <Button onClick={stopRecording} size="lg" variant="destructive">
              <StopCircle className="mr-2" /> Stop Recording
            </Button>
          )}
          
          {audioURL && !isRecording && (
            <div className="w-full space-y-4">
                <audio src={audioURL} controls className="w-full" />
                <div className="flex gap-2 w-full">
                    <Button onClick={handleReset} variant="outline" className="flex-1">
                        <RotateCcw className="mr-2 h-4 w-4"/> Re-record
                    </Button>
                    <Button onClick={handleSubmit} className="flex-1">
                        Submit for Analysis
                    </Button>
                </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
