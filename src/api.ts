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

export interface CharacterPage {
  results: Character[]
  /** Total number of pages for this query; 0 when nothing matches. */
  pages: number
}

/**
 * Loads one page of characters (the API sends 20 per page). With a `name`,
 * searches by name; the API answers 404 when nothing matches, which is
 * returned as an empty page. A page past the end gets the same 404, so it
 * counts as "nothing found" only on page 1; on a later page it is an error.
 */
export async function fetchCharacters(
  signal?: AbortSignal,
  name = '',
  page = 1,
): Promise<CharacterPage> {
  const params = new URLSearchParams()
  if (name) params.set('name', name)
  if (page > 1) params.set('page', String(page))
  const query = params.toString()
  const url = query ? `${API_URL}?${query}` : API_URL
  const response = await fetch(url, { signal })
  if (name && page === 1 && response.status === 404 && (await isNothingFound(response))) {
    return { results: [], pages: 0 }
  }
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
  const data = (await response.json()) as { results?: unknown; info?: { pages?: unknown } | null } | null
  const results = data?.results
  const pages = data?.info?.pages
  if (!Array.isArray(results) || !results.every(isCharacter) || typeof pages !== 'number') {
    throw new Error('Unexpected response format from the API')
  }
  return { results, pages }
}
