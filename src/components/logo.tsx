import React from 'react';

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      className={className}
    >
      <g fill="currentColor">
        <path d="M128 32a96 96 0 0 0-96 96H0l48 48 48-48h-32a80 80 0 1 1-80 80v32a112 112 0 1 0-16.1-59.5L50.4 213A128 128 0 1 0 128 0a127.3 127.3 0 0 0-45.3 8.3L96 32.4A96.3 96.3 0 0 1 128 32Z" />
        <path d="M176 104a8 8 0 0 1-8 8h-32v32a8 8 0 0 1-16 0v-32h-32a8 8 0 0 1 0-16h32V80a8 8 0 0 1 16 0v24h32a8 8 0 0 1 8 8Z" />
      </g>
    </svg>
  );
}
