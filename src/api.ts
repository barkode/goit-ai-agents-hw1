import type { Character } from './types'

const API_URL = 'https://rickandmortyapi.com/api/character'

function isCharacter(value: unknown): value is Character {
  if (typeof value !== 'object' || value === null) return false
  const c = value as Record<string, unknown>
  return (
    typeof c.id === 'number' &&
    typeof c.name === 'string' &&
    typeof c.status === 'string' &&
    typeof c.species === 'string' &&
    typeof c.image === 'string'
  )
}

export async function fetchCharacters(signal?: AbortSignal): Promise<Character[]> {
  const response = await fetch(API_URL, { signal })
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
  const data: unknown = await response.json()
  const results = (data as { results?: unknown } | null)?.results
  if (!Array.isArray(results) || !results.every(isCharacter)) {
    throw new Error('Unexpected response format from the API')
  }
  return results
}
