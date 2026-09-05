'use client'

import {
  CircleDollarSign,
  LogOut,
  MousePointerClick,
  ShoppingCart,
  UserPlus,
  Mail,
  Eye,
} from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import {
  customerStatusLabels,
  customerStatusVariant,
  formatFullCurrency,
} from '@/lib/format'
import type { Customer, EngagementEvent } from '@/lib/types'

const eventIcon: Record<EngagementEvent['type'], React.ComponentType<{ className?: string }>> = {
  email_open: Mail,
  click: MousePointerClick,
  purchase: ShoppingCart,
  signup: UserPlus,
  unsubscribe: LogOut,
  visit: Eye,
}

function initials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
}

export function CustomerSheet({
  customer,
  open,
  onOpenChange,
}: {
  customer: Customer | null
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex w-full flex-col gap-0 sm:max-w-md">
        {customer && (
          <>
            <SheetHeader>
              <div className="flex items-center gap-3">
                <Avatar className="size-11">
                  <AvatarFallback>{initials(customer.name)}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <SheetTitle>{customer.name}</SheetTitle>
                  <SheetDescription>{customer.email}</SheetDescription>
                </div>
              </div>
            </SheetHeader>

            <div className="flex flex-1 flex-col gap-6 overflow-y-auto px-4 pb-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={customerStatusVariant[customer.status]}>
                  {customerStatusLabels[customer.status]}
                </Badge>
                <Badge variant="outline">{customer.company}</Badge>
                <Badge variant="outline">{customer.location}</Badge>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1 rounded-lg border p-3">
                  <span className="text-xs text-muted-foreground">Lifetime value</span>
                  <span className="text-xl font-semibold">
                    {formatFullCurrency(customer.lifetimeValue)}
                  </span>
                </div>
                <div className="flex flex-col gap-1 rounded-lg border p-3">
                  <span className="text-xs text-muted-foreground">Joined</span>
                  <span className="text-xl font-semibold">
                    {new Date(customer.joinedAt).getFullYear()}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Engagement score</span>
                  <span className="font-medium tabular-nums">{customer.engagementScore}/100</span>
                </div>
                <Progress value={customer.engagementScore} />
              </div>

              <Separator />

              <div className="flex flex-col gap-3">
                <p className="text-sm font-medium">Recent activity</p>
                <ol className="flex flex-col gap-4">
                  {customer.events.map((event) => {
                    const Icon = eventIcon[event.type]
                    return (
                      <li key={event.id} className="flex items-start gap-3">
                        <span className="mt-0.5 flex size-8 items-center justify-center rounded-full bg-muted text-muted-foreground">
                          <Icon className="size-4" />
                        </span>
                        <div className="flex flex-1 flex-col">
                          <span className="text-sm font-medium">{event.label}</span>
                          <span className="text-xs text-muted-foreground">
                            {new Date(event.date).toLocaleDateString(undefined, {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                            {event.value ? ` · ${formatFullCurrency(event.value)}` : ''}
                          </span>
                        </div>
                      </li>
                    )
                  })}
                </ol>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
