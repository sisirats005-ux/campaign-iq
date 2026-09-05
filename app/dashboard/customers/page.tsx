'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { PageHeader } from '@/components/dashboard/page-header'
import { CustomerSheet } from '@/components/customers/customer-sheet'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { useCustomers } from '@/lib/hooks'
import { customerStatusLabels, customerStatusVariant, formatFullCurrency } from '@/lib/format'
import type { Customer, CustomerStatus } from '@/lib/types'

const statusTabs: { value: CustomerStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'at_risk', label: 'At risk' },
  { value: 'new', label: 'New' },
  { value: 'churned', label: 'Churned' },
]

function initials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
}

export default function CustomersPage() {
  const { data, isLoading } = useCustomers()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<CustomerStatus | 'all'>('all')
  const [selected, setSelected] = useState<Customer | null>(null)
  const [open, setOpen] = useState(false)

  const filtered = useMemo(() => {
    if (!data) return []
    return data.filter((c) => {
      const matchesQuery =
        query === '' ||
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.company.toLowerCase().includes(query.toLowerCase()) ||
        c.email.toLowerCase().includes(query.toLowerCase())
      const matchesStatus = status === 'all' || c.status === status
      return matchesQuery && matchesStatus
    })
  }, [data, query, status])

  function openCustomer(customer: Customer) {
    setSelected(customer)
    setOpen(true)
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Customers"
        description="Understand engagement, lifetime value, and churn risk across your base."
      />

      <div className="flex flex-col gap-4">
        <Tabs value={status} onValueChange={(v) => setStatus(v as CustomerStatus | 'all')}>
          <TabsList>
            {statusTabs.map((t) => (
              <TabsTrigger key={t.value} value={t.value}>
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, company, or email..."
            className="pl-9"
          />
        </div>

        {isLoading ? (
          <div className="flex flex-col gap-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-14 w-full" />
            ))}
          </div>
        ) : (
          <div className="overflow-hidden rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40">
                  <TableHead>Customer</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-48">Engagement</TableHead>
                  <TableHead className="text-right">LTV</TableHead>
                  <TableHead className="text-right">Last active</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((c) => (
                  <TableRow
                    key={c.id}
                    className="cursor-pointer"
                    onClick={() => openCustomer(c)}
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="size-9">
                          <AvatarFallback className="text-xs">
                            {initials(c.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="font-medium">{c.name}</span>
                          <span className="text-xs text-muted-foreground">{c.company}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={customerStatusVariant[c.status]}>
                        {customerStatusLabels[c.status]}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={c.engagementScore} className="h-1.5" />
                        <span className="w-8 text-right text-xs tabular-nums text-muted-foreground">
                          {c.engagementScore}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatFullCurrency(c.lifetimeValue)}
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">
                      {c.lastActive}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>

      <CustomerSheet customer={selected} open={open} onOpenChange={setOpen} />
    </div>
  )
}
