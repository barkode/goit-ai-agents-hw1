import type { FormEvent } from 'react'

interface Props {
  value: string
  disabled: boolean
  onChange: (value: string) => void
  onSearch: () => void
  onClear: () => void
}

export default function SearchBar({ value, disabled, onChange, onSearch, onClear }: Props) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (value.trim()) onSearch()
  }

  return (
    <form role="search" onSubmit={handleSubmit} className="min-w-0 flex-1">
      <label htmlFor="character-search" className="mb-2 block font-semibold text-accent">
        Search by name
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="character-search"
          type="text"
          value={value}
          disabled={disabled}
          placeholder="e.g. Rick"
          autoComplete="off"
          onChange={(event) => onChange(event.target.value)}
          className="min-w-0 flex-1 rounded-lg border border-portal/40 bg-surface px-4 py-2 text-fg placeholder:text-slate-500 focus:border-portal focus:outline-none focus:ring-2 focus:ring-portal/50 disabled:opacity-50"
        />
        {/* On mobile, keep room for the theme switch (see App.tsx and --theme-toggle-* in index.css). */}
        <div className="flex gap-3 pr-[calc(var(--theme-toggle-size)+var(--theme-toggle-gap))] sm:pr-0">
          <button
            type="submit"
            disabled={disabled || !value.trim()}
            className="flex-1 rounded-lg bg-portal px-5 py-2 font-semibold text-space hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
          >
            Search
          </button>
          <button
            type="button"
            onClick={onClear}
            disabled={disabled || !value}
            className="flex-1 rounded-lg border border-slate-500 px-5 py-2 font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
          >
            Clear
          </button>
        </div>
      </div>
    </form>
  )
}
