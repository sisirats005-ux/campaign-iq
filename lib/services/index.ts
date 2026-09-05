// Frontend service layer for CampaignIQ.
//
// Every function here returns a Promise, mirroring the shape of a real REST
// client. Today it resolves against local mock data; later, swap the bodies
// (see client.ts's `apiFetch`) to call the Node.js/Express API — which fronts
// Firebase + LangChain/LangGraph agents — without touching any UI component.
// Keep secrets and API keys on the server; this layer should only ever talk
// to our own backend.

export * from './approvals'
export * from './automations'
export * from './campaigns'
export * from './copilot'
export * from './customers'
export * from './dashboard'
export * from './segments'
