import type { Character, CharactersResponse } from './types'

const API_URL = 'https://rickandmortyapi.com/api/character'

export async function fetchCharacters(signal?: AbortSignal): Promise<Character[]> {
  const response = await fetch(API_URL, { signal })
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
  const data = (await response.json()) as CharactersResponse
  return data.results
}
