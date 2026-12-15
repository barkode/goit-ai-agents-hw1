export interface Character {
  id: number
  name: string
  /** The API uses 'Alive', 'Dead' or 'unknown', but the value is not guaranteed. */
  status: string
  species: string
  image: string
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
