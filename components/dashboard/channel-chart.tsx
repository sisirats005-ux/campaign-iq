'use client'

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import {
  Card,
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
import { useChannelPerformance } from '@/lib/hooks'

const chartConfig = {
  sent: { label: 'Sent', color: 'var(--chart-2)' },
  engaged: { label: 'Engaged', color: 'var(--chart-1)' },
} satisfies ChartConfig

export function ChannelChart() {
  const { data, isLoading } = useChannelPerformance()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Channel Reach</CardTitle>
        <CardDescription>Messages sent vs. engaged by channel</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading || !data ? (
          <Skeleton className="h-[240px] w-full" />
        ) : (
          <ChartContainer config={chartConfig} className="h-[240px] w-full">
            <BarChart data={data} margin={{ left: 4, right: 4, top: 8 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey="channel" tickLine={false} axisLine={false} tickMargin={10} />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={38}
                tickFormatter={(v) => `${Math.round(v / 1000)}k`}
              />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <Bar dataKey="sent" fill="var(--color-sent)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="engaged" fill="var(--color-engaged)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  )
}
