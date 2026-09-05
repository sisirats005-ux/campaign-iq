'use client'

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { useTimeseries } from '@/lib/hooks'

const chartConfig = {
  revenue: { label: 'Revenue ($K)', color: 'var(--chart-1)' },
  engagement: { label: 'Engagement (%)', color: 'var(--chart-2)' },
} satisfies ChartConfig

export function PerformanceChart() {
  const { data, isLoading } = useTimeseries()

  return (
    <Card className="col-span-full lg:col-span-2">
      <CardHeader>
        <CardTitle>Engagement & Revenue</CardTitle>
        <CardDescription>Last 6 months across all channels</CardDescription>
        <CardAction>
          <Badge variant="success">+18.2% MoM</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        {isLoading || !data ? (
          <Skeleton className="h-[280px] w-full" />
        ) : (
          <ChartContainer config={chartConfig} className="h-[280px] w-full">
            <AreaChart data={data} margin={{ left: 4, right: 4, top: 8 }}>
              <defs>
                <linearGradient id="fillRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-revenue)" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="var(--color-revenue)" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="fillEngagement" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-engagement)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--color-engagement)" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={10} />
              <YAxis tickLine={false} axisLine={false} width={32} />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <Area
                dataKey="revenue"
                type="monotone"
                stroke="var(--color-revenue)"
                strokeWidth={2}
                fill="url(#fillRevenue)"
              />
              <Area
                dataKey="engagement"
                type="monotone"
                stroke="var(--color-engagement)"
                strokeWidth={2}
                fill="url(#fillEngagement)"
              />
            </AreaChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  )
}
