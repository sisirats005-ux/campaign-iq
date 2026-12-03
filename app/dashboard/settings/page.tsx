'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/dashboard/page-header'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Field, FieldDescription, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function SettingsPage() {
  const [autonomy, setAutonomy] = useState([60])
  const [autoApprove, setAutoApprove] = useState(false)
  const [aiSegments, setAiSegments] = useState(true)
  const [contentDrafts, setContentDrafts] = useState(true)

  function save() {
    toast.success('Settings saved')
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <PageHeader title="Settings" description="Manage your workspace, team, and AI preferences." />

      <Tabs defaultValue="ai">
        <TabsList>
          <TabsTrigger value="ai">AI &amp; Automation</TabsTrigger>
          <TabsTrigger value="workspace">Workspace</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="ai" className="flex flex-col gap-6 pt-2">
          <Card>
            <CardHeader>
              <CardTitle>AI autonomy</CardTitle>
              <CardDescription>
                Control how much the copilot can do before a human steps in.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Autonomy level</span>
                  <Badge variant="secondary">
                    {autonomy[0] < 34 ? 'Conservative' : autonomy[0] < 67 ? 'Balanced' : 'Aggressive'}
                  </Badge>
                </div>
                <Slider
                  value={autonomy}
                  onValueChange={(value) => setAutonomy(Array.isArray(value) ? [...value] : [value])}
                  max={100}
                  step={1}
                />
                <p className="text-sm text-muted-foreground">
                  The AI drafts and recommends, but higher autonomy lets it act on more decisions
                  automatically within your guardrails.
                </p>
              </div>
              <Separator />
              <SettingToggle
                title="Auto-approve high-confidence campaigns"
                description="Skip manual review when AI confidence is above 90% and discount stays under 15%."
                checked={autoApprove}
                onCheckedChange={setAutoApprove}
              />
              <SettingToggle
                title="AI-suggested segments"
                description="Let the AI surface new behavioral segments as it detects patterns."
                checked={aiSegments}
                onCheckedChange={setAiSegments}
              />
              <SettingToggle
                title="Automatic content drafting"
                description="Generate subject lines and body copy for every new campaign."
                checked={contentDrafts}
                onCheckedChange={setContentDrafts}
              />
            </CardContent>
            <CardFooter className="justify-end border-t">
              <Button onClick={save}>Save changes</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="workspace" className="flex flex-col gap-6 pt-2">
          <Card>
            <CardHeader>
              <CardTitle>Profile</CardTitle>
              <CardDescription>How you appear across the workspace.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <Avatar className="size-16">
                  <AvatarFallback className="text-lg">AC</AvatarFallback>
                </Avatar>
                <Button variant="outline" disabled title="Avatar upload isn't built yet">Change avatar</Button>
              </div>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="name">Full name</FieldLabel>
                  <Input id="name" defaultValue="Alex Chen" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="email">Work email</FieldLabel>
                  <Input id="email" type="email" defaultValue="alex@campaigniq.io" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="company">Company</FieldLabel>
                  <Input id="company" defaultValue="CampaignIQ" />
                  <FieldDescription>Used in default sender details.</FieldDescription>
                </Field>
              </FieldGroup>
            </CardContent>
            <CardFooter className="justify-end border-t">
              <Button onClick={save}>Save changes</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="flex flex-col gap-6 pt-2">
          <Card>
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>Choose what CampaignIQ alerts you about.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              <SettingToggle
                title="Approval requests"
                description="Notify me when a campaign needs my review."
                defaultChecked
              />
              <SettingToggle
                title="Campaign milestones"
                description="Send a summary when a campaign hits a performance milestone."
                defaultChecked
              />
              <SettingToggle
                title="Weekly AI digest"
                description="A Monday summary of insights, risks, and opportunities."
                defaultChecked
              />
              <SettingToggle
                title="Churn risk alerts"
                description="Alert me when a high-value segment shows rising churn signals."
              />
            </CardContent>
            <CardFooter className="justify-end border-t">
              <Button onClick={save}>Save changes</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function SettingToggle({
  title,
  description,
  checked,
  onCheckedChange,
  defaultChecked,
}: {
  title: string
  description: string
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
  defaultChecked?: boolean
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-medium">{title}</span>
        <span className="text-sm text-muted-foreground">{description}</span>
      </div>
      <Switch
        checked={checked}
        onCheckedChange={onCheckedChange}
        defaultChecked={defaultChecked}
        aria-label={title}
      />
    </div>
  )
}
