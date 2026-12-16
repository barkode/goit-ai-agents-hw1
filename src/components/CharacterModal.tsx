import { useEffect, useRef } from 'react'
import type { MouseEvent, PointerEvent } from 'react'
import { statusDotClass } from '../status'
import type { Character } from '../types'

interface Props {
  character: Character
  /** The card that opened the popup; it gets focus back on close. */
  returnFocusTo: HTMLElement | null
  onClose: () => void
}

interface DetailRow {
  label: string
  value: string
}

/** A trimmed text, or null for undefined, null, non-strings and blank strings. */
function textOrNull(value: unknown): string | null {
  return typeof value === 'string' && value.trim() ? value.trim() : null
}

/** Rows for the popup; a row with an empty value is left out. */
function detailRows(character: Character): DetailRow[] {
  const episodes = Array.isArray(character.episode) ? character.episode.length : 0
  const rows: [string, string | null][] = [
    ['Species', textOrNull(character.species)],
    ['Type', textOrNull(character.type)],
    ['Gender', textOrNull(character.gender)],
    ['Origin', textOrNull(character.origin?.name)],
    ['Location', textOrNull(character.location?.name)],
    ['Episodes', episodes > 0 ? String(episodes) : null],
  ]
  return rows.flatMap(([label, value]) => (value ? [{ label, value }] : []))
}

export default function CharacterModal({ character, returnFocusTo, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const pressedOnBackdrop = useRef(false)

  // showModal() makes the page behind inert, keeps Tab inside the dialog and
  // turns Esc into a "cancel" event. Focus goes back to the card on close.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (!dialog.open) dialog.showModal()
    closeRef.current?.focus()
    return () => {
      dialog.close()
      // The card is passed in, not read from document.activeElement: some
      // browsers (Safari) do not focus a button on mouse click.
      if (returnFocusTo?.isConnected) returnFocusTo.focus()
    }
  }, [returnFocusTo])

  // The dialog has no padding, so a target that is the dialog itself is the
  // backdrop, outside the content. A drag from the content to the backdrop also
  // ends with a click on the dialog, so the press must start on the backdrop too.
  function handlePointerDown(event: PointerEvent<HTMLDialogElement>) {
    pressedOnBackdrop.current = event.target === event.currentTarget
  }

  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    if (pressedOnBackdrop.current && event.target === event.currentTarget) onClose()
    pressedOnBackdrop.current = false
  }

  const status = textOrNull(character.status)
  const rows = detailRows(character)

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="character-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl border-2 border-portal bg-surface p-0 text-fg shadow-[0_0_40px] shadow-portal/40 backdrop:bg-black/70"
    >
      <div className="relative grid gap-6 p-6 sm:grid-cols-[minmax(0,15rem)_1fr]">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          title="Close"
          className="absolute top-3 right-3 grid size-10 place-items-center rounded-full border border-slate-500 bg-surface/90 text-2xl leading-none hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading dark:hover:bg-slate-700"
        >
          <span aria-hidden="true">×</span>
        </button>

        <img
          src={character.image}
          alt=""
          width={300}
          height={300}
          className="aspect-square w-full rounded-xl border border-portal/40 object-cover"
        />

        <div className="min-w-0 sm:pr-10">
          <h2 id="character-title" className="mb-4 text-2xl font-bold text-name">
            {character.name}
          </h2>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
            {status && (
              <div className="contents">
                <dt className="text-fg-muted">Status</dt>
                <dd className="flex items-center gap-2">
                  <span className={`size-2.5 rounded-full ${statusDotClass(status)}`} aria-hidden="true" />
                  {status}
                </dd>
              </div>
            )}
            {rows.map((row) => (
              <div key={row.label} className="contents">
                <dt className="text-fg-muted">{row.label}</dt>
                <dd className={row.label === 'Species' ? 'text-accent' : undefined}>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </dialog>
  )
}
