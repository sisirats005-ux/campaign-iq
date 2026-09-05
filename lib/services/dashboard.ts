import { aiInsights, channelPerformance, kpis, timeseries } from '@/lib/mock-data'
import type { AiInsight, ChannelPerformance, Kpi, TimeseriesPoint } from '@/lib/types'
import { delay } from './client'

export function getKpis(): Promise<Kpi[]> {
  return delay(kpis)
}

export function getTimeseries(): Promise<TimeseriesPoint[]> {
  return delay(timeseries)
}

export function getChannelPerformance(): Promise<ChannelPerformance[]> {
  return delay(channelPerformance)
}

export function getAiInsights(): Promise<AiInsight[]> {
  return delay(aiInsights)
}
