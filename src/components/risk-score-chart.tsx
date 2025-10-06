"use client"

import * as React from "react"
import { Label, Pie, PieChart, Cell } from "recharts"

import {
  ChartContainer,
} from "@/components/ui/chart"

interface RiskScoreChartProps {
    score: number;
}

export function RiskScoreChart({ score }: RiskScoreChartProps) {
  const chartData = [{ name: 'score', value: score, fill: 'hsl(var(--chart-1))' }, { name: 'remaining', value: 100-score, fill: 'hsl(var(--muted))' }]

  const getRiskColor = (riskScore: number): string => {
    if (riskScore <= 40) return 'hsl(120, 60%, 50%)'; // Green
    if (riskScore <= 70) return 'hsl(48, 100%, 50%)'; // Yellow
    return 'hsl(0, 70%, 50%)'; // Red
  };

  const color = getRiskColor(score);

  return (
     <ChartContainer
        config={{
          score: {
            label: "Score",
          },
        }}
        className="mx-auto aspect-square max-h-[250px]"
      >
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            innerRadius={80}
            outerRadius={100}
            startAngle={90}
            endAngle={450}
            cy="50%"
          >
            <Cell fill={color} />
            <Cell fill="hsl(var(--muted))" opacity={0.5}/>
             <Label
                content={({ viewBox }) => {
                if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                    <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="fill-foreground text-5xl font-bold"
                    >
                        {score.toFixed(0)}
                    </text>
                    )
                }
                }}
            />
          </Pie>
        </PieChart>
      </ChartContainer>
  )
}
