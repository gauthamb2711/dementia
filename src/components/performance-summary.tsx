'use client';
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface PerformanceSummaryProps {
  score: number;
}

const getScoreColor = (score: number) => {
  if (score >= 80) return 'text-green-400';
  if (score >= 50) return 'text-yellow-400';
  return 'text-red-400';
};

const getRingColor = (score: number) => {
  if (score >= 80) return 'hsl(140 80% 60%)';
  if (score >= 50) return 'hsl(48 100% 50%)';
  return 'hsl(0 100% 50%)';
};

export function PerformanceSummary({ score }: PerformanceSummaryProps) {
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    const animation = requestAnimationFrame(() => {
        setDisplayScore(score);
    });
    return () => cancelAnimationFrame(animation);
  }, [score]);


  const colorClass = getScoreColor(displayScore);
  const ringColor = getRingColor(displayScore);
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (displayScore / 100) * circumference;

  return (
    <div className="w-full text-center relative flex flex-col items-center justify-center gap-2">
        <h3 className="text-lg font-semibold neon-text">Performance Summary</h3>
        <div className="relative w-40 h-40 group">
          <svg className="w-full h-full" viewBox="0 0 120 120">
             {/* Orbiting particles */}
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <circle id="particle-path" cx="60" cy="60" r={radius+4} fill="none" />
            </defs>
            <circle
              className="text-muted/30"
              strokeWidth="4"
              stroke="currentColor"
              fill="transparent"
              r={radius}
              cx="60"
              cy="60"
            />
            <circle
              strokeWidth="5"
              stroke={ringColor}
              fill="transparent"
              r={radius}
              cx="60"
              cy="60"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              transform="rotate(-90 60 60)"
              className="drop-shadow-[0_0_5px_var(--tw-shadow-color)] transition-all duration-1000 ease-out"
              style={{'--tw-shadow-color': ringColor} as React.CSSProperties}
            />
            <circle cx="0" cy="0" r="2" fill={ringColor} filter="url(#glow)">
              <animateMotion dur="5s" repeatCount="indefinite" rotate="auto">
                  <mpath href="#particle-path" />
              </animateMotion>
            </circle>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span 
              className={`text-4xl font-bold font-headline ${colorClass} transition-colors`}
              style={{textShadow: `0 0 10px ${ringColor}, 0 0 20px ${ringColor}`}}
            >
              {Math.round(displayScore)}%
            </span>
            <span className="text-sm font-light text-muted-foreground">Correct</span>
          </div>
        </div>
        <p className="text-muted-foreground text-xs font-mono">
          Performance estimate for this task.
        </p>
    </div>
  );
}
