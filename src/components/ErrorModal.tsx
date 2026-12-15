interface Props {
  message: string
  canRetry: boolean
  onRetry: () => void
  onClose: () => void
}

export default function ErrorModal({ message, canRetry, onRetry, onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="error-title"
        aria-describedby="error-message"
        className="w-full max-w-md rounded-2xl border-2 border-red-500/70 bg-space-light p-6 text-center shadow-2xl"
      >
        <h2 id="error-title" className="mb-3 text-2xl font-bold text-morty">
          {canRetry ? 'Something went wrong' : 'Site is unavailable'}
        </h2>
        <p id="error-message" className="mb-6 text-slate-300">
          {message}
        </p>
        <div className="flex justify-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-500 px-5 py-2 font-semibold hover:bg-slate-700"
          >
            Close
          </button>
          {canRetry && (
            <button
              type="button"
              onClick={onRetry}
              autoFocus
              className="rounded-lg bg-portal px-5 py-2 font-semibold text-space hover:brightness-110"
            >
              Retry
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
