// Rule-based stand-ins for what will become LangChain/LangGraph agent calls
// through the Node/Express API. The function signatures and return shapes
// are the contract the UI depends on — keep them stable when the real
// agents are wired in.

import type { CopilotMessage } from '@/lib/types'
import { delay } from './client'

export interface StrategyBrief {
  summary: string
  audienceRationale: string
  recommendedChannel: string
  keyMessages: string[]
  projectedResults: { openRate: string; conversion: string; roi: string }
}

export function generateStrategy(input: {
  goal: string
  segmentName: string
}): Promise<StrategyBrief> {
  const brief: StrategyBrief = {
    summary: `A ${input.goal.replace('_', ' ')} campaign for “${input.segmentName}” built around a single, high-clarity value message with one primary call to action.`,
    audienceRationale: `The “${input.segmentName}” segment responds best to concise, benefit-led messaging. Personalization tokens and a time-bound incentive should lift conversion without eroding margin.`,
    recommendedChannel: 'Email (primary) with an in-app reminder 48h later',
    keyMessages: [
      'Lead with the customer outcome, not the product feature',
      'Include one clear, time-bound incentive',
      'Personalize the opening line with recent activity',
      'Keep the CTA to a single action',
    ],
    projectedResults: { openRate: '48–56%', conversion: '5.8–7.2%', roi: '4.3x–6.1x' },
  }
  return delay(brief, 1400)
}

export function generateContent(input: {
  goal: string
  segmentName: string
}): Promise<{ subject: string; body: string }> {
  return delay(
    {
      subject: `A little something for our ${input.segmentName.toLowerCase()}`,
      body: `Hi {{first_name}},\n\nWe've been paying attention — and we think it's time we made your experience even better. As one of our ${input.segmentName.toLowerCase()}, you get first access to something we built with you in mind.\n\nClaim your offer before Friday and see the difference for yourself.\n\n— The CampaignIQ Team`,
    },
    1600,
  )
}

// A lightweight rule-based stand-in for a LangGraph copilot agent.
export function askCopilot(prompt: string): Promise<CopilotMessage> {
  const p = prompt.toLowerCase()
  let reply: CopilotMessage

  if (p.includes('win-back') || p.includes('winback') || p.includes('win back')) {
    reply = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content:
        "I've drafted a win-back campaign targeting your Dormant Win-back segment (1,870 customers). It leads with a 20% loyalty credit and a Friday deadline. Projected recovery is 6–8% at a 4.4x ROI. Want me to send it for approval?",
      actions: [
        { label: 'Create campaign', kind: 'primary' },
        { label: 'Adjust incentive', kind: 'secondary' },
      ],
      insights: [
        'Dormant segment has 1,870 high-value lapsed customers',
        'Historical win-back conversion: 6–8%',
        'Recommended channel: Email + in-app reminder',
      ],
    }
  } else if (p.includes('poorly') || p.includes('underperform') || p.includes('why did')) {
    reply = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content:
        'The Dormant Re-engagement (Push) campaign underperformed for three main reasons: sends landed on weekends (−22% open rate), the CTA competed with two secondary links, and 41% of the audience had stale push tokens. Fixing send timing and simplifying the CTA should recover most of the gap.',
      actions: [
        { label: 'Fix send timing', kind: 'primary' },
        { label: 'View full analysis', kind: 'secondary' },
      ],
      insights: [
        'Weekend sends reduced opens by 22%',
        'Multiple CTAs diluted click-through',
        '41% of push tokens were inactive',
      ],
    }
  } else if (p.includes('segment') || p.includes('audience')) {
    reply = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content:
        'Based on recent behavior, I found a new high-potential segment: “Upsell Ready” — 942 engaged starter-plan accounts with 20%+ MoM usage growth and multiple active seats. They show strong expansion signals. Shall I build an upsell campaign for them?',
      actions: [
        { label: 'Create segment', kind: 'primary' },
        { label: 'Preview customers', kind: 'secondary' },
      ],
      insights: ['942 accounts match', 'Usage up 20%+ MoM', 'Predicted upsell rate: 12–15%'],
    }
  } else {
    reply = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content:
        "Here's what I can help with: create and optimize campaigns, explain performance, suggest new segments, and draft AI content ready for your approval. Try asking me to “create a win-back campaign” or “why did my last campaign perform poorly?”",
      actions: [
        { label: 'Create a campaign', kind: 'primary' },
        { label: 'Analyze performance', kind: 'secondary' },
      ],
    }
  }

  return delay(reply, 1100)
}
