import { automations as automationsData } from '@/lib/mock-data'
import type { Automation, AutomationNode } from '@/lib/types'
import { delay } from './client'

export function getAutomations(): Promise<Automation[]> {
  return delay(automationsData)
}

export interface CreateAutomationInput {
  name: string
  description: string
  nodes?: AutomationNode[]
}

const DEFAULT_NODES: AutomationNode[] = [
  { id: 'n1', type: 'trigger', title: 'Define trigger', description: 'What starts this automation' },
  { id: 'n2', type: 'action', title: 'Define action', description: 'What happens when it runs' },
]

/** Mock-data version of `POST /automations`. New automations are created
 * enabled with a minimal trigger → action skeleton the user can flesh out. */
export function createAutomation(input: CreateAutomationInput): Promise<Automation> {
  const automation: Automation = {
    id: `auto_${Date.now()}`,
    name: input.name,
    description: input.description,
    enabled: true,
    runsThisMonth: 0,
    nodes: input.nodes ?? DEFAULT_NODES,
  }

  automationsData.push(automation)
  return delay(automation, 600)
}

/** Mock-data version of `PATCH /automations/:id`. */
export function toggleAutomation(id: string, enabled: boolean): Promise<Automation> {
  const automation = automationsData.find((a) => a.id === id)
  if (!automation) {
    return Promise.reject(new Error(`Automation ${id} not found`))
  }
  automation.enabled = enabled
  return delay(automation, 300)
}
