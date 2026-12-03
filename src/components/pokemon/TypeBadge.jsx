import { cn } from '../../utils/cn'
import { capitalizar, coresPorTipo } from '../../utils/pokemon'

/** Selo colorido do tipo do Pokémon (fogo, água, planta…). */
export default function TypeBadge({ tipo, className }) {
  const cor = coresPorTipo[tipo] ?? coresPorTipo.desconhecido

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ring-1 ring-inset',
        cor.badge,
        className,
      )}
    >
      {cor.rotulo ?? capitalizar(tipo)}
    </span>
  )
}
