"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { ForecastDataPoint } from '@/lib/data';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { useMemo } from 'react';

type DemandForecastChartProps = {
  data: ForecastDataPoint[];
};

const chartConfig = {
  predictedDemand: {
    label: "Predicted Demand",
    color: "hsl(var(--chart-1))",
  },
};

export function DemandForecastChart({ data }: DemandForecastChartProps) {
  const formattedData = useMemo(() => {
    return data.map(item => ({
      ...item,
      month: new Date(item.date).toLocaleString('default', { month: 'short' })
    }));
  }, [data]);
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Demand Forecast</CardTitle>
        <CardDescription>
          Predicted demand over the next 12 months.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <LineChart
            data={formattedData}
            margin={{
              top: 5,
              right: 20,
              left: 0,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} />
            <Tooltip
              cursor={true}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Legend content={<ChartLegendContent />} />
            <Line
              type="monotone"
              dataKey="predictedDemand"
              stroke="hsl(var(--chart-1))"
              strokeWidth={2}
              dot={{
                r: 4,
                fill: "hsl(var(--chart-1))",
                stroke: 'var(--background)'
              }}
              activeDot={{
                r: 6,
                fill: "hsl(var(--chart-1))",
                stroke: 'var(--background)'
              }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
