'use client'

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import { PageHeader } from '@/components/dashboard/page-header'
import { RevenueAreaChart } from '@/components/analytics/revenue-area-chart'
import { InsightsPanel } from '@/components/dashboard/insights-panel'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import { Skeleton } from '@/components/ui/skeleton'
import { useChannelPerformance, useTimeseries } from '@/lib/hooks'

const channelConfig = {
  sent: { label: 'Sent', color: 'var(--chart-2)' },
  engaged: { label: 'Engaged', color: 'var(--chart-1)' },
} satisfies ChartConfig

export default function AnalyticsPage() {
  const { data: timeseries, isLoading: tsLoading } = useTimeseries()
  const { data: channels, isLoading: chLoading } = useChannelPerformance()

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Analytics"
        description="Revenue, engagement, and channel performance across all campaigns."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenue trend</CardTitle>
            <CardDescription>Monthly attributed revenue across all channels.</CardDescription>
          </CardHeader>
          <CardContent>
            {tsLoading || !timeseries ? (
              <Skeleton className="h-72 w-full" />
            ) : (
              <RevenueAreaChart data={timeseries} />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Channel reach vs. engagement</CardTitle>
            <CardDescription>How each channel converts delivery into attention.</CardDescription>
          </CardHeader>
          <CardContent>
            {chLoading || !channels ? (
              <Skeleton className="h-72 w-full" />
            ) : (
              <ChartContainer config={channelConfig} className="h-72 w-full">
                <BarChart data={channels} margin={{ left: 4, right: 4, top: 8 }}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis dataKey="channel" tickLine={false} axisLine={false} tickMargin={8} />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    width={40}
                    tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Bar dataKey="sent" fill="var(--color-sent)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="engaged" fill="var(--color-engaged)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ChartContainer>
            )}
          </CardContent>
        </Card>
      </div>

      <InsightsPanel />
    </div>
  )
}
