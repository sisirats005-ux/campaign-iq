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
import { createAutomation } from '@/lib/services'

export function CreateAutomationDialog() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const canSubmit = name.trim() !== '' && description.trim() !== ''

  function reset() {
    setName('')
    setDescription('')
  }

  async function submit() {
    if (!canSubmit) return
    setSubmitting(true)
    try {
      const automation = await createAutomation({
        name: name.trim(),
        description: description.trim(),
      })
      await mutate('automations')
      toast.success('Automation created', {
        description: `“${automation.name}” is enabled with a starter trigger → action flow.`,
      })
      setOpen(false)
      reset()
    } catch {
      toast.error('Could not create the automation', { description: 'Please try again.' })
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
            New automation
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New automation</DialogTitle>
          <DialogDescription>
            Starts with a basic trigger → action flow you can build out from the automation card.
          </DialogDescription>
        </DialogHeader>

        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="automation-name">Name</FieldLabel>
            <Input
              id="automation-name"
              placeholder="e.g. Cart Recovery"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="automation-description">Description</FieldLabel>
            <Textarea
              id="automation-description"
              placeholder="What this automation does and when it runs"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
            <FieldDescription>You can add conditions, AI decisions, and approvals afterward.</FieldDescription>
          </Field>
        </FieldGroup>

        <DialogFooter>
          <DialogClose render={<Button variant="outline">Cancel</Button>} />
          <Button onClick={submit} disabled={!canSubmit || submitting}>
            {submitting ? <Loader2 data-icon="inline-start" className="animate-spin" /> : null}
            Create automation
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
