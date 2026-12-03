import { useContext } from 'react'
import { ThemeContext } from '../contexts/ThemeContext'

/**
 * Acesso ao tema atual. Precisa estar dentro de <ThemeProvider>
 * (montado em src/App.jsx, por fora das rotas).
 */
export default function useTheme() {
  const contexto = useContext(ThemeContext)

  if (!contexto) {
    throw new Error(
      'useTheme() precisa ser usado dentro de <ThemeProvider>. Verifique se o componente está dentro de src/App.jsx.',
    )
  }

  return contexto
}
