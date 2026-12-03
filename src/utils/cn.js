import { clsx } from 'clsx'

/**
 * Junta classes condicionais (o `clsx` ignora null, undefined e false).
 * Uso: cn('base', ativo && 'text-indigo-600', className)
 */
export function cn(...entradas) {
  return clsx(entradas)
}

export default cn
