import { useEffect, useState } from 'react'
import { cn } from '../../utils/cn'
import { nivelStat, rotuloStat } from '../../utils/pokemon'

const cores = {
  baixo: 'from-rose-500 to-rose-400',
  medio: 'from-amber-500 to-amber-400',
  bom: 'from-indigo-500 to-violet-500',
  excelente: 'from-emerald-500 to-teal-400',
}

/**
 * Barra de status animada: começa zerada e cresce até o valor real
 * quando o componente entra na tela.
 */
export default function StatBar({ nome, valor, max = 255, className }) {
  const [largura, setLargura] = useState(0)
  const porcentagem = Math.max(0, Math.min(100, Math.round((valor / max) * 100)))
  const cor = cores[nivelStat(valor)] ?? cores.medio

  useEffect(() => {
    const temporizador = setTimeout(() => setLargura(porcentagem), 60)
    return () => clearTimeout(temporizador)
  }, [porcentagem])

  return (
    <div className={cn('space-y-1.5', className)}>
      <div className="flex items-baseline justify-between gap-3 text-xs">
        <span className="font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {rotuloStat(nome)}
        </span>
        <span className="font-mono font-semibold text-slate-700 dark:text-slate-200">{valor}</span>
      </div>
      <div
        className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
        role="meter"
        aria-valuenow={valor}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={`${rotuloStat(nome)}: ${valor} de ${max}`}
      >
        <div
          className={cn('h-full rounded-full bg-gradient-to-r transition-[width] duration-700 ease-out', cor)}
          style={{ width: `${largura}%` }}
        />
      </div>
    </div>
  )
}
