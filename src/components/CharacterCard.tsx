import { statusDotClass } from '../status'
import type { Character } from '../types'

interface Props {
  character: Character
  /** Gets the card button too, so focus can go back to it when the popup closes. */
  onSelect: (character: Character, card: HTMLElement) => void
}

export default function CharacterCard({ character, onSelect }: Props) {
  // The name is the button, so the card keeps its heading for screen readers.
  // Its ::after layer stretches the click area over the whole card.
  return (
    <article className="relative overflow-hidden rounded-2xl border border-portal/30 bg-surface shadow-lg transition hover:-translate-y-1 hover:border-portal hover:shadow-portal/30 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-heading">
      {/* The name below already says who it is, so the photo has an empty alt. */}
      <img
        src={character.image}
        alt=""
        width={300}
        height={300}
        loading="lazy"
        className="aspect-square w-full object-cover"
      />
      <div className="space-y-2 p-4">
        <h2 className="text-lg font-bold text-name">
          <button
            type="button"
            onClick={(event) => onSelect(character, event.currentTarget)}
            aria-haspopup="dialog"
            title={character.name}
            className="block w-full cursor-pointer truncate text-left after:absolute after:inset-0 after:content-[''] focus:outline-none"
          >
            {character.name}
          </button>
        </h2>
        <p className="flex items-center gap-2 text-sm">
          <span className={`size-2.5 rounded-full ${statusDotClass(character.status)}`} aria-hidden="true" />
          <span className="text-fg-muted">Status:</span>
          <span>{character.status}</span>
        </p>
        <p className="text-sm">
          <span className="text-fg-muted">Species: </span>
          <span className="text-accent">{character.species}</span>
        </p>
      </div>
    </article>
  )
}
