import { approvals as approvalsData, campaigns as campaignsData } from '@/lib/mock-data'
import type { Approval, ApprovalDecision } from '@/lib/types'
import { delay } from './client'

export function getApprovals(): Promise<Approval[]> {
  return delay(approvalsData.map((a) => ({ ...a })))
}

/** Mock-data version of `POST /approvals/:id/decision`. Records the decision
 * and updates the linked campaign if it is still awaiting approval. */
export function decideApproval(id: string, decision: ApprovalDecision): Promise<Approval> {
  const approval = approvalsData.find((a) => a.id === id)
  if (!approval) {
    return Promise.reject(new Error(`Approval ${id} not found`))
  }
  approval.status = decision
  const campaign = campaignsData.find((c) => c.id === approval.campaignId)
  if (campaign?.status === 'pending_approval') {
    campaign.status = decision === 'approved' ? 'scheduled' : 'draft'
  }
  return delay(approval, 400)
}
