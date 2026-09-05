'use client'

import { useState } from 'react'
import {
  ArrowDown,
  Bot,
  GitBranch,
  Send,
  UserCheck,
  Zap,
} from 'lucide-react'
import { toast } from 'sonner'
import { mutate } from 'swr'
import { PageHeader } from '@/components/dashboard/page-header'
import { CreateAutomationDialog } from '@/components/automations/create-automation-dialog'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Switch } from '@/components/ui/switch'
import { useAutomations } from '@/lib/hooks'
import { toggleAutomation } from '@/lib/services'
import { cn } from '@/lib/utils'
import type { Automation, AutomationNode, AutomationNodeType } from '@/lib/types'

const nodeMeta: Record<
  AutomationNodeType,
  { icon: React.ComponentType<{ className?: string }>; label: string; className: string }
> = {
  trigger: { icon: Zap, label: 'Trigger', className: 'bg-chart-1/10 text-chart-1' },
  condition: { icon: GitBranch, label: 'Condition', className: 'bg-muted text-muted-foreground' },
  ai_decision: { icon: Bot, label: 'AI decision', className: 'bg-primary/10 text-primary' },
  human_approval: {
    icon: UserCheck,
    label: 'Human approval',
    className: 'bg-chart-4/15 text-chart-4',
  },
  action: { icon: Send, label: 'Action', className: 'bg-chart-2/10 text-chart-2' },
}

export default function AutomationsPage() {
  const { data, isLoading } = useAutomations()

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Automations"
        description="Always-on workflows that blend AI decisions with human oversight."
      >
        <CreateAutomationDialog />
      </PageHeader>

      {isLoading ? (
        <div className="grid gap-6 lg:grid-cols-2">
          {Array.from({ length: 2 }).map((_, i) => (
            <Skeleton key={i} className="h-96 w-full" />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {data?.map((automation) => (
            <AutomationCard key={automation.id} automation={automation} />
          ))}
        </div>
      )}
    </div>
  )
}

function AutomationCard({ automation }: { automation: Automation }) {
  const [enabled, setEnabled] = useState(automation.enabled)
  const [updating, setUpdating] = useState(false)

  async function handleToggle(next: boolean) {
    setEnabled(next)
    setUpdating(true)
    try {
      await toggleAutomation(automation.id, next)
      await mutate('automations')
    } catch {
      setEnabled(!next)
      toast.error(`Could not ${next ? 'enable' : 'pause'} this automation`)
    } finally {
      setUpdating(false)
    }
  }

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <CardTitle>{automation.name}</CardTitle>
            <CardDescription>{automation.description}</CardDescription>
          </div>
          <Switch
            checked={enabled}
            disabled={updating}
            onCheckedChange={handleToggle}
            aria-label={`Toggle ${automation.name}`}
          />
        </div>
        <div className="flex items-center gap-2 pt-1">
          <Badge variant={enabled ? 'success' : 'outline'}>{enabled ? 'Active' : 'Paused'}</Badge>
          <span className="text-sm text-muted-foreground">
            {automation.runsThisMonth} runs this month
          </span>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col">
        {automation.nodes.map((node, i) => (
          <NodeRow key={node.id} node={node} isLast={i === automation.nodes.length - 1} />
        ))}
      </CardContent>
    </Card>
  )
}

function NodeRow({ node, isLast }: { node: AutomationNode; isLast: boolean }) {
  const meta = nodeMeta[node.type]
  const Icon = meta.icon
  return (
    <div className="flex flex-col">
      <div className="flex items-start gap-3">
        <span className={cn('flex size-9 shrink-0 items-center justify-center rounded-lg', meta.className)}>
          <Icon className="size-4" />
        </span>
        <div className="flex flex-1 flex-col gap-0.5 rounded-lg border p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium">{node.title}</span>
            {node.meta && (
              <Badge variant="secondary" className="shrink-0">
                {node.meta}
              </Badge>
            )}
          </div>
          <span className="text-sm text-muted-foreground">{node.description}</span>
        </div>
      </div>
      {!isLast && (
        <span className="ml-4 flex h-6 items-center text-muted-foreground/50">
          <ArrowDown className="size-4" />
        </span>
      )}
    </div>
  )
}
