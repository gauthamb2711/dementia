"use client"

import React, { useRef, useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Eraser } from 'lucide-react';

interface DrawingCanvasProps {
  width: number;
  height: number;
  onClear: () => void;
  canvasRef: React.RefObject<HTMLCanvasElement>;
}

const DrawingCanvas: React.FC<DrawingCanvasProps> = ({ width, height, onClear, canvasRef }) => {
  const [isDrawing, setIsDrawing] = useState(false);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;
    
    context.lineCap = 'round';
    context.strokeStyle = '#FFFFFF'; // White pen color for dark theme
    context.lineWidth = 4;
    contextRef.current = context;

    // Set a background color
    context.fillStyle = "hsl(var(--input))";
    context.fillRect(0, 0, canvas.width, canvas.height);

  }, [canvasRef, width, height]);
  
  const startDrawing = ({ nativeEvent }: React.MouseEvent<HTMLCanvasElement>) => {
    const { offsetX, offsetY } = nativeEvent;
    if (!contextRef.current) return;
    contextRef.current.beginPath();
    contextRef.current.moveTo(offsetX, offsetY);
    setIsDrawing(true);
  };

  const finishDrawing = () => {
    if (!contextRef.current) return;
    contextRef.current.closePath();
    setIsDrawing(false);
  };

  const draw = ({ nativeEvent }: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !contextRef.current) return;
    const { offsetX, offsetY } = nativeEvent;
    contextRef.current.lineTo(offsetX, offsetY);
    contextRef.current.stroke();
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const context = contextRef.current;
    if(canvas && context) {
      context.fillStyle = "hsl(var(--input))";
      context.fillRect(0, 0, canvas.width, canvas.height);
      onClear();
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        onMouseDown={startDrawing}
        onMouseUp={finishDrawing}
        onMouseMove={draw}
        onMouseLeave={finishDrawing}
        className="rounded-lg cursor-crosshair"
      />
      <Button onClick={handleClear} variant="outline" className="w-full">
        <Eraser className="mr-2 h-4 w-4" /> Clear Drawing
      </Button>
    </div>
  );
};

export default DrawingCanvas;
