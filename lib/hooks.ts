'use client'

import useSWR from 'swr'
import {
  getAiInsights,
  getApprovals,
  getAutomations,
  getCampaigns,
  getChannelPerformance,
  getCustomers,
  getKpis,
  getSegments,
  getTimeseries,
} from './services'

export const useKpis = () => useSWR('kpis', getKpis)
export const useTimeseries = () => useSWR('timeseries', getTimeseries)
export const useChannelPerformance = () => useSWR('channels', getChannelPerformance)
export const useAiInsights = () => useSWR('insights', getAiInsights)
export const useCampaigns = () => useSWR('campaigns', getCampaigns)
export const useCustomers = () => useSWR('customers', getCustomers)
export const useSegments = () => useSWR('segments', getSegments)
export const useApprovals = () => useSWR('approvals', getApprovals)
export const useAutomations = () => useSWR('automations', getAutomations)
