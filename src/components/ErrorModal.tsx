import { useEffect, useRef } from 'react'

interface Props {
  message: string
  canRetry: boolean
  onRetry: () => void
  onClose: () => void
}

export default function ErrorModal({ message, canRetry, onRetry, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const retryRef = useRef<HTMLButtonElement>(null)

  // showModal() makes the rest of the page inert, keeps Tab focus inside
  // the dialog and turns the Esc key into a "cancel" event.
  // The browser does not return focus when React removes the dialog,
  // so it is returned by hand to where it was before the dialog opened.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const returnFocusTo = dialog.open ? null : document.activeElement
    if (!dialog.open) dialog.showModal()
    ;(retryRef.current ?? closeRef.current)?.focus()
    return () => {
      dialog.close()
      if (returnFocusTo instanceof HTMLElement && returnFocusTo.isConnected) returnFocusTo.focus()
    }
  }, [canRetry])

  return (
    <dialog
      ref={dialogRef}
      role="alertdialog"
      aria-labelledby="error-title"
      aria-describedby="error-message"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border-2 border-red-500/70 bg-surface p-6 text-center text-fg shadow-2xl backdrop:bg-black/70"
    >
      <h2 id="error-title" className="mb-3 text-2xl font-bold text-name">
        {canRetry ? 'Something went wrong' : 'Site is unavailable'}
      </h2>
      <p id="error-message" className="mb-6 text-fg-soft">
        {message}
      </p>
      <div className="flex justify-center gap-3">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="rounded-lg border border-slate-500 px-5 py-2 font-semibold hover:bg-slate-200 dark:hover:bg-slate-700"
        >
          Close
        </button>
        {canRetry && (
          <button
            ref={retryRef}
            type="button"
            onClick={onRetry}
            className="rounded-lg bg-portal px-5 py-2 font-semibold text-space hover:brightness-110"
          >
            Retry
          </button>
        )}
      </div>
    </dialog>
  )
}
