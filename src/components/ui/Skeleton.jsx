import { cn } from '../../utils/cn'

/** Bloco cinza pulsante que ocupa o lugar do conteúdo enquanto ele carrega. */
export default function Skeleton({ className }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'block animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800',
        className,
      )}
    />
  )
}
