export interface Character {
  id: number
  name: string
  /** The API uses 'Alive', 'Dead' or 'unknown', but the value is not guaranteed. */
  status: string
  species: string
  image: string
  // Details for the character popup. Not validated by api.ts, so they are
  // optional: the popup shows only the values that are present and not empty.
  type?: string | null
  gender?: string | null
  origin?: { name?: string | null } | null
  location?: { name?: string | null } | null
  episode?: string[] | null
}

export interface CharactersResponse {
  info: {
    count: number
    pages: number
    next: string | null
    prev: string | null
  }
  results: Character[]
}
