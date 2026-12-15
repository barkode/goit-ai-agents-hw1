import type { Character } from '../types'

const statusDot: Partial<Record<string, string>> = {
  Alive: 'bg-portal',
  Dead: 'bg-red-500',
}

const fallbackDot = 'bg-slate-400'

interface Props {
  character: Character
}

export default function CharacterCard({ character }: Props) {
  return (
    <article className="overflow-hidden rounded-2xl border border-portal/30 bg-space-light shadow-lg transition hover:-translate-y-1 hover:border-portal hover:shadow-portal/30">
      <img
        src={character.image}
        alt={character.name}
        width={300}
        height={300}
        loading="lazy"
        className="aspect-square w-full object-cover"
      />
      <div className="space-y-2 p-4">
        <h2 className="truncate text-lg font-bold text-morty" title={character.name}>
          {character.name}
        </h2>
        <p className="flex items-center gap-2 text-sm">
          <span className={`size-2.5 rounded-full ${statusDot[character.status] ?? fallbackDot}`} aria-hidden="true" />
          <span className="text-slate-400">Status:</span>
          <span>{character.status}</span>
        </p>
        <p className="text-sm">
          <span className="text-slate-400">Species: </span>
          <span className="text-rick">{character.species}</span>
        </p>
      </div>
    </article>
  )
}
