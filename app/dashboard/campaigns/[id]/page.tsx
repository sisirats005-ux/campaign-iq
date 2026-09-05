'use client'

import { use, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Loader2, Sparkles } from 'lucide-react'
import useSWR, { mutate } from 'swr'
import { toast } from 'sonner'
import { PageHeader } from '@/components/dashboard/page-header'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { createCampaign, getCampaign } from '@/lib/services'
import {
  channelLabels,
  formatFullCurrency,
  formatPercent,
  goalLabels,
  statusLabels,
  statusVariant,
} from '@/lib/format'

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs uppercase tracking-wide text-muted-foreground">{label}</span>
      <span className="text-2xl font-semibold tabular-nums">{value}</span>
    </div>
  )
}

export default function CampaignDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const { data: campaign, isLoading } = useSWR(['campaign', id], () => getCampaign(id))
  const [duplicating, setDuplicating] = useState(false)

  async function duplicate() {
    if (!campaign) return
    setDuplicating(true)
    try {
      const copy = await createCampaign({
        name: `${campaign.name} (Copy)`,
        goal: campaign.goal,
        channel: campaign.channel,
        segmentId: campaign.segmentId,
        aiGenerated: campaign.aiGenerated,
      })
      await mutate('campaigns')
      toast.success('Campaign duplicated', {
        description: `“${copy.name}” is pending approval.`,
      })
      router.push(`/dashboard/campaigns/${copy.id}`)
    } catch {
      toast.error('Could not duplicate this campaign')
    } finally {
      setDuplicating(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex flex-col gap-6">
        <Skeleton className="h-9 w-40" />
        <Skeleton className="h-64 w-full" />
      </div>
    )
  }

  if (!campaign) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
        <p className="text-lg font-medium">Campaign not found</p>
        <Button variant="outline" render={<Link href="/dashboard/campaigns" />}>
          <ArrowLeft data-icon="inline-start" />
          Back to campaigns
        </Button>
      </div>
    )
  }

  const hasResults = campaign.sent > 0

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <Link
          href="/dashboard/campaigns"
          className="flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Campaigns
        </Link>
      </div>

      <PageHeader title={campaign.name}>
        <Button variant="outline" onClick={duplicate} disabled={duplicating}>
          {duplicating ? <Loader2 data-icon="inline-start" className="animate-spin" /> : null}
          Duplicate
        </Button>
        <Button disabled title="Editing existing campaigns isn't built yet">
          Edit campaign
        </Button>
      </PageHeader>

      <div className="flex flex-wrap items-center gap-2">
        <Badge variant={statusVariant[campaign.status]}>{statusLabels[campaign.status]}</Badge>
        <Badge variant="outline">{goalLabels[campaign.goal]}</Badge>
        <Badge variant="outline">{channelLabels[campaign.channel]}</Badge>
        {campaign.aiGenerated && (
          <Badge variant="secondary">
            <Sparkles data-icon="inline-start" />
            AI generated
          </Badge>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Performance</CardTitle>
            <CardDescription>
              {hasResults
                ? `Results from ${campaign.sent.toLocaleString()} sends.`
                : 'This campaign has not started sending yet.'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {hasResults ? (
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
                <Metric label="Open rate" value={formatPercent(campaign.openRate)} />
                <Metric label="Click rate" value={formatPercent(campaign.clickRate)} />
                <Metric label="Conversion" value={formatPercent(campaign.conversionRate)} />
                <Metric label="ROI" value={`${campaign.roi.toFixed(1)}x`} />
                <Metric label="Sent" value={campaign.sent.toLocaleString()} />
                <Metric label="Revenue" value={formatFullCurrency(campaign.revenue)} />
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Metrics will appear here once the campaign begins delivering.
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Details</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Segment</span>
              <span className="font-medium">{campaign.segmentName}</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Audience</span>
              <span className="font-medium tabular-nums">
                {campaign.audienceSize.toLocaleString()}
              </span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Owner</span>
              <span className="font-medium">{campaign.owner}</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Created</span>
              <span className="font-medium">
                {new Date(campaign.createdAt).toLocaleDateString()}
              </span>
            </div>
            {campaign.scheduledAt && (
              <>
                <Separator />
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Scheduled</span>
                  <span className="font-medium">
                    {new Date(campaign.scheduledAt).toLocaleDateString()}
                  </span>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
