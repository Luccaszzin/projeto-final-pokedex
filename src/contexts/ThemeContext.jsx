import { createContext, useCallback, useEffect, useMemo } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

// O objeto do contexto fica exportado para o hook `useTheme` (hooks/useTheme.js).
export const ThemeContext = createContext(null)

/** Chave usada no localStorage — o index.html lê a mesma chave antes do primeiro paint. */
export const CHAVE_TEMA = 'trilha-react:tema'

function temaDoSistema() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/** No primeiro acesso, respeita a preferência do sistema operacional. */
function temaInicial() {
  try {
    const salvo = window.localStorage.getItem(CHAVE_TEMA)
    if (salvo) {
      const valor = JSON.parse(salvo)
      if (valor === 'light' || valor === 'dark') return valor
    }
  } catch {
    // Sem localStorage (modo privado): cai na preferência do sistema.
  }
  return temaDoSistema()
}

export function ThemeProvider({ children }) {
  const [tema, setTema] = useLocalStorage(CHAVE_TEMA, temaInicial)

  // Sempre que o tema muda, a classe `dark` do <html> é sincronizada.
  // É isso que faz o `darkMode: 'class'` do Tailwind funcionar.
  useEffect(() => {
    const raiz = document.documentElement
    raiz.classList.toggle('dark', tema === 'dark')
    raiz.style.colorScheme = tema
  }, [tema])

  const alternarTema = useCallback(() => {
    setTema((atual) => (atual === 'dark' ? 'light' : 'dark'))
  }, [setTema])

  const valor = useMemo(
    () => ({
      tema,
      temaEscuro: tema === 'dark',
      alternarTema,
    }),
    [tema, alternarTema],
  )

  return <ThemeContext.Provider value={valor}>{children}</ThemeContext.Provider>
}
