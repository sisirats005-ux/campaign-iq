'use client'

import { useState } from 'react'
import { Loader2, Plus } from 'lucide-react'
import { toast } from 'sonner'
import { mutate } from 'swr'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Field, FieldDescription, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { createSegment } from '@/lib/services'

export function CreateSegmentDialog() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [criteria, setCriteria] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const canSubmit = name.trim() !== '' && description.trim() !== ''

  function reset() {
    setName('')
    setDescription('')
    setCriteria('')
  }

  async function submit() {
    if (!canSubmit) return
    setSubmitting(true)
    try {
      const segment = await createSegment({
        name: name.trim(),
        description: description.trim(),
        criteria: criteria
          .split(',')
          .map((c) => c.trim())
          .filter(Boolean),
      })
      await mutate('segments')
      toast.success('Segment created', { description: `“${segment.name}” is ready to target.` })
      setOpen(false)
      reset()
    } catch {
      toast.error('Could not create the segment', { description: 'Please try again.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button>
            <Plus data-icon="inline-start" />
            New segment
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New segment</DialogTitle>
          <DialogDescription>
            Define a behavioral audience. Stats populate once the audience query runs.
          </DialogDescription>
        </DialogHeader>

        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="segment-name">Name</FieldLabel>
            <Input
              id="segment-name"
              placeholder="e.g. Upsell Ready"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="segment-description">Description</FieldLabel>
            <Textarea
              id="segment-description"
              placeholder="Who's in this segment and why it matters"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="segment-criteria">Criteria</FieldLabel>
            <Input
              id="segment-criteria"
              placeholder="LTV > $2,500, Engagement score > 75"
              value={criteria}
              onChange={(e) => setCriteria(e.target.value)}
            />
            <FieldDescription>Comma-separated. Shown as tags on the segment card.</FieldDescription>
          </Field>
        </FieldGroup>

        <DialogFooter>
          <DialogClose render={<Button variant="outline">Cancel</Button>} />
          <Button onClick={submit} disabled={!canSubmit || submitting}>
            {submitting ? <Loader2 data-icon="inline-start" className="animate-spin" /> : null}
            Create segment
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
