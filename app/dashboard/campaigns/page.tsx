'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Plus, Search } from 'lucide-react'
import { PageHeader } from '@/components/dashboard/page-header'
import { CampaignsTable } from '@/components/campaigns/campaigns-table'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useCampaigns } from '@/lib/hooks'
import { channelLabels } from '@/lib/format'
import type { CampaignChannel, CampaignStatus } from '@/lib/types'

const statusTabs: { value: CampaignStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'scheduled', label: 'Scheduled' },
  { value: 'pending_approval', label: 'Pending' },
  { value: 'completed', label: 'Completed' },
  { value: 'draft', label: 'Drafts' },
]

export default function CampaignsPage() {
  const { data, isLoading } = useCampaigns()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<CampaignStatus | 'all'>('all')
  const [channel, setChannel] = useState<CampaignChannel | 'all'>('all')

  const filtered = useMemo(() => {
    if (!data) return []
    return data.filter((c) => {
      const matchesQuery =
        query === '' ||
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.segmentName.toLowerCase().includes(query.toLowerCase())
      const matchesStatus = status === 'all' || c.status === status
      const matchesChannel = channel === 'all' || c.channel === channel
      return matchesQuery && matchesStatus && matchesChannel
    })
  }, [data, query, status, channel])

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Campaigns"
        description="Create, monitor, and optimize AI-assisted engagement campaigns."
      >
        <Button render={<Link href="/dashboard/campaigns/new" />}>
          <Plus data-icon="inline-start" />
          New campaign
        </Button>
      </PageHeader>

      <div className="flex flex-col gap-4">
        <Tabs value={status} onValueChange={(v) => setStatus(v as CampaignStatus | 'all')}>
          <TabsList>
            {statusTabs.map((t) => (
              <TabsTrigger key={t.value} value={t.value}>
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search campaigns or segments..."
              className="pl-9"
            />
          </div>
          <Select value={channel} onValueChange={(v) => setChannel(v as CampaignChannel | 'all')}>
            <SelectTrigger className="sm:w-44">
              <SelectValue placeholder="Channel" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All channels</SelectItem>
              {(Object.keys(channelLabels) as CampaignChannel[]).map((ch) => (
                <SelectItem key={ch} value={ch}>
                  {channelLabels[ch]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {isLoading ? (
          <div className="flex flex-col gap-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-14 w-full" />
            ))}
          </div>
        ) : (
          <CampaignsTable campaigns={filtered} />
        )}
      </div>
    </div>
  )
}
