import { campaigns as campaignsData, segments as segmentsData } from '@/lib/mock-data'
import type { Campaign, CampaignChannel, CampaignGoal, CampaignStatus } from '@/lib/types'
import { delay } from './client'

export function getCampaigns(): Promise<Campaign[]> {
  return delay(campaignsData)
}

export function getCampaign(id: string): Promise<Campaign | undefined> {
  return delay(campaignsData.find((c) => c.id === id))
}

export interface CreateCampaignInput {
  name: string
  goal: CampaignGoal
  channel: CampaignChannel
  segmentId: string
  aiGenerated?: boolean
  scheduledAt?: string | null
}

/** Creates a new campaign in a `pending_approval` state. Mock-data version of
 * `POST /campaigns` — pushes into the in-memory array so lists refresh via
 * SWR's `mutate('campaigns')` once wired to the real API. */
export function createCampaign(input: CreateCampaignInput): Promise<Campaign> {
  const segment = segmentsData.find((s) => s.id === input.segmentId)

  const campaign: Campaign = {
    id: `cmp_${Date.now()}`,
    name: input.name,
    goal: input.goal,
    channel: input.channel,
    status: 'pending_approval',
    segmentId: input.segmentId,
    segmentName: segment?.name ?? 'Unknown segment',
    audienceSize: segment?.customerCount ?? 0,
    aiGenerated: input.aiGenerated ?? false,
    createdAt: new Date().toISOString().slice(0, 10),
    scheduledAt: input.scheduledAt ?? null,
    owner: 'You',
    sent: 0,
    openRate: 0,
    clickRate: 0,
    conversionRate: 0,
    revenue: 0,
    roi: 0,
  }

  campaignsData.push(campaign)
  return delay(campaign, 700)
}

export type UpdateCampaignInput = Partial<
  Pick<Campaign, 'name' | 'goal' | 'channel' | 'scheduledAt' | 'owner' | 'status'>
>

/** Mock-data version of `PATCH /campaigns/:id`. */
export function updateCampaign(id: string, patch: UpdateCampaignInput): Promise<Campaign> {
  const campaign = campaignsData.find((c) => c.id === id)
  if (!campaign) {
    return Promise.reject(new Error(`Campaign ${id} not found`))
  }
  Object.assign(campaign, patch)
  return delay(campaign, 500)
}

function setCampaignStatus(id: string, status: CampaignStatus): Promise<Campaign> {
  return updateCampaign(id, { status })
}

/** Approves a campaign, moving it to `scheduled`. */
export function approveCampaign(id: string): Promise<Campaign> {
  return setCampaignStatus(id, 'scheduled')
}

/** Rejects a campaign, sending it back to `draft` for rework. */
export function rejectCampaign(id: string): Promise<Campaign> {
  return setCampaignStatus(id, 'draft')
}
