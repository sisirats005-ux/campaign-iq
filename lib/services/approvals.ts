import { approvals as approvalsData } from '@/lib/mock-data'
import type { Approval, ApprovalDecision } from '@/lib/types'
import { delay } from './client'

export function getApprovals(): Promise<Approval[]> {
  return delay(approvalsData)
}

/** Mock-data version of `POST /approvals/:id/decision`. Records the
 * reviewer's decision on the approval record itself.
 *
 * Note: `Approval` doesn't currently carry a `campaignId`, only a display
 * `campaignName` — so this can't reliably flip the matching Campaign's
 * status too (see approveCampaign/rejectCampaign in the campaigns service
 * for that). Worth adding `campaignId` to the `Approval` type once the real
 * API exists, so a decision here can update one specific campaign. */
export function decideApproval(id: string, decision: ApprovalDecision): Promise<Approval> {
  const approval = approvalsData.find((a) => a.id === id)
  if (!approval) {
    return Promise.reject(new Error(`Approval ${id} not found`))
  }
  approval.status = decision
  return delay(approval, 400)
}
