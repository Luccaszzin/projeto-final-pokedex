import { Link } from 'react-router-dom'

const ano = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
              PokéDex<span className="text-indigo-600 dark:text-indigo-400"> Trilha</span>
            </p>
            <p className="mt-2 max-w-xs text-sm text-slate-500 dark:text-slate-400">
              Projeto final dos Entregáveis 7 e 8 da trilha React — uma SPA completa consumindo a
              PokeAPI.
            </p>
          </div>

          <nav aria-label="Links do rodapé">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Navegação
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  to="/pokedex"
                  className="text-slate-600 transition hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-300"
                >
                  Pokédex
                </Link>
              </li>
              <li>
                <Link
                  to="/favoritos"
                  className="text-slate-600 transition hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-300"
                >
                  Favoritos
                </Link>
              </li>
              <li>
                <Link
                  to="/sobre"
                  className="text-slate-600 transition hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-300"
                >
                  Sobre o projeto
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Recursos
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="https://pokeapi.co/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-600 transition hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-300"
                >
                  PokeAPI
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Luccaszzin/projeto-final-pokedex"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-600 transition hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-300"
                >
                  Repositório
                </a>
              </li>
              <li>
                <a
                  href="https://luccaszzin.github.io/projeto-final-pokedex/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-600 transition hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-300"
                >
                  Deploy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800 dark:text-slate-400">
          <p>© {ano} Lucas · Luccaszzin · Licença MIT</p>
          <p>Dados e sprites por PokeAPI · feito com React, Vite e Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}
