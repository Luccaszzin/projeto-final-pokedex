import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Footer from './Footer'
import NavBar from './NavBar'

/**
 * Casca da aplicação: cabeçalho fixo, conteúdo da rota (<Outlet />) e rodapé.
 * Todas as rotas ficam dentro deste Layout (ver src/App.jsx).
 */
export default function Layout() {
  const { pathname } = useLocation()

  // Sem isso, navegar para outra rota mantinha o scroll no meio da página anterior.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Pular para o conteúdo
      </a>

      <NavBar />

      <main id="conteudo" className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}
