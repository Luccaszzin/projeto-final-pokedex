import { useContext } from 'react'
import { FavoritosContext } from '../contexts/FavoritosContext'

/**
 * Acesso à lista de favoritos. Precisa estar dentro de <FavoritosProvider>
 * (montado em src/App.jsx, por fora das rotas).
 */
export default function useFavoritos() {
  const contexto = useContext(FavoritosContext)

  if (!contexto) {
    throw new Error(
      'useFavoritos() precisa ser usado dentro de <FavoritosProvider>. Verifique se o componente está dentro de src/App.jsx.',
    )
  }

  return contexto
}
