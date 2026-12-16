import { useEffect, useState } from 'react'
import { fetchCharacters } from './api'
import CharacterCard from './components/CharacterCard'
import CharacterModal from './components/CharacterModal'
import ErrorModal from './components/ErrorModal'
import Loader from './components/Loader'
import SearchBar from './components/SearchBar'
import ThemeToggle from './components/ThemeToggle'
import { useTheme } from './theme'
import type { Character } from './types'

const MAX_ATTEMPTS = 3

const RETRY_MESSAGE = 'We could not load the characters. Please try again.'
const UNAVAILABLE_MESSAGE =
  'Access to the site is currently unavailable. Please reload the page in your browser later.'

export default function App() {
  const [characters, setCharacters] = useState<Character[]>([])
  const [loading, setLoading] = useState(true)
  const [failedAttempts, setFailedAttempts] = useState(0)
  const [hasError, setHasError] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [requestId, setRequestId] = useState(0)
  const [query, setQuery] = useState('')
  const [searchName, setSearchName] = useState('')
  const { theme, toggleTheme } = useTheme()
  const [selected, setSelected] = useState<{ character: Character; card: HTMLElement } | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    fetchCharacters(controller.signal, searchName)
      .then((results) => {
        setCharacters(results)
        setFailedAttempts(0)
        setHasError(false)
      })
      .catch(() => {
        if (controller.signal.aborted) return
        setFailedAttempts((count) => count + 1)
        setHasError(true)
        setModalOpen(true)
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [requestId, searchName])

  const canRetry = failedAttempts < MAX_ATTEMPTS
  const errorMessage = canRetry ? RETRY_MESSAGE : UNAVAILABLE_MESSAGE
  const showEmpty = !loading && !hasError && characters.length === 0

  function startRequest(name: string) {
    setSelected(null)
    setSearchName(name)
    setModalOpen(false)
    setHasError(false)
    setLoading(true)
    setRequestId((id) => id + 1)
  }

  function retry() {
    startRequest(searchName)
  }

  function handleQueryChange(value: string) {
    setQuery(value)
    // An emptied field brings back the default list without pressing Search.
    if (!value.trim() && searchName) startRequest('')
  }

  function handleClear() {
    setQuery('')
    if (searchName) startRequest('')
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-heading drop-shadow-[0_0_12px_rgba(151,206,76,0.6)] sm:text-5xl">
          Rick and Morty
        </h1>
        <p className="mt-2 text-lg text-accent">Character catalog</p>
      </header>

      <main>
        {/* The theme switch sits in the search row, but outside the search form.
            On mobile it is placed over the free slot at the end of the button row. */}
        <div className="relative mx-auto mb-10 max-w-2xl sm:flex sm:items-end sm:gap-(--theme-toggle-gap)">
          <SearchBar
            value={query}
            disabled={!canRetry}
            onChange={handleQueryChange}
            onSearch={() => startRequest(query.trim())}
            onClear={handleClear}
          />
          <div className="absolute right-0 bottom-0 sm:static">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
          </div>
        </div>

        {loading && <Loader />}

        {!loading && hasError && !modalOpen && (
          <div className="flex flex-col items-center gap-4 py-24 text-center">
            <p className="max-w-md text-fg-soft">{errorMessage}</p>
            {canRetry && (
              <button
                type="button"
                onClick={retry}
                className="rounded-lg bg-portal px-5 py-2 font-semibold text-space hover:brightness-110"
              >
                Retry
              </button>
            )}
          </div>
        )}

        {/* Always in the DOM, so screen readers announce the text when it appears. */}
        <p
          role="status"
          className={showEmpty ? 'py-24 text-center text-lg text-fg-soft' : 'sr-only'}
        >
          {showEmpty &&
            (searchName ? (
              <>
                No characters found for "<span className="text-name">{searchName}</span>"
              </>
            ) : (
              'No characters available'
            ))}
        </p>

        {!loading && !hasError && characters.length > 0 && (
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {characters.map((character) => (
              <li key={character.id}>
                <CharacterCard character={character} onSelect={(c, card) => setSelected({ character: c, card })} />
              </li>
            ))}
          </ul>
        )}
      </main>

      {selected && (
        <CharacterModal
          character={selected.character}
          returnFocusTo={selected.card}
          onClose={() => setSelected(null)}
        />
      )}

      {modalOpen && (
        <ErrorModal
          message={errorMessage}
          canRetry={canRetry}
          onRetry={retry}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  )
}
