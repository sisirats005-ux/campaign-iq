'use client'

import { ArrowDownRightIcon, ArrowUpRightIcon } from 'lucide-react'
import { Area, AreaChart, ResponsiveContainer } from 'recharts'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import { useKpis } from '@/lib/hooks'
import type { Kpi } from '@/lib/types'

function Sparkline({ data, up }: { data: number[]; up: boolean }) {
  const chartData = data.map((v, i) => ({ i, v }))
  const color = up ? 'var(--chart-3)' : 'var(--destructive)'
  return (
    <div className="h-10 w-20">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 2, bottom: 2, left: 0, right: 0 }}>
          <defs>
            <linearGradient id={`spark-${up ? 'up' : 'down'}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.35} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="v"
            stroke={color}
            strokeWidth={2}
            fill={`url(#spark-${up ? 'up' : 'down'})`}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

function KpiItem({ kpi }: { kpi: Kpi }) {
  const up = kpi.trend === 'up'
  return (
    <Card>
      <CardContent className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <span className="text-sm text-muted-foreground">{kpi.label}</span>
          <Sparkline data={kpi.spark} up={up} />
        </div>
        <div className="flex items-end justify-between gap-2">
          <span className="font-mono text-3xl font-semibold tracking-tight tabular-nums">
            {kpi.value}
          </span>
          <span
            className={cn(
              'mb-1 inline-flex items-center gap-0.5 text-sm font-medium',
              up ? 'text-success' : 'text-destructive',
            )}
          >
            {up ? (
              <ArrowUpRightIcon className="size-3.5" />
            ) : (
              <ArrowDownRightIcon className="size-3.5" />
            )}
            {Math.abs(kpi.rawChange)}%
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

export function KpiCards() {
  const { data, isLoading } = useKpis()

  if (isLoading || !data) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i}>
            <CardContent className="flex flex-col gap-4">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-8 w-28" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {data.map((kpi) => (
        <KpiItem key={kpi.id} kpi={kpi} />
      ))}
    </div>
  )
}
