import { createContext, useCallback, useMemo } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

// Exportado para o hook `useFavoritos` (hooks/useFavoritos.js).
export const FavoritosContext = createContext(null)

export const CHAVE_FAVORITOS = 'trilha-react:favoritos'

export function FavoritosProvider({ children }) {
  const [favoritos, setFavoritos] = useLocalStorage(CHAVE_FAVORITOS, [])

  // Se o localStorage vier corrompido (ou de outra versão do app), volta para [].
  const ids = useMemo(() => (Array.isArray(favoritos) ? favoritos : []), [favoritos])

  const alternarFavorito = useCallback(
    (id) => {
      const numero = Number(id)
      if (!Number.isFinite(numero)) return

      setFavoritos((atuais) => {
        const lista = Array.isArray(atuais) ? atuais : []
        return lista.includes(numero)
          ? lista.filter((item) => item !== numero)
          : [...lista, numero]
      })
    },
    [setFavoritos],
  )

  const ehFavorito = useCallback((id) => ids.includes(Number(id)), [ids])

  const limparFavoritos = useCallback(() => setFavoritos([]), [setFavoritos])

  const valor = useMemo(
    () => ({
      favoritos: ids,
      total: ids.length,
      alternarFavorito,
      ehFavorito,
      limparFavoritos,
    }),
    [ids, alternarFavorito, ehFavorito, limparFavoritos],
  )

  return <FavoritosContext.Provider value={valor}>{children}</FavoritosContext.Provider>
}
