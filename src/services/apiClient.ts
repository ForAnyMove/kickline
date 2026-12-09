import { resolveImageUrl } from '@/assets/images'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3001/api/v1'

export const USE_MOCKS = import.meta.env.VITE_USE_MOCKS !== 'false'

function getStoredAccessToken(): string | null {
  try {
    const raw = localStorage.getItem('kickline_auth')
    if (!raw) return null
    const parsed = JSON.parse(raw) as { accessToken?: string }
    return parsed.accessToken ?? null
  } catch {
    return null
  }
}

function resolveImageUrlsDeep<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => resolveImageUrlsDeep(item)) as unknown as T
  }
  if (value && typeof value === 'object') {
    const record = value as Record<string, unknown>
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(record)) {
      if (k === 'imageUrl' && typeof v === 'string') {
        out[k] = resolveImageUrl(v) ?? v
      } else {
        out[k] = resolveImageUrlsDeep(v)
      }
    }
    return out as T
  }
  return value
}

export async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const token = getStoredAccessToken()
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options?.headers as Record<string, string> | undefined),
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  })

  if (!response.ok) {
    let message = `API error ${response.status}: ${response.statusText}`
    try {
      const errBody = (await response.json()) as { error?: string }
      if (errBody.error) message = errBody.error
    } catch {
      // ignore non-JSON error body
    }
    throw new Error(message)
  }

  const json = (await response.json()) as T
  return resolveImageUrlsDeep(json)
}
