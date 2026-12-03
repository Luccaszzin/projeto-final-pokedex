import { useCallback, useState } from 'react'

function lerValor(chave, valorInicial) {
  try {
    const bruto = window.localStorage.getItem(chave)
    if (bruto === null) return valorInicial
    return JSON.parse(bruto)
  } catch {
    // localStorage desabilitado (modo privado) ou JSON corrompido: usa o padrão.
    return valorInicial
  }
}

/**
 * useState que sincroniza com o localStorage.
 * Aceita função como valor inicial, igual ao useState.
 */
export default function useLocalStorage(chave, valorInicial) {
  const [valor, setValor] = useState(() =>
    lerValor(chave, typeof valorInicial === 'function' ? valorInicial() : valorInicial),
  )

  const atualizar = useCallback(
    (proximo) => {
      setValor((atual) => {
        const novo = typeof proximo === 'function' ? proximo(atual) : proximo
        try {
          window.localStorage.setItem(chave, JSON.stringify(novo))
        } catch {
          // Sem espaço ou sem permissão: o estado em memória continua funcionando.
        }
        return novo
      })
    },
    [chave],
  )

  return [valor, atualizar]
}
