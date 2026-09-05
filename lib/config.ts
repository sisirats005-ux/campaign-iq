// Central place for environment-driven config.
//
// Today the app talks to local mock data (see lib/services). Once the
// Node/Express API is live, service modules can read API_BASE_URL here to
// call it instead of resolving mock data — no component changes required.

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? ''

export const USE_MOCK_DATA = API_BASE_URL === ''
