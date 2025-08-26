'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

const chartData = [
  { day: 'Monday', info: 50, warning: 10, error: 5 },
  { day: 'Tuesday', info: 65, warning: 15, error: 2 },
  { day: 'Wednesday', info: 45, warning: 5, error: 8 },
  { day: 'Thursday', info: 80, warning: 20, error: 3 },
  { day: 'Friday', info: 75, warning: 25, error: 12 },
  { day: 'Saturday', info: 30, warning: 8, error: 1 },
  { day: 'Sunday', info: 25, warning: 5, error: 0 },
];

const chartConfig = {
  info: {
    label: 'Info',
    color: 'hsl(var(--chart-1))',
  },
  warning: {
    label: 'Warning',
    color: 'hsl(var(--chart-3))',
  },
  error: {
    label: 'Error',
    color: 'hsl(var(--destructive))',
  },
} satisfies ChartConfig;

export default function ActivityChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[250px] w-full">
      <BarChart
        accessibilityLayer
        data={chartData}
        margin={{
          top: 20,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="day"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
        />
        <YAxis />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="info" stackId="a" fill="var(--color-info)" radius={[0, 0, 4, 4]} />
        <Bar dataKey="warning" stackId="a" fill="var(--color-warning)" radius={[0, 0, 4, 4]} />
        <Bar dataKey="error" stackId="a" fill="var(--color-error)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ChartContainer>
  );
}
