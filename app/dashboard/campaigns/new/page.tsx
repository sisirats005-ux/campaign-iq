'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { CreateWizard } from '@/components/campaigns/create-wizard'
import { PageHeader } from '@/components/dashboard/page-header'

export default function NewCampaignPage() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <Link
        href="/dashboard/campaigns"
        className="flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Campaigns
      </Link>
      <PageHeader
        title="Create campaign"
        description="A guided, AI-assisted flow from goal to approval-ready campaign."
      />
      <CreateWizard />
    </div>
  )
}
