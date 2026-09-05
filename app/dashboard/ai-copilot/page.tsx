'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Lightbulb, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from '@/components/ui/input-group'
import { PageHeader } from '@/components/dashboard/page-header'
import { cn } from '@/lib/utils'
import { askCopilot } from '@/lib/services'
import type { CopilotMessage } from '@/lib/types'

const starters = [
  'Create a win-back campaign for dormant customers',
  'Why did my last campaign underperform?',
  'Suggest a new high-value segment',
  'Draft an upsell email for starter-plan accounts',
]

const welcome: CopilotMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hi, I'm your CampaignIQ copilot. I can plan campaigns, explain performance, surface segments, and draft content ready for approval. What would you like to work on?",
}

export default function CopilotPage() {
  const [messages, setMessages] = useState<CopilotMessage[]>([welcome])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, thinking])

  async function send(text: string) {
    const trimmed = text.trim()
    if (!trimmed || thinking) return
    const userMessage: CopilotMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      content: trimmed,
    }
    setMessages((m) => [...m, userMessage])
    setInput('')
    setThinking(true)
    const reply = await askCopilot(trimmed)
    setThinking(false)
    setMessages((m) => [...m, reply])
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      if (e.nativeEvent.isComposing || e.keyCode === 229) return
      e.preventDefault()
      void send(input)
    }
  }

  const showStarters = messages.length === 1

  return (
    <div className="mx-auto flex h-[calc(100dvh-6.5rem)] w-full max-w-3xl flex-col gap-4">
      <PageHeader
        title="AI Copilot"
        description="Your always-on engagement strategist, powered by an agentic workflow."
      />

      <div className="flex flex-1 flex-col gap-6 overflow-y-auto pb-2">
        {messages.map((m) => (
          <MessageRow key={m.id} message={m} onAction={(label) => send(label)} />
        ))}
        {thinking && <ThinkingRow />}
        <div ref={endRef} />
      </div>

      {showStarters && (
        <div className="grid gap-2 sm:grid-cols-2">
          {starters.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => send(s)}
              className="flex items-center gap-2 rounded-lg border p-3 text-left text-sm transition-colors hover:border-primary/60 hover:bg-accent"
            >
              <Lightbulb className="size-4 shrink-0 text-primary" />
              {s}
            </button>
          ))}
        </div>
      )}

      <InputGroup>
        <InputGroupTextarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Ask the copilot to plan, analyze, or draft..."
        />
        <InputGroupAddon align="block-end">
          <span className="text-xs text-muted-foreground">
            Enter to send &middot; Shift+Enter for a new line
          </span>
          <InputGroupButton
            className="ml-auto"
            variant="default"
            size="icon-xs"
            disabled={!input.trim() || thinking}
            onClick={() => send(input)}
            aria-label="Send message"
          >
            <ArrowUp />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

function MessageRow({
  message,
  onAction,
}: {
  message: CopilotMessage
  onAction: (label: string) => void
}) {
  const isUser = message.role === 'user'
  return (
    <div className={cn('flex gap-3', isUser && 'flex-row-reverse')}>
      {!isUser && (
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Sparkles className="size-4" />
        </span>
      )}
      <div className={cn('flex max-w-[85%] flex-col gap-3', isUser && 'items-end')}>
        <div
          className={cn(
            'rounded-2xl px-4 py-3 text-sm leading-relaxed',
            isUser
              ? 'rounded-tr-sm bg-primary text-primary-foreground'
              : 'rounded-tl-sm bg-muted text-foreground',
          )}
        >
          {message.content}
        </div>

        {message.insights && message.insights.length > 0 && (
          <ul className="flex flex-col gap-1.5 rounded-lg border bg-card p-3">
            {message.insights.map((insight) => (
              <li key={insight} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Lightbulb className="mt-0.5 size-4 shrink-0 text-primary" />
                {insight}
              </li>
            ))}
          </ul>
        )}

        {message.actions && message.actions.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {message.actions.map((action) => (
              <Button
                key={action.label}
                size="sm"
                variant={action.kind === 'primary' ? 'default' : 'outline'}
                onClick={() => onAction(action.label)}
              >
                {action.label}
              </Button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function ThinkingRow() {
  return (
    <div className="flex gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Sparkles className="size-4 animate-pulse" />
      </span>
      <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm bg-muted px-4 py-3.5">
        <span className="size-2 animate-bounce rounded-full bg-muted-foreground/50 [animation-delay:-0.3s]" />
        <span className="size-2 animate-bounce rounded-full bg-muted-foreground/50 [animation-delay:-0.15s]" />
        <span className="size-2 animate-bounce rounded-full bg-muted-foreground/50" />
      </div>
    </div>
  )
}
