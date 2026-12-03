import { cn } from '../../utils/cn'
import Skeleton from '../ui/Skeleton'
import PokemonCard from './PokemonCard'

function CartaoEsqueleto() {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <Skeleton className="mb-4 h-3 w-10 self-start" />
      <Skeleton className="h-28 w-28 rounded-full" />
      <Skeleton className="mt-4 h-4 w-24" />
      <div className="mt-3 flex gap-2">
        <Skeleton className="h-5 w-16 rounded-full" />
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
    </div>
  )
}

/**
 * Grade responsiva 1 → 2 → 3 → 4 colunas.
 * Quando `carregando` é true, mostra esqueletos no lugar dos cards.
 */
export default function PokemonGrid({
  pokemons = [],
  carregando = false,
  quantidadeEsqueleto = 12,
  className,
}) {
  const grade =
    'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-5'

  if (carregando) {
    return (
      <div className={cn(grade, className)} aria-busy="true" aria-live="polite">
        <span className="sr-only">Carregando Pokémon…</span>
        {Array.from({ length: quantidadeEsqueleto }, (_, indice) => (
          <CartaoEsqueleto key={`esqueleto-${indice}`} />
        ))}
      </div>
    )
  }

  return (
    <div className={cn(grade, className)}>
      {pokemons.map((pokemon) => (
        <PokemonCard key={pokemon.id} pokemon={pokemon} />
      ))}
    </div>
  )
}
