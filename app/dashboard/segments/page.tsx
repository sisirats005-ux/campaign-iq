'use client'

import Link from 'next/link'
import { ArrowUpRight, Sparkles, TrendingDown, TrendingUp, Users } from 'lucide-react'
import { PageHeader } from '@/components/dashboard/page-header'
import { CreateSegmentDialog } from '@/components/segments/create-segment-dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { useSegments } from '@/lib/hooks'
import { formatCurrency, formatPercent } from '@/lib/format'
import { cn } from '@/lib/utils'

export default function SegmentsPage() {
  const { data, isLoading } = useSegments()

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Segments"
        description="Behavioral audiences, including ones the AI surfaces automatically."
      >
        <CreateSegmentDialog />
      </PageHeader>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-56 w-full" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {data?.map((s) => {
            const growthUp = s.growth >= 0
            return (
              <Card key={s.id} className="flex flex-col">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="size-2.5 rounded-full"
                        style={{ backgroundColor: `var(--${s.color})` }}
                        aria-hidden
                      />
                      <CardTitle className="text-base">{s.name}</CardTitle>
                    </div>
                    {s.aiSuggested && (
                      <Badge variant="secondary">
                        <Sparkles data-icon="inline-start" />
                        AI
                      </Badge>
                    )}
                  </div>
                  <CardDescription>{s.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col gap-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="flex flex-col">
                      <span className="flex items-center gap-1 text-lg font-semibold tabular-nums">
                        <Users className="size-3.5 text-muted-foreground" />
                        {(s.customerCount / 1000).toFixed(1)}K
                      </span>
                      <span className="text-xs text-muted-foreground">Customers</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-lg font-semibold tabular-nums">
                        {s.avgEngagement}%
                      </span>
                      <span className="text-xs text-muted-foreground">Engagement</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-lg font-semibold tabular-nums">
                        {formatCurrency(s.avgLtv)}
                      </span>
                      <span className="text-xs text-muted-foreground">Avg LTV</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {s.criteria.map((c) => (
                      <Badge key={c} variant="outline" className="font-normal">
                        {c}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="justify-between border-t">
                  <span
                    className={cn(
                      'flex items-center gap-1 text-sm font-medium',
                      growthUp ? 'text-emerald-600 dark:text-emerald-500' : 'text-destructive',
                    )}
                  >
                    {growthUp ? (
                      <TrendingUp className="size-4" />
                    ) : (
                      <TrendingDown className="size-4" />
                    )}
                    {growthUp ? '+' : ''}
                    {formatPercent(s.growth, 0)}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    render={<Link href="/dashboard/campaigns/new" />}
                  >
                    Target
                    <ArrowUpRight data-icon="inline-end" />
                  </Button>
                </CardFooter>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
