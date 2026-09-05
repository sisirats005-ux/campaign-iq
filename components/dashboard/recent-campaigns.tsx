'use client'

import { SparklesIcon } from 'lucide-react'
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { useCampaigns } from '@/lib/hooks'
import {
  channelLabels,
  formatCurrency,
  formatPercent,
  goalLabels,
  statusLabels,
  statusVariant,
} from '@/lib/format'

export function RecentCampaigns() {
  const { data, isLoading } = useCampaigns()
  const rows = data?.slice(0, 6) ?? []

  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle>Recent Campaigns</CardTitle>
        <CardDescription>Performance across active and recent sends</CardDescription>
        <CardAction>
          <Button variant="outline" size="sm" render={<Link href="/dashboard/campaigns" />}>
            View all
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex flex-col gap-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-10 w-full" />
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Campaign</TableHead>
                  <TableHead>Channel</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Open</TableHead>
                  <TableHead className="text-right">Conv.</TableHead>
                  <TableHead className="text-right">Revenue</TableHead>
                  <TableHead className="text-right">ROI</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell>
                      <Link
                        href={`/dashboard/campaigns`}
                        className="flex flex-col gap-0.5 hover:underline"
                      >
                        <span className="flex items-center gap-1.5 font-medium">
                          {c.name}
                          {c.aiGenerated ? (
                            <SparklesIcon className="size-3 text-primary" />
                          ) : null}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {goalLabels[c.goal]} · {c.segmentName}
                        </span>
                      </Link>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {channelLabels[c.channel]}
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusVariant[c.status]}>{statusLabels[c.status]}</Badge>
                    </TableCell>
                    <TableCell className="text-right font-mono tabular-nums">
                      {c.sent ? formatPercent(c.openRate) : '—'}
                    </TableCell>
                    <TableCell className="text-right font-mono tabular-nums">
                      {c.sent ? formatPercent(c.conversionRate) : '—'}
                    </TableCell>
                    <TableCell className="text-right font-mono tabular-nums">
                      {c.revenue ? formatCurrency(c.revenue) : '—'}
                    </TableCell>
                    <TableCell className="text-right font-mono tabular-nums">
                      {c.roi ? `${c.roi.toFixed(1)}x` : '—'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
