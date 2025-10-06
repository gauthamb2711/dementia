'use client';
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { analyzeClockDrawing } from '@/ai/flows/analyze-clock-drawing';
import type { AnalysisReportData } from '@/lib/types';
import DrawingCanvas from '@/components/drawing-canvas';
import { Skeleton } from '@/components/ui/skeleton';

interface ClockDrawingTestProps {
  setIsLoading: (isLoading: boolean) => void;
  setAnalysisResult: (result: AnalysisReportData | null) => void;
}

export function ClockDrawingTest({ setIsLoading, setAnalysisResult }: ClockDrawingTestProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasDrawing, setHasDrawing] = useState(false);
  const { toast } = useToast();
  const [canvasSize, setCanvasSize] = useState(300);

  const timeToDraw = useMemo(() => {
    const hour = Math.floor(Math.random() * 12) + 1;
    const minute = Math.floor(Math.random() * 12) * 5;
    return `${hour}:${minute.toString().padStart(2, '0')}`;
  }, []);

  useEffect(() => {
    const updateSize = () => {
      const size = window.innerWidth < 768 ? 300 : 400;
      setCanvasSize(size);
    };
    window.addEventListener('resize', updateSize);
    updateSize();
    return () => window.removeEventListener('resize', updateSize);
  }, []);


  const handleClear = () => {
    setHasDrawing(false);
  };
  
  // A simple check if there's any drawing on the canvas
  const checkDrawing = () => {
     const canvas = canvasRef.current;
     if (!canvas) return;
     // This is a naive check. A better implementation would check for non-background pixels.
     // For now, we set hasDrawing to true on any drawing action.
     // The component DrawingCanvas does not expose drawing events, so this will be handled via user interaction on the canvas.
     setHasDrawing(true);
  }

  const handleSubmit = async () => {
    const canvas = canvasRef.current;
    if (!canvas || !hasDrawing) {
      toast({
        title: 'No Drawing',
        description: 'Please draw the clock before submitting.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    const drawingDataUri = canvas.toDataURL('image/png');

    try {
      const result = await analyzeClockDrawing({ drawingDataUri });
      setAnalysisResult({ ...result, title: 'Clock Drawing Test Analysis' });
    } catch (error) {
      console.error('Clock drawing analysis failed:', error);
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
    <div className="flex flex-col h-full p-4 md:p-6 items-center justify-center">
      <Card className="w-full max-w-md md:max-w-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Clock Drawing Test</CardTitle>
          <CardDescription>
            Draw a clock face showing the time: <span className="font-bold text-primary">{timeToDraw}</span>.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4" onPointerDownCapture={checkDrawing}>
          <DrawingCanvas 
            width={canvasSize} 
            height={canvasSize} 
            canvasRef={canvasRef}
            onClear={handleClear} 
          />
          <Button onClick={handleSubmit} size="lg" className="w-full">
            Submit for Analysis
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
