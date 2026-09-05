import { customers as customersData } from '@/lib/mock-data'
import type { Customer } from '@/lib/types'
import { delay } from './client'

export function getCustomers(): Promise<Customer[]> {
  return delay(customersData)
}

export function getCustomer(id: string): Promise<Customer | undefined> {
  return delay(customersData.find((c) => c.id === id))
}
