import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import useFavoritos from '../../hooks/useFavoritos'
import { cn } from '../../utils/cn'
import ThemeToggle from './ThemeToggle'

const navegacao = [
  { para: '/', rotulo: 'Home', fim: true },
  { para: '/pokedex', rotulo: 'Pokédex' },
  { para: '/favoritos', rotulo: 'Favoritos' },
  { para: '/sobre', rotulo: 'Sobre' },
]

function Pokeball() {
  return (
    <svg className="h-8 w-8" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="2.4" />
      <path d="M3 16h9M20 16h9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="16" cy="16" r="4.6" fill="currentColor" opacity="0.15" />
      <circle cx="16" cy="16" r="4.6" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  )
}

const classesLink = ({ isActive }) =>
  cn(
    'relative inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
    isActive
      ? 'text-indigo-600 dark:text-indigo-300'
      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white',
  )

export default function NavBar() {
  const [aberto, setAberto] = useState(false)
  const { pathname } = useLocation()
  const { total } = useFavoritos()

  // Fecha o menu hamburguer sempre que a rota muda (inclusive no botão "voltar").
  useEffect(() => {
    setAberto(false)
  }, [pathname])

  function linkRota({ para, rotulo, fim }) {
    return (
      <NavLink key={para} to={para} end={fim} className={classesLink}>
        {({ isActive }) => (
          <>
            <span>{rotulo}</span>
            {rotulo === 'Favoritos' && total > 0 ? (
              <span
                className={cn(
                  'rounded-full px-1.5 py-0.5 text-[10px] font-bold',
                  isActive
                    ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200'
                    : 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-200',
                )}
              >
                {total}
              </span>
            ) : null}
            {isActive ? (
              <span
                aria-hidden="true"
                className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-indigo-600 dark:bg-indigo-400"
              />
            ) : null}
          </>
        )}
      </NavLink>
    )
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-2.5 rounded-lg text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-white"
          aria-label="PokéDex Trilha — ir para a página inicial"
        >
          <span className="text-indigo-600 transition group-hover:rotate-12 dark:text-indigo-400">
            <Pokeball />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-base font-extrabold tracking-tight sm:text-lg">PokéDex</span>
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Trilha React
            </span>
          </span>
          <span className="ml-1 hidden rounded-full border border-slate-200 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500 xl:inline-block dark:border-slate-700 dark:text-slate-400">
            Entregáveis 7 e 8
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center gap-1 md:flex">
          {navegacao.map(linkRota)}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setAberto((valor) => !valor)}
            aria-expanded={aberto}
            aria-controls="menu-mobile"
            aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 md:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {aberto ? (
                <>
                  <path d="M6 6l12 12" />
                  <path d="M18 6 6 18" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        id="menu-mobile"
        hidden={!aberto}
        className="border-t border-slate-200 bg-white px-4 pb-4 pt-2 md:hidden dark:border-slate-800 dark:bg-slate-950"
      >
        <nav aria-label="Navegação principal (mobile)" className="flex flex-col gap-1">
          {navegacao.map((item) => (
            <NavLink
              key={item.para}
              to={item.para}
              end={item.fim}
              className={({ isActive }) =>
                cn(
                  'flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800',
                )
              }
            >
              <span>{item.rotulo}</span>
              {item.rotulo === 'Favoritos' && total > 0 ? (
                <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-700 dark:text-slate-200">
                  {total}
                </span>
              ) : null}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
