// Shared helpers for the service layer.
//
// `delay` simulates network latency against local mock data so components
// and hooks already behave as if they were talking to a real API (loading
// states, suspense boundaries, etc. all work today).
//
// `apiFetch` is the placeholder for real calls once the Node/Express API is
// live: point it at API_BASE_URL and swap the mock resolvers in each service
// file for `apiFetch<T>('/campaigns')`-style calls without touching any UI.

import { API_BASE_URL } from '@/lib/config'

const DEFAULT_MOCK_DELAY_MS = 500

export function delay<T>(data: T, ms = DEFAULT_MOCK_DELAY_MS): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms))
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...init?.headers },
    ...init,
  })

  if (!response.ok) {
    throw new Error(`API request to ${path} failed with status ${response.status}`)
  }

  return response.json() as Promise<T>
}
