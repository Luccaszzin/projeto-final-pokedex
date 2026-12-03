import { Link } from 'react-router-dom'
import useFavoritos from '../../hooks/useFavoritos'
import { cn } from '../../utils/cn'
import { capitalizar, coresPorTipo, formatarNumeroPokedex } from '../../utils/pokemon'
import TypeBadge from './TypeBadge'

function Coracao({ preenchido }) {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill={preenchido ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 20.5s-7.5-4.6-7.5-9.6A4.4 4.4 0 0 1 12 7.6a4.4 4.4 0 0 1 7.5 3.3c0 5-7.5 9.6-7.5 9.6Z" />
    </svg>
  )
}

/**
 * Card de Pokémon usado na home, na listagem e nos favoritos.
 * O coração fica FORA do <Link> para não aninhar elementos interativos.
 */
export default function PokemonCard({ pokemon, className }) {
  const { ehFavorito, alternarFavorito } = useFavoritos()
  const favorito = ehFavorito(pokemon.id)
  const nome = capitalizar(pokemon.nome)
  const tipoPrincipal = pokemon.tipos[0] ?? 'desconhecido'
  const cor = coresPorTipo[tipoPrincipal] ?? coresPorTipo.desconhecido

  return (
    <article
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500/40',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 bg-gradient-to-br opacity-[0.08] transition-opacity duration-300 group-hover:opacity-[0.16]',
          cor.gradiente,
        )}
      />

      <button
        type="button"
        onClick={() => alternarFavorito(pokemon.id)}
        aria-pressed={favorito}
        aria-label={
          favorito ? `Remover ${nome} dos favoritos` : `Adicionar ${nome} aos favoritos`
        }
        className={cn(
          'absolute right-3 top-3 z-10 rounded-full p-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
          favorito
            ? 'bg-rose-50 text-rose-500 hover:bg-rose-100 dark:bg-rose-500/15 dark:text-rose-300 dark:hover:bg-rose-500/25'
            : 'text-slate-300 hover:bg-slate-100 hover:text-rose-400 dark:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-rose-300',
        )}
      >
        <Coracao preenchido={favorito} />
      </button>

      <Link
        to={`/pokemon/${pokemon.id}`}
        className="relative flex flex-1 flex-col items-center px-4 pb-5 pt-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
      >
        <span className="self-start font-mono text-xs font-semibold text-slate-400 dark:text-slate-500">
          {formatarNumeroPokedex(pokemon.id)}
        </span>
        <img
          src={pokemon.imagem}
          alt={`Ilustração de ${nome}`}
          width="144"
          height="144"
          loading="lazy"
          decoding="async"
          className="h-28 w-28 object-contain drop-shadow-sm transition duration-300 group-hover:scale-105 group-hover:-rotate-2"
        />
        <h3 className="mt-3 w-full truncate text-center text-base font-semibold text-slate-900 dark:text-white">
          {nome}
        </h3>
        <div className="mt-2 flex flex-wrap justify-center gap-1.5">
          {pokemon.tipos.length > 0 ? (
            pokemon.tipos.map((tipo) => <TypeBadge key={tipo} tipo={tipo} />)
          ) : (
            <span className="text-xs text-slate-400 dark:text-slate-500">Sem tipo</span>
          )}
        </div>
      </Link>
    </article>
  )
}
