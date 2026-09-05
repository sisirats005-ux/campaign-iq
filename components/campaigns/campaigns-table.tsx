'use client'

import Link from 'next/link'
import { Sparkles } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  channelLabels,
  formatCurrency,
  formatPercent,
  goalLabels,
  statusLabels,
  statusVariant,
} from '@/lib/format'
import type { Campaign } from '@/lib/types'

export function CampaignsTable({ campaigns }: { campaigns: Campaign[] }) {
  if (campaigns.length === 0) {
    return (
      <div className="flex min-h-48 flex-col items-center justify-center gap-2 rounded-lg border border-dashed p-8 text-center">
        <p className="font-medium">No campaigns match your filters</p>
        <p className="text-sm text-muted-foreground">
          Try adjusting the search term, status, or channel filter.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/40">
            <TableHead>Campaign</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Channel</TableHead>
            <TableHead className="text-right">Audience</TableHead>
            <TableHead className="text-right">Open</TableHead>
            <TableHead className="text-right">Conv.</TableHead>
            <TableHead className="text-right">Revenue</TableHead>
            <TableHead className="text-right">ROI</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {campaigns.map((c) => (
            <TableRow key={c.id} className="group">
              <TableCell>
                <Link
                  href={`/dashboard/campaigns/${c.id}`}
                  className="flex flex-col gap-1 outline-none"
                >
                  <span className="flex items-center gap-1.5 font-medium group-hover:underline">
                    {c.name}
                    {c.aiGenerated && (
                      <Sparkles className="size-3.5 text-primary" aria-label="AI generated" />
                    )}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {goalLabels[c.goal]} &middot; {c.segmentName}
                  </span>
                </Link>
              </TableCell>
              <TableCell>
                <Badge variant={statusVariant[c.status]}>{statusLabels[c.status]}</Badge>
              </TableCell>
              <TableCell className="text-muted-foreground">{channelLabels[c.channel]}</TableCell>
              <TableCell className="text-right tabular-nums">
                {c.audienceSize.toLocaleString()}
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {c.sent > 0 ? formatPercent(c.openRate) : '—'}
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {c.sent > 0 ? formatPercent(c.conversionRate) : '—'}
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {c.revenue > 0 ? formatCurrency(c.revenue) : '—'}
              </TableCell>
              <TableCell className="text-right tabular-nums font-medium">
                {c.roi > 0 ? `${c.roi.toFixed(1)}x` : '—'}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
