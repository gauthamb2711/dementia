'use client';
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

interface BaseGameLayoutProps {
  title: string;
  instructions: string | null;
  isLoadingChallenge: boolean;
  children: React.ReactNode;
  onSubmit: () => void;
  isSubmitting: boolean;
  isInputDisabled: boolean;
}

export function BaseGameLayout({
  title,
  instructions,
  isLoadingChallenge,
  children,
  onSubmit,
  isSubmitting,
  isInputDisabled,
}: BaseGameLayoutProps) {
  return (
    <div className="flex flex-col h-full p-4 md:p-6 items-center justify-center">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">{title}</CardTitle>
          {isLoadingChallenge ? (
            <Skeleton className="h-5 w-3/4 mt-1" />
          ) : (
            instructions && <CardDescription>{instructions}</CardDescription>
          )}
        </CardHeader>
        <CardContent className="space-y-4">
          <div>{children}</div>
          <Button onClick={onSubmit} disabled={isSubmitting || isInputDisabled} className="w-full" size="lg">
            {isSubmitting ? 'Analyzing...' : 'Submit Answer'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
