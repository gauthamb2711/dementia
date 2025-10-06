import React from 'react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      xmlns="http://www.w3.org/2000/svg" 
      className={cn("w-8 h-8", className)}
    >
      <defs>
        <linearGradient id="brain-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: 'hsl(var(--cyan))' }} />
          <stop offset="100%" style={{ stopColor: 'hsl(var(--purple))' }} />
        </linearGradient>
        <filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter="url(#neon-glow)">
        <path 
          d="M50,5 C25,5 10,25 10,50 C10,75 25,95 50,95 C75,95 90,75 90,50 C90,25 75,5 50,5 Z M50,10 C72,10 85,28 85,50 C85,72 72,90 50,90 C28,90 15,72 15,50 C15,28 28,10 50,10 Z"
          fill="none" 
          stroke="url(#brain-gradient)" 
          strokeWidth="4"
        >
          <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="20s" repeatCount="indefinite" />
        </path>
        <path 
          d="M50,20 C40,20 35,30 35,40 L35,60 C35,70 40,80 50,80 M50,20 C60,20 65,30 65,40 L65,60 C65,70 60,80 50,80 M35,50 L65,50"
          fill="none" 
          stroke="hsl(var(--primary))" 
          strokeWidth="3"
          strokeLinecap="round"
        >
          <animate attributeName="stroke-dasharray" from="0, 100" to="100, 0" dur="2s" repeatCount="indefinite" />
        </path>
         <circle cx="50" cy="50" r="3" fill="hsl(var(--primary))">
          <animate attributeName="r" values="3;5;3" dur="1.5s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;0.5;1" dur="1.5s" repeatCount="indefinite" />
        </circle>
      </g>
    </svg>
  );
}
