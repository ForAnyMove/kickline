const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'https://api.kickline.example.com/v1'

export const USE_MOCKS = import.meta.env.VITE_USE_MOCKS !== 'false'

export async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  })

  if (!response.ok) {
    throw new Error(`API error ${response.status}: ${response.statusText}`)
  }

  return response.json() as Promise<T>
}
