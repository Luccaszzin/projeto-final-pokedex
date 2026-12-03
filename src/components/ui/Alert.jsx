import { cn } from '../../utils/cn'

const estilos = {
  erro: {
    caixa:
      'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200',
    icone: 'text-rose-500 dark:text-rose-300',
  },
  aviso: {
    caixa:
      'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200',
    icone: 'text-amber-500 dark:text-amber-300',
  },
  info: {
    caixa:
      'border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-200',
    icone: 'text-indigo-500 dark:text-indigo-300',
  },
  sucesso: {
    caixa:
      'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200',
    icone: 'text-emerald-500 dark:text-emerald-300',
  },
}

/** Bloco de mensagem com ação opcional (ex.: "Tentar novamente"). */
export default function Alert({ tipo = 'erro', titulo, mensagem, acao, className }) {
  const estilo = estilos[tipo] ?? estilos.erro

  return (
    <div
      role={tipo === 'erro' ? 'alert' : 'status'}
      className={cn('rounded-2xl border p-4 sm:p-5', estilo.caixa, className)}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <svg
          className={cn('mt-0.5 h-5 w-5 shrink-0', estilo.icone)}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v5" />
          <path d="M12 16.5h.01" />
        </svg>
        <div className="flex-1 space-y-1">
          {titulo ? <p className="text-sm font-semibold">{titulo}</p> : null}
          {mensagem ? <p className="text-sm opacity-90">{mensagem}</p> : null}
          {acao ? <div className="pt-2">{acao}</div> : null}
        </div>
      </div>
    </div>
  )
}
