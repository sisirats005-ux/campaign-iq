import { SparklesIcon } from 'lucide-react'
import Link from 'next/link'
import { ChannelChart } from '@/components/dashboard/channel-chart'
import { InsightsPanel } from '@/components/dashboard/insights-panel'
import { KpiCards } from '@/components/dashboard/kpi-cards'
import { PageHeader } from '@/components/dashboard/page-header'
import { PerformanceChart } from '@/components/dashboard/performance-chart'
import { RecentCampaigns } from '@/components/dashboard/recent-campaigns'
import { Button } from '@/components/ui/button'

export default function OverviewPage() {
  return (
    <>
      <PageHeader
        title="Good afternoon, Ava"
        description="Here's how your customer engagement is performing today."
      >
        <Button variant="outline" render={<Link href="/dashboard/ai-copilot" />}>
          <SparklesIcon data-icon="inline-start" />
          Ask Copilot
        </Button>
      </PageHeader>

      <KpiCards />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <PerformanceChart />
        <InsightsPanel />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <ChannelChart />
        </div>
        <div className="lg:col-span-2">
          <RecentCampaigns />
        </div>
      </div>
    </>
  )
}
