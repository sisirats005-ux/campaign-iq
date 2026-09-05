import { segments as segmentsData } from '@/lib/mock-data'
import type { Segment } from '@/lib/types'
import { delay } from './client'

const CHART_COLORS = ['chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5']

export function getSegments(): Promise<Segment[]> {
  return delay(segmentsData)
}

export interface CreateSegmentInput {
  name: string
  description: string
  criteria: string[]
}

/** Mock-data version of `POST /segments`. Newly created segments start with
 * no computed stats — a real backend would run the audience query and fill
 * these in (or a job would compute them asynchronously). */
export function createSegment(input: CreateSegmentInput): Promise<Segment> {
  const segment: Segment = {
    id: `seg_${Date.now()}`,
    name: input.name,
    description: input.description,
    customerCount: 0,
    avgEngagement: 0,
    avgLtv: 0,
    growth: 0,
    aiSuggested: false,
    criteria: input.criteria,
    color: CHART_COLORS[segmentsData.length % CHART_COLORS.length],
  }

  segmentsData.push(segment)
  return delay(segment, 600)
}
