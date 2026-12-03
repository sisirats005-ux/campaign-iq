'use client'

import {
  ArrowRightIcon,
  LightbulbIcon,
  SparklesIcon,
  TrendingUpIcon,
  TriangleAlertIcon,
} from 'lucide-react'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { useAiInsights } from '@/lib/hooks'
import type { AiInsight } from '@/lib/types'

const categoryMeta = {
  opportunity: { icon: LightbulbIcon, tint: 'text-chart-3', badge: 'success' as const },
  risk: { icon: TriangleAlertIcon, tint: 'text-warning', badge: 'warning' as const },
  trend: { icon: TrendingUpIcon, tint: 'text-chart-2', badge: 'secondary' as const },
}

const insightLinks = {
  opportunity: '/dashboard/segments',
  risk: '/dashboard/campaigns/new',
  trend: '/dashboard/automation',
} as const

function InsightRow({ insight }: { insight: AiInsight }) {
  const meta = categoryMeta[insight.category]
  const Icon = meta.icon
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-border bg-muted/30 p-3">
      <div className="flex items-start gap-2.5">
        <span className={`mt-0.5 ${meta.tint}`}>
          <Icon className="size-4" />
        </span>
        <div className="flex flex-1 flex-col gap-1">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium leading-snug text-pretty">{insight.title}</p>
            <Badge variant={meta.badge} className="shrink-0 capitalize">
              {insight.impact}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground text-pretty">{insight.body}</p>
        </div>
      </div>
      <Button
        variant="ghost"
        size="sm"
        className="self-start text-primary"
        nativeButton={false}
        render={<Link href={insightLinks[insight.category]} />}
      >
        {insight.action}
        <ArrowRightIcon data-icon="inline-end" />
      </Button>
    </div>
  )
}

export function InsightsPanel() {
  const { data, isLoading } = useAiInsights()

  return (
    <Card className="col-span-full lg:col-span-1">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <SparklesIcon className="size-4 text-primary" />
          AI Insights
        </CardTitle>
        <CardDescription>Generated from your live data</CardDescription>
        <CardAction>
          <Button variant="ghost" size="sm" render={<Link href="/dashboard/ai-copilot" />}>
            Ask Copilot
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {isLoading || !data
          ? Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-28 w-full rounded-lg" />
            ))
          : data.map((insight) => <InsightRow key={insight.id} insight={insight} />)}
      </CardContent>
    </Card>
  )
}
