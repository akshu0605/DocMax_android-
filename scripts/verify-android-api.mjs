import 'dotenv/config'

const value = process.env.VITE_API_BASE_URL?.trim()
if (!value) {
  console.error('Set VITE_API_BASE_URL to your HTTPS DocMax API URL, ending in /api, before building Android.')
  process.exit(1)
}

let url
try {
  url = new URL(value)
} catch {
  console.error('VITE_API_BASE_URL must be a valid HTTPS URL ending in /api.')
  process.exit(1)
}

if (url.protocol !== 'https:' || !url.pathname.replace(/\/$/, '').endsWith('/api')) {
  console.error('VITE_API_BASE_URL must use HTTPS and end in /api (for example, https://docmax.example.com/api).')
  process.exit(1)
}

try {
  const response = await fetch(`${value.replace(/\/$/, '')}/health`, { signal: AbortSignal.timeout(10000) })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const health = await response.json()
  if (health.service !== 'DocMax API' || health.ok !== true) throw new Error('The address did not return the DocMax API health response.')
} catch (error) {
  console.error(`Could not verify the DocMax API at ${value}/health: ${error instanceof Error ? error.message : 'request failed'}`)
  console.error('Use the API server URL, not a frontend-only domain or the Supabase database URL.')
  process.exit(1)
}
