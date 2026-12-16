import type { Theme } from '../theme'

interface Props {
  theme: Theme
  onToggle: () => void
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" fill="#f0e14a" />
      <g stroke="#f0e14a" strokeWidth="2" strokeLinecap="round">
        <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" />
      </g>
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" fill="#03699f" />
      <circle cx="15.5" cy="7" r="1" fill="#03699f" />
      <circle cx="19" cy="10" r="0.7" fill="#03699f" />
    </svg>
  )
}

export default function ThemeToggle({ theme, onToggle }: Props) {
  const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      title={label}
      className="grid size-(--theme-toggle-size) flex-none place-items-center rounded-full border-2 border-portal bg-[radial-gradient(circle,#e8ffb8_0%,#97ce4c_55%,#3f7a12_100%)] shadow-[0_0_14px] shadow-portal/60 transition hover:scale-105 hover:shadow-portal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading dark:bg-[radial-gradient(circle,#2c5a0c_0%,#1f3d0a_60%,#0b1120_100%)]"
    >
      {/* The icon shows the theme the button switches to. */}
      {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}
