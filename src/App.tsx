import { useEffect, useRef, useState } from 'react'
import { fetchCharacters } from './api'
import CharacterCard from './components/CharacterCard'
import CharacterModal from './components/CharacterModal'
import ErrorModal from './components/ErrorModal'
import Loader from './components/Loader'
import Pagination from './components/Pagination'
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
  const [page, setPage] = useState(1)
  const [pages, setPages] = useState(0)
  // Marks where the results start, for scrolling on Previous/Next.
  const resultsTopRef = useRef<HTMLDivElement>(null)
  // During a retry the error block stays on the page, so its Retry button
  // keeps focus, and the error popup can return focus to it.
  const [retrying, setRetrying] = useState(false)
  const inlineRetryRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  // Set when a retry succeeds while focus is on the inline Retry. That button
  // is then removed, so focus goes to the first card of the loaded list.
  const focusFirstCardRef = useRef(false)
  const { theme, toggleTheme } = useTheme()
  const [selected, setSelected] = useState<{ character: Character; card: HTMLElement } | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    fetchCharacters(controller.signal, searchName, page)
      .then(({ results, pages }) => {
        if (inlineRetryRef.current && document.activeElement === inlineRetryRef.current) {
          focusFirstCardRef.current = true
        }
        setCharacters(results)
        setPages(pages)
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
        if (controller.signal.aborted) return
        setLoading(false)
        setRetrying(false)
      })

    return () => controller.abort()
  }, [requestId, searchName, page])

  useEffect(() => {
    if (loading || !focusFirstCardRef.current) return
    focusFirstCardRef.current = false
    listRef.current?.querySelector('button')?.focus()
  }, [loading, characters])

  const canRetry = failedAttempts < MAX_ATTEMPTS
  const errorMessage = canRetry ? RETRY_MESSAGE : UNAVAILABLE_MESSAGE
  const showEmpty = !loading && !hasError && characters.length === 0

  function startRequest(name: string, pageNumber = 1) {
    setSelected(null)
    // A new query has its own page count, so the old pagination is hidden.
    if (name !== searchName) setPages(0)
    setSearchName(name)
    setPage(pageNumber)
    setModalOpen(false)
    setHasError(false)
    setRetrying(false)
    setLoading(true)
    setRequestId((id) => id + 1)
  }

  function retry() {
    startRequest(searchName, page)
    setRetrying(true)
  }

  // Focus stays on the pressed button (it is not removed while loading).
  // The page scrolls now, so the loader and then the new list start at the top.
  function goToPage(pageNumber: number) {
    startRequest(searchName, pageNumber)
    resultsTopRef.current?.scrollIntoView({ block: 'start' })
  }

  function handleQueryChange(value: string) {
    setQuery(value)
    // An emptied field brings back the default list without pressing Search.
    if (!value.trim() && searchName) startRequest('')
  }

  function handleClear() {
    setQuery('')
    if (searchName || page !== 1) startRequest('')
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

        <div ref={resultsTopRef} className="scroll-mt-4" />
        {loading && !retrying && <Loader />}

        {/* Also stays under the error popup, so the popup can return focus to Retry. */}
        {(hasError || retrying) && (
          <div className="flex flex-col items-center gap-4 py-24 text-center">
            <p className="max-w-md text-fg-soft">{errorMessage}</p>
            {canRetry && (
              <button
                ref={inlineRetryRef}
                type="button"
                aria-disabled={retrying}
                onClick={() => !retrying && retry()}
                className="rounded-lg bg-portal px-5 py-2 font-semibold text-space hover:brightness-110 aria-disabled:cursor-wait aria-disabled:opacity-70"
              >
                {retrying ? 'Retrying…' : 'Retry'}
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
          <ul ref={listRef} className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {characters.map((character) => (
              <li key={character.id}>
                <CharacterCard character={character} onSelect={(c, card) => setSelected({ character: c, card })} />
              </li>
            ))}
          </ul>
        )}

        {/* Stays mounted while loading and after an error, so the pressed
            button keeps focus. The error popup returns focus to it.
            The buttons are off then: after an error, `page` is the page that
            failed, so Next would skip it. Retry is the way on. */}
        {pages > 1 && (
          <Pagination
            page={page}
            pages={pages}
            disabled={loading || hasError}
            onPrevious={() => goToPage(page - 1)}
            onNext={() => goToPage(page + 1)}
          />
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
