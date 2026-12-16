interface Props {
  page: number
  pages: number
  /** Turns off both buttons, for example while a page loads. */
  disabled: boolean
  onPrevious: () => void
  onNext: () => void
}

// aria-disabled instead of disabled: the buttons stay in the Tab order,
// and screen readers still find them and announce them as dimmed.
const buttonClass =
  'rounded-lg border border-slate-500 px-5 py-2 font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-disabled:hover:bg-transparent dark:aria-disabled:hover:bg-transparent'

export default function Pagination({ page, pages, disabled, onPrevious, onNext }: Props) {
  const previousOff = disabled || page <= 1
  const nextOff = disabled || page >= pages

  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-4">
      <button
        type="button"
        aria-disabled={previousOff}
        onClick={() => !previousOff && onPrevious()}
        className={buttonClass}
      >
        Previous
      </button>
      <p className="text-fg-soft">
        Page <span className="font-semibold text-fg">{page}</span> of{' '}
        <span className="font-semibold text-fg">{pages}</span>
      </p>
      <button
        type="button"
        aria-disabled={nextOff}
        onClick={() => !nextOff && onNext()}
        className={buttonClass}
      >
        Next
      </button>
    </nav>
  )
}
