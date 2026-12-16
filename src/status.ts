const statusDot: Partial<Record<string, string>> = {
  Alive: 'bg-portal',
  Dead: 'bg-red-500',
}

/** Tailwind class for the status dot; unknown values get a grey dot. */
export function statusDotClass(status: string): string {
  return statusDot[status] ?? 'bg-slate-400'
}
