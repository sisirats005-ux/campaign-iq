'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { mutate } from 'swr'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  Send,
  Sparkles,
  Target,
  Users,
  Wand2,
} from 'lucide-react'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Field, FieldDescription, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import { createCampaign, generateContent, generateStrategy, type StrategyBrief } from '@/lib/services'
import { useSegments } from '@/lib/hooks'
import { goalLabels } from '@/lib/format'
import type { CampaignGoal } from '@/lib/types'

const steps = ['Goal', 'Audience', 'AI Strategy', 'Content', 'Review'] as const

const goals: { value: CampaignGoal; description: string }[] = [
  { value: 'acquisition', description: 'Attract and convert new customers' },
  { value: 'retention', description: 'Keep active customers engaged' },
  { value: 'win_back', description: 'Re-engage lapsed or dormant customers' },
  { value: 'upsell', description: 'Grow revenue from existing accounts' },
  { value: 'reengagement', description: 'Reactivate low-engagement users' },
  { value: 'announcement', description: 'Share product or company news' },
]

export function CreateWizard() {
  const router = useRouter()
  const { data: segments } = useSegments()
  const [step, setStep] = useState(0)

  const [goal, setGoal] = useState<CampaignGoal | ''>('')
  const [name, setName] = useState('')
  const [segmentId, setSegmentId] = useState('')

  const [strategyLoading, setStrategyLoading] = useState(false)
  const [strategy, setStrategy] = useState<StrategyBrief | null>(null)

  const [contentLoading, setContentLoading] = useState(false)
  const [subject, setSubject] = useState('')
  const [body, setBody] = useState('')

  const [submitting, setSubmitting] = useState(false)

  const selectedSegment = segments?.find((s) => s.id === segmentId)

  const canNext =
    (step === 0 && goal !== '' && name.trim() !== '') ||
    (step === 1 && segmentId !== '') ||
    (step === 2 && strategy !== null) ||
    (step === 3 && subject.trim() !== '' && body.trim() !== '') ||
    step === 4

  async function runStrategy() {
    if (!goal || !selectedSegment) return
    setStrategyLoading(true)
    setStrategy(null)
    const brief = await generateStrategy({ goal, segmentName: selectedSegment.name })
    setStrategy(brief)
    setStrategyLoading(false)
  }

  async function runContent() {
    if (!goal || !selectedSegment) return
    setContentLoading(true)
    const content = await generateContent({ goal, segmentName: selectedSegment.name })
    setSubject(content.subject)
    setBody(content.body)
    setContentLoading(false)
  }

  function next() {
    if (step === 1 && !strategy) void runStrategy()
    if (step === 2 && !subject) void runContent()
    setStep((s) => Math.min(s + 1, steps.length - 1))
  }

  async function submit() {
    if (!goal || !segmentId) return
    setSubmitting(true)
    try {
      // NOTE: the wizard doesn't currently collect a channel, so new
      // campaigns default to 'email'. Add a channel step/field if campaigns
      // need to launch on sms/push/in_app from here too.
      await createCampaign({ name, goal, channel: 'email', segmentId, aiGenerated: true })
      await mutate('campaigns')
      toast.success('Campaign submitted for approval', {
        description: `“${name}” is now pending review.`,
      })
      router.push('/dashboard/campaigns')
    } catch {
      toast.error('Could not create the campaign', {
        description: 'Please try again.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <Stepper current={step} />

      {step === 0 && (
        <Card>
          <CardHeader>
            <CardTitle>What is the goal of this campaign?</CardTitle>
            <CardDescription>
              The goal shapes how the AI strategist plans your audience and messaging.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {goals.map((g) => (
                <button
                  key={g.value}
                  type="button"
                  onClick={() => setGoal(g.value)}
                  className={cn(
                    'flex flex-col gap-1 rounded-lg border p-4 text-left transition-colors hover:border-primary/60 hover:bg-accent',
                    goal === g.value && 'border-primary bg-primary/5 ring-1 ring-primary',
                  )}
                >
                  <span className="flex items-center justify-between font-medium">
                    {goalLabels[g.value]}
                    {goal === g.value && <Check className="size-4 text-primary" />}
                  </span>
                  <span className="text-sm text-muted-foreground">{g.description}</span>
                </button>
              ))}
            </div>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="campaign-name">Campaign name</FieldLabel>
                <Input
                  id="campaign-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Q3 Enterprise Win-back"
                />
                <FieldDescription>Only your team sees this internal name.</FieldDescription>
              </Field>
            </FieldGroup>
          </CardContent>
        </Card>
      )}

      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Choose your audience</CardTitle>
            <CardDescription>
              Select a segment. The AI strategist will tailor its plan to this audience.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {segments?.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSegmentId(s.id)}
                className={cn(
                  'flex flex-col gap-2 rounded-lg border p-4 text-left transition-colors hover:border-primary/60 hover:bg-accent',
                  segmentId === s.id && 'border-primary bg-primary/5 ring-1 ring-primary',
                )}
              >
                <span className="flex items-center justify-between font-medium">
                  <span className="flex items-center gap-1.5">
                    {s.name}
                    {s.aiSuggested && <Sparkles className="size-3.5 text-primary" />}
                  </span>
                  {segmentId === s.id && <Check className="size-4 text-primary" />}
                </span>
                <span className="text-sm text-muted-foreground">{s.description}</span>
                <span className="text-xs text-muted-foreground">
                  {s.customerCount.toLocaleString()} customers &middot; {s.avgEngagement}% avg
                  engagement
                </span>
              </button>
            ))}
            {!segments &&
              Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-28 w-full" />)}
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wand2 className="size-5 text-primary" />
              AI strategy brief
            </CardTitle>
            <CardDescription>
              Generated for {goal && goalLabels[goal]} targeting {selectedSegment?.name}.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            {strategyLoading && (
              <div className="flex flex-col gap-3">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
              </div>
            )}
            {!strategyLoading && strategy && (
              <>
                <p className="text-sm leading-relaxed">{strategy.summary}</p>
                <div className="rounded-lg border bg-muted/40 p-4">
                  <p className="text-sm font-medium">Why this audience</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {strategy.audienceRationale}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-sm font-medium">Key messages</p>
                  <ul className="flex flex-col gap-1.5">
                    {strategy.keyMessages.map((m) => (
                      <li key={m} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
                <Separator />
                <div className="grid grid-cols-3 gap-4">
                  <ProjStat label="Open rate" value={strategy.projectedResults.openRate} />
                  <ProjStat label="Conversion" value={strategy.projectedResults.conversion} />
                  <ProjStat label="Projected ROI" value={strategy.projectedResults.roi} />
                </div>
                <div>
                  <Button variant="outline" size="sm" onClick={runStrategy}>
                    <Sparkles data-icon="inline-start" />
                    Regenerate
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      )}

      {step === 3 && (
        <Card>
          <CardHeader>
            <CardTitle>AI-drafted content</CardTitle>
            <CardDescription>Review and edit the copy before it goes to approval.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            {contentLoading ? (
              <div className="flex flex-col gap-3">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-40 w-full" />
              </div>
            ) : (
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="subject">Subject line</FieldLabel>
                  <Input
                    id="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="body">Message body</FieldLabel>
                  <Textarea
                    id="body"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    rows={12}
                    className="font-mono text-sm"
                  />
                  <FieldDescription>
                    Personalization tokens like {'{{first_name}}'} are filled at send time.
                  </FieldDescription>
                </Field>
              </FieldGroup>
            )}
            <div>
              <Button variant="outline" size="sm" onClick={runContent} disabled={contentLoading}>
                <Sparkles data-icon="inline-start" />
                Regenerate content
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 4 && (
        <Card>
          <CardHeader>
            <CardTitle>Review &amp; submit</CardTitle>
            <CardDescription>
              Submitting sends this campaign into the approval queue.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="grid gap-4 sm:grid-cols-3">
              <ReviewItem icon={Target} label="Goal" value={goal ? goalLabels[goal] : '—'} />
              <ReviewItem icon={Users} label="Audience" value={selectedSegment?.name ?? '—'} />
              <ReviewItem
                icon={Users}
                label="Reach"
                value={selectedSegment ? selectedSegment.customerCount.toLocaleString() : '—'}
              />
            </div>
            <Separator />
            <div className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-wide text-muted-foreground">
                Subject
              </span>
              <p className="font-medium">{subject || '—'}</p>
            </div>
            <div className="rounded-lg border bg-muted/40 p-4">
              <pre className="whitespace-pre-wrap font-sans text-sm text-muted-foreground">
                {body || '—'}
              </pre>
            </div>
            <Badge variant="secondary" className="w-fit">
              <Sparkles data-icon="inline-start" />
              AI-generated campaign
            </Badge>
          </CardContent>
        </Card>
      )}

      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => setStep((s) => Math.max(s - 1, 0))}
          disabled={step === 0}
        >
          <ArrowLeft data-icon="inline-start" />
          Back
        </Button>
        {step < steps.length - 1 ? (
          <Button onClick={next} disabled={!canNext}>
            Continue
            <ArrowRight data-icon="inline-end" />
          </Button>
        ) : (
          <Button onClick={submit} disabled={submitting}>
            {submitting ? (
              <Loader2 data-icon="inline-start" className="animate-spin" />
            ) : (
              <Send data-icon="inline-start" />
            )}
            Submit for approval
          </Button>
        )}
      </div>
    </div>
  )
}

function Stepper({ current }: { current: number }) {
  return (
    <ol className="flex flex-wrap items-center gap-2">
      {steps.map((label, i) => {
        const state = i < current ? 'done' : i === current ? 'current' : 'todo'
        return (
          <li key={label} className="flex items-center gap-2">
            <span
              className={cn(
                'flex size-7 items-center justify-center rounded-full border text-xs font-medium',
                state === 'done' && 'border-primary bg-primary text-primary-foreground',
                state === 'current' && 'border-primary text-primary',
                state === 'todo' && 'border-border text-muted-foreground',
              )}
            >
              {state === 'done' ? <Check className="size-3.5" /> : i + 1}
            </span>
            <span
              className={cn(
                'text-sm',
                state === 'todo' ? 'text-muted-foreground' : 'font-medium',
              )}
            >
              {label}
            </span>
            {i < steps.length - 1 && <span className="mx-1 h-px w-6 bg-border sm:w-8" />}
          </li>
        )
      })}
    </ol>
  )
}

function ProjStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-lg border p-3">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-lg font-semibold">{value}</span>
    </div>
  )
}

function ReviewItem({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}) {
  return (
    <div className="flex items-start gap-3 rounded-lg border p-3">
      <Icon className="mt-0.5 size-4 text-muted-foreground" />
      <div className="flex flex-col">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="font-medium">{value}</span>
      </div>
    </div>
  )
}
