'use client'

import { useState } from 'react'
import {
  Check,
  MessageSquare,
  Sparkles,
  X,
} from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/dashboard/page-header'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { useApprovals } from '@/lib/hooks'
import { decideApproval } from '@/lib/services'
import { channelLabels, formatFullCurrency, goalLabels } from '@/lib/format'
import type { Approval, ApprovalDecision } from '@/lib/types'

const decisionCopy: Record<ApprovalDecision, string> = {
  approved: 'Approved and scheduled',
  rejected: 'Rejected',
  changes_requested: 'Changes requested',
}

export default function ApprovalsPage() {
  const { data, isLoading, mutate } = useApprovals()
  const [decisions, setDecisions] = useState<Record<string, ApprovalDecision>>({})
  const [pendingId, setPendingId] = useState<string | null>(null)

  async function decide(approval: Approval, decision: ApprovalDecision) {
    setPendingId(approval.id)
    try {
      await decideApproval(approval.id, decision)
      setDecisions((d) => ({ ...d, [approval.id]: decision }))
      void mutate()
      toast.success(decisionCopy[decision], { description: `“${approval.campaignName}”` })
    } catch {
      toast.error('Could not record that decision', { description: 'Please try again.' })
    } finally {
      setPendingId(null)
    }
  }

  // Decisions are stored on the record, so they survive leaving the page.
  const isPending = (a: Approval) => a.status === 'pending' && !decisions[a.id]
  const pending = data?.filter(isPending) ?? []
  const resolved = data?.filter((a) => !isPending(a)) ?? []

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Approvals"
        description="Human-in-the-loop review for AI-generated campaigns before they ship."
      />

      {isLoading ? (
        <div className="flex flex-col gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-72 w-full" />
          ))}
        </div>
      ) : pending.length === 0 ? (
        <Empty className="rounded-lg border border-dashed py-16">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Check />
            </EmptyMedia>
            <EmptyTitle>You&apos;re all caught up</EmptyTitle>
            <EmptyDescription>
              There are no campaigns waiting for review right now.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <div className="flex flex-col gap-4">
          {pending.map((a) => (
            <ApprovalCard
              key={a.id}
              approval={a}
              onDecide={decide}
              deciding={pendingId === a.id}
            />
          ))}
        </div>
      )}

      {resolved.length > 0 && (
        <div className="flex flex-col gap-3">
          <Separator />
          <p className="text-sm font-medium text-muted-foreground">Recently reviewed</p>
          <div className="flex flex-col gap-2">
            {resolved.map((a) => (
              <div
                key={a.id}
                className="flex items-center justify-between rounded-lg border px-4 py-3"
              >
                <span className="font-medium">{a.campaignName}</span>
                <Badge
                  variant={
                    (decisions[a.id] ?? (a.status as ApprovalDecision)) === 'approved'
                      ? 'success'
                      : (decisions[a.id] ?? (a.status as ApprovalDecision)) === 'rejected'
                        ? 'destructive'
                        : 'warning'
                  }
                >
                  {decisionCopy[decisions[a.id] ?? (a.status as ApprovalDecision)]}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function ApprovalCard({
  approval,
  onDecide,
  deciding,
}: {
  approval: Approval
  onDecide: (approval: Approval, decision: ApprovalDecision) => void
  deciding: boolean
}) {
  const confidence = Math.round(approval.aiConfidence * 100)
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-col gap-1.5">
            <CardTitle>{approval.campaignName}</CardTitle>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline">{goalLabels[approval.goal]}</Badge>
              <Badge variant="outline">{channelLabels[approval.channel]}</Badge>
              <span className="text-sm text-muted-foreground">
                {approval.segmentName} &middot; {approval.audienceSize.toLocaleString()} recipients
              </span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="text-xs text-muted-foreground">AI confidence</span>
            <div className="flex items-center gap-2">
              <Progress value={confidence} className="h-1.5 w-24" />
              <span className="text-sm font-medium tabular-nums">{confidence}%</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-3 rounded-lg border bg-muted/40 p-4">
            <span className="text-xs uppercase tracking-wide text-muted-foreground">
              Content preview
            </span>
            <p className="text-sm font-medium">{approval.subjectLine}</p>
            <p className="text-sm text-muted-foreground">{approval.previewContent}</p>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-start gap-2 rounded-lg border p-3">
              <Sparkles className="mt-0.5 size-4 shrink-0 text-primary" />
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-medium">Why the AI recommends this</span>
                <span className="text-sm text-muted-foreground">{approval.aiRationale}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-0.5 rounded-lg border p-3">
                <span className="text-xs text-muted-foreground">Projected revenue</span>
                <span className="text-lg font-semibold">
                  {formatFullCurrency(approval.projectedRevenue)}
                </span>
              </div>
              <div className="flex flex-col gap-0.5 rounded-lg border p-3">
                <span className="text-xs text-muted-foreground">Projected ROI</span>
                <span className="text-lg font-semibold">{approval.projectedRoi.toFixed(1)}x</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-muted-foreground">
            Submitted by {approval.submittedBy} &middot; {approval.submittedAt}
          </span>
          <div className="flex gap-2">
            <Button
              variant="outline"
              disabled={deciding}
              onClick={() => onDecide(approval, 'changes_requested')}
            >
              <MessageSquare data-icon="inline-start" />
              Request changes
            </Button>
            <Button variant="outline" disabled={deciding} onClick={() => onDecide(approval, 'rejected')}>
              <X data-icon="inline-start" />
              Reject
            </Button>
            <Button disabled={deciding} onClick={() => onDecide(approval, 'approved')}>
              <Check data-icon="inline-start" />
              Approve
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
