import { cn } from '../../utils/cn'

const variantes = {
  primario:
    'bg-indigo-600 text-white shadow-sm hover:bg-indigo-700 active:bg-indigo-800 dark:bg-indigo-500 dark:hover:bg-indigo-400',
  secundario:
    'border border-slate-200 bg-white text-slate-700 shadow-sm hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800',
  fantasma:
    'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white',
  perigo:
    'bg-rose-600 text-white shadow-sm hover:bg-rose-700 active:bg-rose-800 dark:bg-rose-500 dark:hover:bg-rose-400',
}

const tamanhos = {
  sm: 'gap-1.5 px-3 py-1.5 text-xs',
  md: 'gap-2 px-4 py-2.5 text-sm',
  lg: 'gap-2 px-6 py-3 text-base',
}

/**
 * Botão do design system. Aceita `as` para renderizar como outro elemento
 * (ex.: <Button as={Link} to="/pokedex">) mantendo o mesmo visual.
 */
export default function Button({
  as: Componente = 'button',
  variante = 'primario',
  tamanho = 'md',
  className,
  type,
  children,
  ...props
}) {
  const tipoFinal = Componente === 'button' ? (type ?? 'button') : type

  return (
    <Componente
      type={tipoFinal}
      className={cn(
        'inline-flex select-none items-center justify-center rounded-xl font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-offset-slate-950',
        variantes[variante],
        tamanhos[tamanho],
        className,
      )}
      {...props}
    >
      {children}
    </Componente>
  )
}
