import type {
  CampaignChannel,
  CampaignGoal,
  CampaignStatus,
  CustomerStatus,
} from './types'

export function formatCurrency(value: number): string {
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(value >= 100000 ? 0 : 1)}K`
  }
  return `$${value.toLocaleString()}`
}

export function formatFullCurrency(value: number): string {
  return `$${value.toLocaleString('en-US')}`
}

export function formatPercent(value: number, digits = 1): string {
  return `${(value * 100).toFixed(digits)}%`
}

export function formatCompact(value: number): string {
  return new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(
    value,
  )
}

export const statusLabels: Record<CampaignStatus, string> = {
  draft: 'Draft',
  pending_approval: 'Pending Approval',
  scheduled: 'Scheduled',
  active: 'Active',
  paused: 'Paused',
  completed: 'Completed',
}

// Maps campaign status to a Badge variant token.
export const statusVariant: Record<
  CampaignStatus,
  'default' | 'secondary' | 'outline' | 'success' | 'warning' | 'destructive'
> = {
  draft: 'outline',
  pending_approval: 'warning',
  scheduled: 'secondary',
  active: 'success',
  paused: 'outline',
  completed: 'secondary',
}

export const goalLabels: Record<CampaignGoal, string> = {
  acquisition: 'Acquisition',
  retention: 'Retention',
  win_back: 'Win-back',
  upsell: 'Upsell',
  reengagement: 'Re-engagement',
  announcement: 'Announcement',
}

export const channelLabels: Record<CampaignChannel, string> = {
  email: 'Email',
  sms: 'SMS',
  push: 'Push',
  in_app: 'In-app',
}

export const customerStatusLabels: Record<CustomerStatus, string> = {
  active: 'Active',
  at_risk: 'At risk',
  churned: 'Churned',
  new: 'New',
}

export const customerStatusVariant: Record<
  CustomerStatus,
  'default' | 'secondary' | 'outline' | 'success' | 'warning' | 'destructive'
> = {
  active: 'success',
  at_risk: 'warning',
  churned: 'destructive',
  new: 'secondary',
}
