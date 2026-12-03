// Shared domain types for CampaignIQ.
// These are intentionally decoupled from the UI so they can back a real
// Node.js/Express + Firebase API later without changing the frontend.

export type CampaignStatus =
  | 'draft'
  | 'pending_approval'
  | 'scheduled'
  | 'active'
  | 'paused'
  | 'completed'

export type CampaignChannel = 'email' | 'sms' | 'push' | 'in_app'

export type CampaignGoal =
  | 'acquisition'
  | 'retention'
  | 'win_back'
  | 'upsell'
  | 'reengagement'
  | 'announcement'

export interface Campaign {
  id: string
  name: string
  goal: CampaignGoal
  channel: CampaignChannel
  status: CampaignStatus
  segmentId: string
  segmentName: string
  audienceSize: number
  aiGenerated: boolean
  createdAt: string
  scheduledAt: string | null
  owner: string
  // performance
  sent: number
  openRate: number // 0-1
  clickRate: number // 0-1
  conversionRate: number // 0-1
  revenue: number
  roi: number // multiple, e.g. 4.2 = 420%
}

export type CustomerStatus = 'active' | 'at_risk' | 'churned' | 'new'

export interface EngagementEvent {
  id: string
  type: 'email_open' | 'click' | 'purchase' | 'signup' | 'unsubscribe' | 'visit'
  label: string
  date: string
  value?: number
}

export interface Customer {
  id: string
  name: string
  email: string
  company: string
  status: CustomerStatus
  segmentIds: string[]
  lifetimeValue: number
  engagementScore: number // 0-100
  lastActive: string
  joinedAt: string
  location: string
  events: EngagementEvent[]
}

export interface Segment {
  id: string
  name: string
  description: string
  customerCount: number
  avgEngagement: number // 0-100
  avgLtv: number
  growth: number // -1..1 relative change
  aiSuggested: boolean
  criteria: string[]
  color: string // chart token key: chart-1..5
}

export type ApprovalDecision = 'approved' | 'rejected' | 'changes_requested'

export interface Approval {
  id: string
  campaignId?: string
  campaignName: string
  goal: CampaignGoal
  channel: CampaignChannel
  segmentName: string
  audienceSize: number
  submittedAt: string
  submittedBy: string
  aiConfidence: number // 0-1
  aiRationale: string
  subjectLine: string
  previewContent: string
  projectedRevenue: number
  projectedRoi: number
  status: 'pending' | ApprovalDecision
}

export interface Kpi {
  id: string
  label: string
  value: string
  rawChange: number // percentage change, e.g. 12.4
  trend: 'up' | 'down'
  spark: number[]
  helpText: string
}

export interface TimeseriesPoint {
  date: string
  engagement: number
  conversion: number
  revenue: number
}

export interface AiInsight {
  id: string
  title: string
  body: string
  impact: 'high' | 'medium' | 'low'
  category: 'opportunity' | 'risk' | 'trend'
  action: string
}

export interface ChannelPerformance {
  channel: string
  sent: number
  engaged: number
  revenue: number
}

export type AutomationNodeType =
  | 'trigger'
  | 'condition'
  | 'ai_decision'
  | 'human_approval'
  | 'action'

export interface AutomationNode {
  id: string
  type: AutomationNodeType
  title: string
  description: string
  meta?: string
}

export interface Automation {
  id: string
  name: string
  description: string
  enabled: boolean
  runsThisMonth: number
  nodes: AutomationNode[]
}

export interface CopilotAction {
  label: string
  kind: 'primary' | 'secondary'
}

export interface CopilotMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  actions?: CopilotAction[]
  insights?: string[]
}
