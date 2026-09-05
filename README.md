# CampaignIQ

AI-powered customer engagement and campaign automation platform.

## Stack (target)

```
Next.js (this app)  →  Node/Express REST API  →  Firebase  →  LangChain/LangGraph agents
```

Right now this repo is **frontend only**, wired against local mock data. The
service layer is already shaped so the backend can be dropped in later
without touching UI components.

## Structure

```
app/                 Next.js App Router routes (pages + layouts)
components/
  ui/                shadcn/base-ui primitives (generic, no app logic)
  dashboard/          feature components
  campaigns/
  customers/
  analytics/
lib/
  types.ts           Shared domain types (Campaign, Customer, Segment, ...)
  mock-data.ts        Local fixtures — swap out once the API is live
  services/           API boundary. One file per domain (campaigns, customers,
                       segments, approvals, automations, dashboard, copilot).
                       Each function returns a Promise; today it resolves
                       mock data, later it calls the Express API.
  services/client.ts   `delay()` (mock latency) + `apiFetch()` (real HTTP
                       call helper, ready to use once there's a backend)
  config.ts            NEXT_PUBLIC_API_BASE_URL / USE_MOCK_DATA
  hooks.ts             SWR hooks that wrap the service layer for components
  format.ts            Display formatting + label/variant lookup tables
```

Components never import `mock-data.ts` directly and never construct fetch
calls themselves — everything goes through `lib/hooks.ts` (reads) or
`lib/services/*` (reads + AI generation actions). That's the seam where the
real backend gets plugged in.

## What's next

1. Stand up the Node/Express API with routes matching the `lib/services/*`
   function signatures.
2. Wire Firebase (Auth + Firestore) behind that API.
3. Replace the rule-based stand-ins in `lib/services/copilot.ts`
   (`generateStrategy`, `generateContent`, `askCopilot`) with real
   LangChain/LangGraph agent calls.
4. Point `NEXT_PUBLIC_API_BASE_URL` at the deployed API and switch each
   service function from resolving mock data to `apiFetch<T>(...)`.

## Development

```bash
pnpm install
pnpm dev
```
