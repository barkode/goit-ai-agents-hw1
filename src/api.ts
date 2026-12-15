import type { Character } from './types'

const API_URL = 'https://rickandmortyapi.com/api/character'

// Body of the 404 the API sends when a name search matches nothing.
// An unknown path answers 404 too, but with "There is nothing here." (with a period).
const NOTHING_FOUND_ERROR = 'There is nothing here'

async function isNothingFound(response: Response): Promise<boolean> {
  try {
    const body: unknown = await response.json()
    return (body as { error?: unknown } | null)?.error === NOTHING_FOUND_ERROR
  } catch {
    return false
  }
}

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

/**
 * Loads the first page of characters. With a `name`, searches by name;
 * the API answers 404 when nothing matches, which is returned as [].
 */
export async function fetchCharacters(signal?: AbortSignal, name = ''): Promise<Character[]> {
  const url = name ? `${API_URL}?${new URLSearchParams({ name })}` : API_URL
  const response = await fetch(url, { signal })
  if (name && response.status === 404 && (await isNothingFound(response))) {
    return []
  }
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
