import { cn } from '../../utils/cn'

/** Estado vazio: ícone, explicação e uma ação para o usuário sair do zero. */
export default function EmptyState({ titulo, descricao, acao, className }) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-14 text-center dark:border-slate-700 dark:bg-slate-900/40',
        className,
      )}
    >
      <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
        <svg
          className="h-7 w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.6-3.6" />
        </svg>
      </span>
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{titulo}</h2>
      {descricao ? (
        <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">{descricao}</p>
      ) : null}
      {acao ? <div className="mt-6 flex flex-wrap justify-center gap-3">{acao}</div> : null}
    </div>
  )
}
