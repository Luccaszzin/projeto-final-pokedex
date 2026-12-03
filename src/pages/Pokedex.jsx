import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PokemonGrid from '../components/pokemon/PokemonGrid'
import Alert from '../components/ui/Alert'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import Input from '../components/ui/Input'
import usePokemons from '../hooks/usePokemons'
import { fetchTipos, LIMITE_POR_PAGINA } from '../services/api'
import { cn } from '../utils/cn'
import { rotuloTipo } from '../utils/pokemon'

const ESPERA_BUSCA_MS = 400

export default function Pokedex() {
  const [searchParams] = useSearchParams()
  const buscaUrl = searchParams.get('busca') ?? ''

  const [pagina, setPagina] = useState(1)
  const [busca, setBusca] = useState(buscaUrl)
  const [buscaDebounced, setBuscaDebounced] = useState(buscaUrl.trim())
  const [tipo, setTipo] = useState('')
  const [tipos, setTipos] = useState([])

  // Quando a home manda ?busca=pikachu, o campo acompanha a URL.
  useEffect(() => {
    setBusca(buscaUrl)
  }, [buscaUrl])

  // Debounce: a consulta só sai depois que o usuário para de digitar.
  useEffect(() => {
    const temporizador = setTimeout(() => {
      setBuscaDebounced(busca.trim())
      setPagina(1)
    }, ESPERA_BUSCA_MS)

    return () => clearTimeout(temporizador)
  }, [busca])

  // A lista de tipos é fixa; carrega uma vez e não derruba a página se falhar.
  useEffect(() => {
    const controlador = new AbortController()
    let ativo = true

    fetchTipos({ signal: controlador.signal })
      .then((lista) => {
        if (ativo) setTipos(lista)
      })
      .catch(() => {
        if (ativo) setTipos([])
      })

    return () => {
      ativo = false
      controlador.abort()
    }
  }, [])

  const { status, pokemons, total, erro, tentarNovamente } = usePokemons({
    pagina,
    busca: buscaDebounced,
    tipo,
  })

  const carregando = status === 'carregando'
  const totalPaginas = Math.max(1, Math.ceil(total / LIMITE_POR_PAGINA))
  const primeiro = total === 0 ? 0 : (pagina - 1) * LIMITE_POR_PAGINA + 1
  const ultimo = Math.min(pagina * LIMITE_POR_PAGINA, total)
  const temFiltro = Boolean(buscaDebounced || tipo)

  function limparFiltros() {
    setBusca('')
    setBuscaDebounced('')
    setTipo('')
    setPagina(1)
  }

  function selecionarTipo(novoTipo) {
    setTipo(novoTipo)
    setPagina(1)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          Listagem completa
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Pokédex
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-500 sm:text-base dark:text-slate-400">
          Busque por nome ou número da Pokédex, filtre por tipo e navegue pelas páginas. São 24
          Pokémon por página, carregados direto da PokeAPI.
        </p>
      </header>

      <div className="mt-8 flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <label htmlFor="busca" className="sr-only">
              Buscar Pokémon por nome ou número
            </label>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.6-3.6" />
              </svg>
            </span>
            <Input
              id="busca"
              type="search"
              value={busca}
              onChange={(evento) => setBusca(evento.target.value)}
              placeholder="Buscar por nome ou número (ex.: charizard, 6)"
              autoComplete="off"
              className="h-11 pl-10 pr-10"
            />
            {busca ? (
              <button
                type="button"
                onClick={() => setBusca('')}
                aria-label="Limpar busca"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            ) : null}
          </div>

          {temFiltro ? (
            <Button variante="secundario" tamanho="sm" onClick={limparFiltros} className="h-11 shrink-0">
              Limpar filtros
            </Button>
          ) : null}
        </div>

        <div
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
          role="group"
          aria-label="Filtrar por tipo"
        >
          <button
            type="button"
            onClick={() => selecionarTipo('')}
            aria-pressed={tipo === ''}
            className={cn(
              'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
              tipo === ''
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700',
            )}
          >
            Todos
          </button>
          {tipos.map((nomeTipo) => (
            <button
              key={nomeTipo}
              type="button"
              onClick={() => selecionarTipo(nomeTipo)}
              aria-pressed={tipo === nomeTipo}
              className={cn(
                'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
                tipo === nomeTipo
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700',
              )}
            >
              {rotuloTipo(nomeTipo)}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-500 dark:text-slate-400">
        <p aria-live="polite">
          {carregando
            ? 'Carregando Pokémon…'
            : total === 0
              ? 'Nenhum resultado'
              : `Mostrando ${primeiro}–${ultimo} de ${total} Pokémon`}
        </p>
        {buscaDebounced ? (
          <p className="text-xs">
            Resultados para <strong className="text-slate-700 dark:text-slate-200">“{buscaDebounced}”</strong>
          </p>
        ) : null}
      </div>

      <div className="mt-6">
        {status === 'erro' ? (
          <Alert
            tipo="erro"
            titulo="Não foi possível carregar a Pokédex"
            mensagem={erro?.message ?? 'Tente novamente em alguns instantes.'}
            acao={
              <Button tamanho="sm" onClick={tentarNovamente}>
                Tentar novamente
              </Button>
            }
          />
        ) : status === 'pronto' && pokemons.length === 0 ? (
          <EmptyState
            titulo="Nenhum Pokémon encontrado"
            descricao={
              temFiltro
                ? 'A busca não retornou resultados. Tente outro nome, outro número ou remova os filtros.'
                : 'A PokeAPI não retornou resultados para esta página.'
            }
            acao={
              temFiltro ? (
                <Button onClick={limparFiltros}>Limpar filtros</Button>
              ) : (
                <Button onClick={tentarNovamente}>Tentar novamente</Button>
              )
            }
          />
        ) : (
          <PokemonGrid pokemons={pokemons} carregando={carregando} quantidadeEsqueleto={LIMITE_POR_PAGINA} />
        )}
      </div>

      {status === 'pronto' && total > 0 ? (
        <nav
          aria-label="Paginação da Pokédex"
          className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-3 sm:flex-row dark:border-slate-800 dark:bg-slate-900"
        >
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Página <strong className="text-slate-800 dark:text-slate-100">{pagina}</strong> de{' '}
            {totalPaginas}
          </p>
          <div className="flex gap-2">
            <Button
              variante="secundario"
              tamanho="sm"
              onClick={() => setPagina((valor) => Math.max(1, valor - 1))}
              disabled={pagina <= 1 || carregando}
            >
              <span aria-hidden="true">←</span> Anterior
            </Button>
            <Button
              variante="secundario"
              tamanho="sm"
              onClick={() => setPagina((valor) => Math.min(totalPaginas, valor + 1))}
              disabled={pagina >= totalPaginas || carregando}
            >
              Próxima <span aria-hidden="true">→</span>
            </Button>
          </div>
        </nav>
      ) : null}
    </div>
  )
}
